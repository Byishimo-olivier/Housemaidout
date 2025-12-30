import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

export default function SalarySettings() {
  const navigate = useNavigate();
  const [minSalary, setMinSalary] = useState('60000');
  const [maxSalary, setMaxSalary] = useState('80000');

  useEffect(() => {
    const saved = localStorage.getItem('salary_range');
    if (saved) {
      try {
        const obj = JSON.parse(saved);
        if (obj.min) setMinSalary(String(obj.min));
        if (obj.max) setMaxSalary(String(obj.max));
      } catch (e) {}
    }
  }, []);

  function handleSave() {
    const obj = { min: Number(minSalary || 0), max: Number(maxSalary || 0) };
    localStorage.setItem('salary_range', JSON.stringify(obj));
    alert('Salary settings saved');
    navigate('/profile');
  }

  return (
    <section className="container mx-auto p-4">
      <div className="max-w-xl mx-auto bg-white rounded p-6 shadow">
        <h3 className="text-lg font-semibold mb-4">Salary Expectation Settings</h3>

        <div className="mb-4">
          <label className="block text-sm font-medium mb-1">Minimum Salary (RWF)</label>
          <input value={minSalary} onChange={(e) => setMinSalary(e.target.value)} className="w-full bg-gray-50 border rounded px-3 py-3 text-lg" />
        </div>

        <div className="mb-4">
          <label className="block text-sm font-medium mb-1">Maximum Salary (RWF)</label>
          <input value={maxSalary} onChange={(e) => setMaxSalary(e.target.value)} className="w-full bg-gray-50 border rounded px-3 py-3 text-lg" />
        </div>

        <div className="mb-4 bg-blue-100 text-blue-900 rounded p-4 text-center">Your salary range: <strong className="block text-xl mt-2">{`RWF ${Number(minSalary).toLocaleString()} - RWF ${Number(maxSalary).toLocaleString()}`}</strong></div>

        <div className="flex gap-2">
          <button onClick={handleSave} className="inline-flex items-center gap-2 px-4 py-2 rounded bg-blue-600 text-white">
            <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M19 21H5a2 2 0 0 1-2-2V7l7-5h6l5 5v11a2 2 0 0 1-2 2z"/><path d="M7 10h10v4H7z"/></svg>
            <span>Save Settings</span>
          </button>
          <button onClick={() => navigate(-1)} className="px-4 py-2 rounded border">Cancel</button>
        </div>
      </div>
    </section>
  );
}
