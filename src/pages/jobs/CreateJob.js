import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useMutation } from '@tanstack/react-query';
import { createJob } from '../../services/jobs';

const SKILLS = ['cooking', 'cleaning', 'child care', 'laundry', 'ironing', 'elder care', 'gardening'];

export default function CreateJob() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    title: '',
    type: '',
    district: '',
    sector: '',
    salary: '',
    paymentPeriod: '',
    skills: [],
    experience: '',
    description: '',
    additional: '',
    startDate: '',
    accommodation: 'no',
  });

  const mutation = useMutation({
    mutationFn: (payload) => createJob(payload),
    onSuccess: () => {
      alert('Job posted');
      navigate('/jobs');
    },
    onError: (err) => {
      console.error('Create job failed', err);
      alert('Failed to post job');
    },
  });

  function update(field, value) {
    setForm((s) => ({ ...s, [field]: value }));
  }

  function toggleSkill(skill) {
    setForm((s) => ({
      ...s,
      skills: s.skills.includes(skill) ? s.skills.filter((x) => x !== skill) : [...s.skills, skill],
    }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    if (!form.title.trim()) return alert('Please provide a job title');
    mutation.mutate(form);
  }

  return (
    <section className="container mx-auto p-4">
      <div className="bg-white rounded p-6 shadow max-w-3xl mx-auto">
        <h2 className="text-xl font-semibold mb-2">Post a New Job</h2>
        <div className="text-sm text-gray-600 mb-4">Fill in the details below to post your job opening</div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm mb-1">Job Title</label>
            <input value={form.title} onChange={(e) => update('title', e.target.value)} placeholder="e.g: Live in House Maid" className="w-full p-3 rounded bg-gray-100" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm mb-1">Job Type</label>
              <select value={form.type} onChange={(e) => update('type', e.target.value)} className="w-full p-3 rounded bg-gray-100">
                <option value="">select Job Type</option>
                <option value="fulltime">Full-time</option>
                <option value="parttime">Part-time</option>
                <option value="livein">Live-in</option>
              </select>
            </div>

            <div>
              <label className="block text-sm mb-1">District</label>
              <input value={form.district} onChange={(e) => update('district', e.target.value)} placeholder="select Job Type" className="w-full p-3 rounded bg-gray-100" />
            </div>

            <div>
              <label className="block text-sm mb-1">Sector</label>
              <input value={form.sector} onChange={(e) => update('sector', e.target.value)} placeholder="select Job Type" className="w-full p-3 rounded bg-gray-100" />
            </div>

            <div>
              <label className="block text-sm mb-1">Salary</label>
              <input value={form.salary} onChange={(e) => update('salary', e.target.value)} placeholder="ex: 150000 frw" className="w-full p-3 rounded bg-gray-100" />
            </div>

            <div>
              <label className="block text-sm mb-1">Payment Period</label>
              <select value={form.paymentPeriod} onChange={(e) => update('paymentPeriod', e.target.value)} className="w-full p-3 rounded bg-gray-100">
                <option value="">select Payment period</option>
                <option value="monthly">Monthly</option>
                <option value="weekly">Weekly</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-sm mb-2">Required skills</label>
            <div className="flex flex-wrap gap-2">
              {SKILLS.map((s) => (
                <button key={s} type="button" onClick={() => toggleSkill(s)} className={`px-3 py-1 rounded-full border text-sm ${form.skills.includes(s) ? 'bg-gray-200' : 'bg-gray-100'}`}>
                  {s}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-sm mb-1">year of Experience</label>
            <select value={form.experience} onChange={(e) => update('experience', e.target.value)} className="w-full p-3 rounded bg-gray-100">
              <option value="">select year of Experience</option>
              <option value="0">0</option>
              <option value="1">1</option>
              <option value="2">2</option>
              <option value="3">3</option>
              <option value="4">4+</option>
            </select>
          </div>

          <div>
            <label className="block text-sm mb-1">Job Discription</label>
            <textarea value={form.description} onChange={(e) => update('description', e.target.value)} placeholder="discribe responsibities ,requirement and any other details..." className="w-full p-3 rounded bg-gray-100" rows={4}></textarea>
          </div>

          <div>
            <label className="block text-sm mb-1">additional requirement</label>
            <input value={form.additional} onChange={(e) => update('additional', e.target.value)} placeholder="ex: must have reference , First aid cetificate, etc" className="w-full p-3 rounded bg-gray-100" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm mb-1">preferred start date</label>
              <input type="date" value={form.startDate} onChange={(e) => update('startDate', e.target.value)} className="w-full p-3 rounded bg-gray-100" />
            </div>

            <div>
              <label className="block text-sm mb-1">Accommodation provided</label>
              <div className="flex gap-4 items-center mt-2">
                <label className="flex items-center gap-2"><input type="radio" name="acc" checked={form.accommodation === 'yes'} onChange={() => update('accommodation', 'yes')} /> <span>yes</span></label>
                <label className="flex items-center gap-2"><input type="radio" name="acc" checked={form.accommodation === 'no'} onChange={() => update('accommodation', 'no')} /> <span>No</span></label>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-4 mt-4">
            <button type="button" onClick={() => navigate(-1)} className="px-4 py-2 rounded border">Cancel</button>
            <button type="submit" disabled={mutation.isLoading} className="px-4 py-2 rounded bg-black text-white">{mutation.isLoading ? 'Posting...' : 'Post Job'}</button>
          </div>
        </form>
      </div>
    </section>
  );
}
