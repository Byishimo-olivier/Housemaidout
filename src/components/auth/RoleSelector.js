import React from 'react';

export default function RoleSelector({ value, onChange }) {
  return (
    <div className="grid grid-cols-2 gap-3">
      <button
        type="button"
        onClick={() => onChange('employer')}
        className={`p-4 rounded border ${value === 'employer' ? 'border-accent bg-accent/10' : 'border-gray-200'}`}
      >
        <div className="text-sm font-semibold">Employer</div>
        <div className="text-xs text-muted">Post jobs, hire maids</div>
      </button>

      <button
        type="button"
        onClick={() => onChange('maid')}
        className={`p-4 rounded border ${value === 'maid' ? 'border-accent bg-accent/10' : 'border-gray-200'}`}
      >
        <div className="text-sm font-semibold">Maid</div>
        <div className="text-xs text-muted">Create a profile and apply</div>
      </button>
    </div>
  );
}
