import React, { useState, useEffect } from 'react';
import NotificationSettings from './NotificationSettings';
import EmailPreferences from './EmailPreferences';
import SmsPreferences from './SmsPreferences';

const STORAGE_KEY = 'notification_preferences_v1';

export default function SettingsPage({ initialTab = 'notification' }) {
  const [tab, setTab] = useState(initialTab);
  const [settings, setSettings] = useState({});

  useEffect(() => {
    try {
      const s = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}');
      setSettings(s);
    } catch (e) {
      setSettings({});
    }
  }, []);

  function onSave() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(settings));
    // show simple confirmation - replace with toast if you have one
    alert('Settings saved');
  }

  return (
    <section className="mt-6">
      <div className="bg-white rounded p-4 shadow">
        <div className="flex items-center gap-3">
          <button onClick={() => setTab('notification')} className={`px-3 py-1 rounded ${tab === 'notification' ? 'bg-gray-100' : ''}`}>Notification</button>
          <button onClick={() => setTab('email')} className={`px-3 py-1 rounded ${tab === 'email' ? 'bg-gray-100' : ''}`}>Email Preferences</button>
          <button onClick={() => setTab('sms')} className={`px-3 py-1 rounded ${tab === 'sms' ? 'bg-gray-100' : ''}`}>SMS Preferences</button>
        </div>

        <div className="mt-6">
          {tab === 'notification' && (
            <div>
              <NotificationSettings value={settings} onChange={(s) => setSettings(s)} />
              <div className="mt-4">
                <button onClick={onSave} className="inline-flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded">
                  <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M19 21H5a2 2 0 0 1-2-2V7l7-5h6l5 5v11a2 2 0 0 1-2 2z"/><path d="M7 10h10v4H7z"/></svg>
                  <span>Save Settings</span>
                </button>
              </div>
            </div>
          )}

          {tab === 'email' && (
            <div>
              <EmailPreferences value={settings} onChange={(s) => setSettings(s)} />
              <div className="mt-4">
                <button onClick={onSave} className="inline-flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded">
                  <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M19 21H5a2 2 0 0 1-2-2V7l7-5h6l5 5v11a2 2 0 0 1-2 2z"/><path d="M7 10h10v4H7z"/></svg>
                  <span>Save Settings</span>
                </button>
              </div>
            </div>
          )}

          {tab === 'sms' && (
            <div>
              <SmsPreferences value={settings} onChange={(s) => setSettings(s)} />
              <div className="mt-4">
                <button onClick={onSave} className="inline-flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded">
                  <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M19 21H5a2 2 0 0 1-2-2V7l7-5h6l5 5v11a2 2 0 0 1-2 2z"/><path d="M7 10h10v4H7z"/></svg>
                  <span>Save Settings</span>
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
