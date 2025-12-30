import React from 'react';

export default function EmailPreferences({ value = {}, onChange }) {
  function toggle(key) {
    onChange({ ...value, [key]: !value[key] });
  }

  return (
    <div className="bg-white rounded p-6 shadow">
      <h4 className="font-semibold mb-4">Email Preferences</h4>

      <div className="space-y-4">
        {[
          ['marketingEmails', 'Marketing Emails', 'Receive promotional content and offers'],
          ['productUpdates', 'Product Updates', 'Stay informed about new features'],
          ['tips', "Tips & Best Practices", 'Helpful tips for using the platform'],
          ['weeklyDigest', 'Weekly Digest', 'Weekly summary of your activity'],
        ].map(([k, title, subtitle]) => (
          <div key={k} className="flex items-center justify-between">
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
