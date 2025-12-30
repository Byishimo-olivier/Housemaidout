import { Client } from '@stomp/stompjs';
import SockJS from 'sockjs-client';

const WS_URL = process.env.REACT_APP_SOCKET_URL ? `${process.env.REACT_APP_SOCKET_URL.replace(/\/$/, '')}/ws` : 'http://localhost:8080/ws';

let client = null;

export function connectStomp(token, onMessage, onOpen, onClose) {
  if (client && client.connected) return client;

  client = new Client({
    webSocketFactory: () => new SockJS(WS_URL),
    connectHeaders: {
      // include both Authorization (Bearer) and a raw token header as some transports may not preserve custom headers
      Authorization: token ? `Bearer ${token}` : undefined,
      token: token ? token : undefined,
    },
    onConnect: () => {
      // subscribe to personal queue
      client.subscribe('/user/queue/messages', (frame) => {
        try {
          const payload = JSON.parse(frame.body);
          onMessage && onMessage(payload);
        } catch (e) {
          console.error('Failed to parse stomp message', e);
        }
      });

      // presence / keep-alive subscription could go here
      onOpen && onOpen();
    },
    onStompError: (frame) => {
      console.error('STOMP error', frame.body);
    },
    onDisconnect: () => {
      onClose && onClose();
    },
    // enable debug output in development to make it easy to inspect CONNECT frames in the browser console
    debug: (msg) => {
      if (process.env.NODE_ENV === 'development') console.debug('[STOMP]', msg);
    },
  });

  client.activate();
  return client;
}

export function disconnectStomp() {
  if (client) client.deactivate();
  client = null;
}
