import React, { useState } from 'react';
import SearchBar from '../../components/ui/SearchBar';
import JobList from '../../components/ui/JobList';
import LocationFilter from '../../components/ui/LocationFilter';

const mockJobs = [
  { id: 'j1', title: 'Live-in Housemaid Needed', location: 'Kigali, Gasabo', postedAgo: '2 days ago', type: 'full time', salary: '150,000 RWF/month' },
  { id: 'j2', title: 'Part-time Cleaner - Weekends', location: 'Kicukiro', postedAgo: '5 days ago', type: 'Part-time', salary: '80,000 RWF/month' },
  { id: 'j3', title: 'Cook and Housekeeper', location: 'Nyarugenge', postedAgo: '1 week ago', type: 'Part-time', salary: '200,000 RWF/month' },
];

export default function FindJob() {
  const [query, setQuery] = useState('');
  const [jobs, setJobs] = useState(mockJobs);
  const [location, setLocation] = useState({});

  function handleSearch() {
    const q = query.toLowerCase().trim();

    // apply text query filter
    let filtered = mockJobs.filter(j => j.title.toLowerCase().includes(q) || j.location.toLowerCase().includes(q));

    // apply hierarchical location filter if selected
    if (location && (location.province || location.district || location.sector || location.cell || (location.village || '').trim())) {
      filtered = filtered.filter((j) => {
        const loc = (j.location || '').toLowerCase();
        // match in descending specificity
        if (location.village && location.village.trim()) {
          if (!loc.includes(location.village.toLowerCase())) return false;
        }
        if (location.cell) {
          if (!loc.includes(location.cell.toLowerCase())) return false;
        }
        if (location.sector) {
          if (!loc.includes(location.sector.toLowerCase())) return false;
        }
        if (location.district) {
          if (!loc.includes(location.district.toLowerCase())) return false;
        }
        if (location.province) {
          if (!loc.includes(location.province.toLowerCase())) return false;
        }
        return true;
      });
    }

    setJobs(filtered);
  }

  function handleApply(job) {
    alert('Apply: ' + job.title);
  }

  function handleView(job) {
    alert('View: ' + job.title);
  }

  function handleSave(job) {
    alert('Saved: ' + job.title);
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-3">
          <h2 className="font-semibold mb-4">Browse Available Jobs</h2>
          <div className="mb-4 grid gap-3">
            <SearchBar value={query} onChange={setQuery} onSearch={handleSearch} />
            <LocationFilter value={location} onChange={setLocation} />
            <div className="flex gap-2">
              <button onClick={handleSearch} className="px-3 py-1 rounded bg-black text-white">Search</button>
              <button onClick={() => { setQuery(''); setLocation({}); setJobs(mockJobs); }} className="px-3 py-1 rounded border">Reset</button>
            </div>
          </div>
        </div>

        <div className="lg:col-span-3 mt-4">
          <JobList jobs={jobs} onApply={handleApply} onView={handleView} onSave={handleSave} />
        </div>
      </div>
    </div>
  );
}