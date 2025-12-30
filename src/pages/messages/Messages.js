import React, { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useConversations } from '../../hooks/useMessages';
import { useQueryClient } from '@tanstack/react-query';
import { connectStomp, disconnectStomp } from '../../services/stompClient';
import { AuthContext } from '../../context/AuthContext';
import api from '../../services/api';
import ConversationList from '../../components/messages/ConversationList';
import MessageList from '../../components/messages/MessageList';
import MessageComposer from '../../components/messages/MessageComposer';
import { handleIncomingMessage } from '../../services/stompHandlers';
import { openConversation } from '../../services/messages';
import * as profileService from '../../services/profile';
import { ensureKeys } from '../../services/crypto';
import UserSearchList from '../../components/messages/UserSearchList';

export default function Messages() {
  // backend readiness: prefer env override, otherwise auto-detect by calling /api/messages/health
  const [backendReady, setBackendReady] = React.useState(process.env.REACT_APP_MESSAGES_BACKEND_READY === 'true');
  const [websocketSessions, setWebsocketSessions] = React.useState(0);
  const { data, isLoading, error } = useConversations(backendReady);

  // on mount, if not overridden by env, probe the backend health endpoint to decide whether messaging is enabled
  React.useEffect(() => {
    if (process.env.REACT_APP_MESSAGES_BACKEND_READY === 'true') return; // explicit override
    let mounted = true;
    (async () => {
      try {
        const resp = await api.get('/messages/health');
        if (mounted && resp && resp.data && resp.data.enabled === true) {
          setBackendReady(true);
          if (resp.data.websocketSessions !== undefined) setWebsocketSessions(Number(resp.data.websocketSessions) || 0);
        }
      } catch (e) {
        // keep backendReady false if probe fails
        if (mounted) setBackendReady(false);
      }
    })();
    return () => { mounted = false; };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  const location = useLocation();

  // Hooks must be called unconditionally — declare navigation and UI state here
  const navigate = useNavigate();
  const [showNew, setShowNew] = useState(false);
  const [newEmail, setNewEmail] = useState('');
  const [searching, setSearching] = useState(false);
  const [foundUser, setFoundUser] = useState(null);
  const [searchError, setSearchError] = useState(null);
  const [showKey, setShowKey] = useState(false);
  const [myKey, setMyKey] = useState(null);

  // ensure crypto keys exist and public key uploaded
  const qc = useQueryClient();
  const { user } = React.useContext(AuthContext);

  const [selectedConv, setSelectedConv] = React.useState(data?.[0] || null);
  React.useEffect(() => {
    if (!selectedConv && data && data.length > 0) setSelectedConv(data[0]);
  }, [data, selectedConv]);

  async function onSelectConversation(conv) {
    setSelectedConv(conv);
    // ensure messages are fetched and websocket subscription updated by invalidating
    qc.invalidateQueries({ queryKey: ['messages', conv.id] });
  }

  // Handler for incoming STOMP messages
  React.useEffect(() => {
    if (!backendReady || !user?.token) return;
    connectStomp(user.token, (payload) => {
      handleIncomingMessage(payload);
      // also refresh websocket session count
      api.get('/messages/health').then((h) => { if (h?.data?.websocketSessions !== undefined) setWebsocketSessions(Number(h.data.websocketSessions) || 0); }).catch(() => {});
    }, async () => {
      try {
        const h = await api.get('/messages/health');
        if (h?.data?.websocketSessions !== undefined) setWebsocketSessions(Number(h.data.websocketSessions) || 0);
      } catch (e) {}
    });

    return () => {
      disconnectStomp();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [backendReady, user?.token]);

  async function onFindByEmail() {
    setSearching(true);
    setFoundUser(null);
    setSearchError(null);
    try {
      const u = await profileService.findByEmail(newEmail.trim());
      setFoundUser(u);
    } catch (err) {
      console.error('find user failed', err);
      setSearchError('User not found');
    } finally {
      setSearching(false);
    }
  }

  async function onStartConversation(user) {
    try {
      const conv = await openConversation(user.id);
      setShowNew(false);
      navigate(`/messages/${conv.id}`);
    } catch (err) {
      console.error('Failed to open conversation', err);
      setSearchError('Failed to start conversation');
    }
  }

  React.useEffect(() => {
    ensureKeys().catch((e) => console.warn('E2EE key init failed', e));

    // connect to stomp for realtime messages when backend is enabled and user logged in
    if (backendReady && user && user.token) {
      connectStomp(
        user.token,
        (payload) => {
          // invalidate queries so incoming message is fetched / shown
          try {
            const convId = payload?.conversation?.id;
            if (convId) qc.invalidateQueries({ queryKey: ['messages', convId] });
          } catch (e) {
            console.error('Failed handling incoming message', e);
          }
          qc.invalidateQueries({ queryKey: ['conversations'] });
        },
        // onOpen: refresh health to learn websocket session count
        async () => {
          try {
            const h = await api.get('/messages/health');
            if (h?.data?.websocketSessions !== undefined) setWebsocketSessions(Number(h.data.websocketSessions) || 0);
          } catch (e) {
            console.warn('Failed to refresh websocket status', e);
          }
        },
        // onClose
        () => {
          setWebsocketSessions((s) => Math.max(0, s - 1));
        }
      );

      return () => {
        disconnectStomp();
        setWebsocketSessions(0);
      };
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [backendReady, user?.token]);

  React.useEffect(() => {
    const prefill = location.state?.prefillEmail || location.state?.selectedEmail || location.state?.selected;
    if (prefill) {
      setNewEmail(prefill);
      setShowNew(true);
      // optionally auto-search
      setTimeout(() => onFindByEmail().catch(() => {}), 200);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [location.state]);

  if (!backendReady) {
    return (
      <section className="container mx-auto p-4">
        <h2 className="text-xl font-semibold">Messages</h2>
        <div className="mt-4 p-4 bg-yellow-50 border border-yellow-200 rounded">
          <div className="font-medium">Messaging temporarily disabled</div>
          <div className="text-sm text-gray-600 mt-1">Messaging UI is ready but backend integration is not enabled. Set <code>REACT_APP_MESSAGES_BACKEND_READY=true</code> and restart the dev server to enable it locally.</div>
        </div>

        <div className="mt-4 grid grid-cols-1 lg:grid-cols-3 gap-4">
          <div className="lg:col-span-1 bg-white rounded shadow p-4 opacity-80">
            <div className="mb-3 text-sm text-gray-500">Recent conversations</div>
            <ul className="space-y-2">
              <li className="p-3 bg-gray-50 rounded text-gray-400">Conversation placeholder</li>
              <li className="p-3 bg-gray-50 rounded text-gray-400">Conversation placeholder</li>
            </ul>
          </div>

          <div className="lg:col-span-2 bg-white rounded shadow p-4 min-h-[400px] flex items-center justify-center text-gray-500">
            Messaging is temporarily disabled — enable the backend to use this feature.
          </div>
        </div>
      </section>
    );
  }

  if (isLoading) return <div className="p-4">Loading...</div>;
  if (error) return <div className="p-4 text-red-600">Failed to load conversations</div>;



  return (
    <section className="container mx-auto p-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <h2 className="text-xl font-semibold">Messages</h2>
          <div className="text-sm text-gray-500 flex items-center gap-2">
            <span>Realtime:</span>
            <span className={`font-medium ${websocketSessions > 0 ? 'text-green-600' : 'text-red-500'}`}>
              {websocketSessions > 0 ? `${websocketSessions} connected` : 'unavailable'}
            </span>
          </div>
        </div>

        <div className="flex items-center gap-2">
          {/* <button onClick={async () => {
            try {
              const p = await profileService.getProfile();
              setShowKey(true);
              setMyKey(p.publicKey || null);
            } catch (e) {
              console.error('Failed to fetch profile', e);
              alert('Failed to fetch public key');
            }
          }} title="Encryption key" className="p-2 rounded hover:bg-gray-100 inline-flex items-center gap-2">
            <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5 text-gray-700" viewBox="0 0 24 24" fill="none" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 11c0-3.866 3.582-7 8-7s8 3.134 8 7-3.582 7-8 7-8-3.134-8-7zM8 12v6M6 14h4"/></svg>
            <span className="hidden sm:inline text-sm">Key</span>
          </button> */}

          <div className="relative inline-block">
            <button onClick={() => setShowNew((s) => !s)} title="New message" className="p-2 rounded hover:bg-gray-100 inline-flex items-center gap-2">
              <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5 text-gray-700" viewBox="0 0 24 24" fill="none" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 5v14M5 12h14"/></svg>
              <span className="hidden sm:inline text-sm">New</span>
            </button>
            {showNew && (
              <div className="absolute right-0 mt-2 z-30">
                <UserSearchList onSelect={(u) => { onStartConversation(u); setShowNew(false); }} />
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="mt-4 grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div className="lg:col-span-1 bg-white rounded shadow p-4">
          <div className="mb-3 text-sm text-gray-500 flex items-center justify-between">
            <div>Recent conversations</div>
            {(!data || data.length === 0) && <div className="text-xs text-gray-400">No conversations yet</div>}
          </div>

          <ConversationList conversations={data || []} onSelect={onSelectConversation} selectedId={selectedConv?.id} />
        </div>

        <div className="lg:col-span-2 bg-white rounded shadow p-4 min-h-[400px] flex flex-col">
          {selectedConv ? (
            <>
              <div className="flex-1 overflow-hidden">
                <MessageList messages={qc.getQueryData(['messages', selectedConv.id]) || []} myUserId={user?.id} />
              </div>
              <MessageComposer conversationId={selectedConv.id} receiverId={selectedConv.participantsIds?.find(id => id !== user?.id)} onSent={() => { qc.invalidateQueries({ queryKey: ['messages', selectedConv.id] }); }} />
            </>
          ) : (
            <div className="text-gray-500">Select a conversation to view messages</div>
          )}
        </div>
      </div>

      {/* {showNew && (
        <div className="fixed inset-0 bg-black/40 z-40 flex items-center justify-center">
          <div className="bg-white rounded shadow p-6 w-full max-w-md">
            <div className="flex items-center justify-between mb-4">
              <button onClick={() => setShowNew(false)} className="text-gray-500">✕</button>
            </div>

            {searching && <div className="mt-3 text-sm text-gray-500">Searching...</div>}
            {searchError && <div className="mt-3 text-sm text-red-600">{searchError}</div>}
            {foundUser && (
              <div className="mt-4 p-3 border rounded bg-gray-50">
                <div className="font-semibold">{foundUser.name || foundUser.email}</div>
                <div className="text-sm text-gray-500">{foundUser.email}</div>
                <div className="mt-3 flex gap-2">
                  <button onClick={() => onStartConversation(foundUser)} className="px-3 py-1 rounded bg-black text-white">Start chat</button>
                  <button onClick={() => { setShowNew(false); navigate(`/profile`); }} className="px-3 py-1 rounded border">View profile</button>
                </div>
              </div>
            )}
          </div>
        </div>
      )} */}

      {showKey && (
        <div className="fixed inset-0 bg-black/40 z-50 flex items-center justify-center">
          <div className="bg-white rounded shadow p-6 w-full max-w-md">
            <div className="flex items-center justify-between mb-4">
              <div className="text-lg font-semibold">Your encryption public key</div>
              <button onClick={() => setShowKey(false)} className="text-gray-500">✕</button>
            </div>

            <div className="mb-3">
              <label className="text-sm text-gray-600">Public key (base64)</label>
              <textarea readOnly value={myKey || 'No public key set'} className="w-full p-2 border rounded mt-1 h-28" />
            </div>

            <div className="flex gap-2">
              <button onClick={async () => {
                try {
                  await (await import('../../services/crypto')).regenerateKeys();
                  const p = await profileService.getProfile();
                  setMyKey(p.publicKey || null);
                  alert('Regenerated and uploaded new public key');
                } catch (e) {
                  console.error('Failed to regenerate keys', e);
                  alert('Failed to regenerate keys');
                }
              }} className="px-3 py-1 rounded bg-red-600 text-white">Regenerate</button>
              <button onClick={() => setShowKey(false)} className="px-3 py-1 rounded border">Close</button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
