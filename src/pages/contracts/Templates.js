import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const TEMPLATES = [
  { id: 'fulltime', title: 'Standard Full-time Contract', desc: 'Regular full-time employment agreement' },
  { id: 'parttime', title: 'Part-time Contract', desc: 'For part-time or flexible work arrangements' },
  { id: 'livein', title: 'Live-in Contract', desc: 'For live-in house maid positions' },
  { id: 'temporary', title: 'Temporary Contract', desc: 'Short-term or seasonal employment' },
];

export default function Templates() {
  const [selected, setSelected] = useState(null);
  const navigate = useNavigate();

  function handleNext() {
    if (!selected) return alert('Please select a template');
    navigate(`/contracts/create/${selected}`);
  }

  return (
    <section className="container mx-auto p-4">
      <div className="bg-white rounded p-6 shadow">
        <h3 className="text-lg font-semibold">Contract Creation Wizard</h3>
        <div className="mt-4 mb-2 text-sm text-gray-500">Step 1: Select Template</div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-4">
          {TEMPLATES.map((t) => (
            <button
              key={t.id}
              onClick={() => setSelected(t.id)}
              className={`p-4 border rounded text-left ${selected === t.id ? 'ring-2 ring-blue-400' : 'bg-gray-50'}`}>
              <div className="font-semibold">{t.title}</div>
              <div className="text-sm text-gray-500 mt-1">{t.desc}</div>
            </button>
          ))}
        </div>

        <div className="mt-6 flex items-center justify-between">
          <button onClick={() => navigate(-1)} className="px-4 py-2 rounded border">cancel</button>
          <button onClick={handleNext} className="px-4 py-2 rounded bg-blue-500 text-white">Next</button>
        </div>
      </div>
    </section>
  );
}
