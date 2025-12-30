import React from 'react';

export default function NotificationSettings({ value = {}, onChange }) {
  function toggle(key) {
    onChange({ ...value, [key]: !value[key] });
  }

  return (
    <div className="bg-white rounded p-6 shadow">
      <h4 className="font-semibold mb-4">Notification Settings</h4>

      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <div className="font-medium">Email Notifications</div>
            <div className="text-sm text-gray-500">Receive notifications via email</div>
          </div>
          <label className="relative inline-flex items-center cursor-pointer">
            <input type="checkbox" checked={!!value.emailNotifications} onChange={() => toggle('emailNotifications')} className="sr-only peer" />
            <div className="w-10 h-6 bg-gray-200 peer-checked:bg-blue-600 rounded-full peer relative"></div>
          </label>
        </div>

        <div className="flex items-center justify-between">
          <div>
            <div className="font-medium">SMS Notifications</div>
            <div className="text-sm text-gray-500">Receive notifications via SMS</div>
          </div>
          <label className="relative inline-flex items-center cursor-pointer">
            <input type="checkbox" checked={!!value.smsNotifications} onChange={() => toggle('smsNotifications')} className="sr-only peer" />
            <div className="w-10 h-6 bg-gray-200 peer-checked:bg-blue-600 rounded-full peer relative"></div>
          </label>
        </div>

        <div className="flex items-center justify-between">
          <div>
            <div className="font-medium">Push Notifications</div>
            <div className="text-sm text-gray-500">Receive push notifications in browser</div>
          </div>
          <label className="relative inline-flex items-center cursor-pointer">
            <input type="checkbox" checked={!!value.pushNotifications} onChange={() => toggle('pushNotifications')} className="sr-only peer" />
            <div className="w-10 h-6 bg-gray-200 peer-checked:bg-blue-600 rounded-full peer relative"></div>
          </label>
        </div>

        <hr />

        <div className="text-sm text-gray-600">Notification Types</div>

        {[
          ['newMessages', 'New Messages', 'Get notified when you receive new messages'],
          ['paymentUpdates', 'Payment Updates', 'Get notified about payment transactions'],
          ['contractUpdates', 'Contract Updates', 'Get notified about contract changes'],
          ['systemUpdates', 'System Updates', 'Get notified about system updates and maintenance'],
          ['weeklyReport', 'Weekly Report', 'Receive weekly activity summary'],
        ].map(([k, title, subtitle]) => (
          <div key={k} className="flex items-center justify-between mt-3">
            <div>
              <div className="font-medium">{title}</div>
              <div className="text-sm text-gray-500">{subtitle}</div>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input type="checkbox" checked={!!value[k]} onChange={() => toggle(k)} className="sr-only peer" />
              <div className="w-10 h-6 bg-gray-200 peer-checked:bg-blue-600 rounded-full peer relative"></div>
            </label>
          </div>
        ))}

        <div className="mt-6">
          <button className="inline-flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded">
            <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M19 21H5a2 2 0 0 1-2-2V7l7-5h6l5 5v11a2 2 0 0 1-2 2z"/><path d="M7 10h10v4H7z"/></svg>
            <span>Save Settings</span>
          </button>
        </div>
      </div>
    </div>
  );
}
