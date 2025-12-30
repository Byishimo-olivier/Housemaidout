import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import ProfileCard from '../../components/ui/ProfileCard';
import StatTile from '../../components/ui/StatTile';
import ApplicationList from '../../components/ui/ApplicationList';
import JobList from '../../components/ui/JobList';
import FindJob from '../jobs/FindJob';
import SettingsPage from '../settings/SettingsPage';
import { openConversation } from '../../services/messages';

const mockApps = [
  { id: 1, title: 'Live-in Housemaid', status: 'Under Review', employer: 'John Doe', date: '2 days ago' },
  { id: 2, title: 'Part-time Cleaner', status: 'Interview Scheduled', employer: 'Sarah Smith', date: '5 days ago' },
];

const mockJobs = [
  { id: 'j1', title: 'Live-in Housemaid Needed', location: 'Kigali, Gasabo', postedAgo: '2 days ago', type: 'full time', salary: '150,000 RWF/month' },
  { id: 'j2', title: 'Part-time Cleaner - Weekends', location: 'Kicukiro', postedAgo: '5 days ago', type: 'Part-time', salary: '80,000 RWF/month' },
  { id: 'j3', title: 'Cook and Housekeeper', location: 'Nyarugenge', postedAgo: '1 week ago', type: 'Part-time', salary: '200,000 RWF/month' },
];

export default function MaidDashboard() {
  const [jobs] = useState(mockJobs);
  const [applications] = useState(mockApps);
  const location = useLocation();
  const params = new URLSearchParams(location.search);
  const initialTab = location.state?.tab || params.get('tab') || 'overview';
  const [tab, setTab] = useState(initialTab);
  const navigate = useNavigate();

  // update tab when navigation happens (so external links can open a specific tab)
  useEffect(() => {
    const p = new URLSearchParams(location.search);
    const t = location.state?.tab || p.get('tab');
    if (t && t !== tab) setTab(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [location.key, location.search, location.state]);

  function handleApply(job) {
    alert('Apply: ' + job.title);
  }
  function handleView(job) {
    alert('View: ' + job.title);
  }
  function handleSave(job) {
    alert('Saved: ' + job.title);
  }

  async function handleMessage(app) {
    const otherUserId = app.employerId || (app.employer && app.employer.id) || null;
    if (otherUserId) {
      try {
        const conv = await openConversation(otherUserId);
        navigate(`/messages/${conv.id}`);
        return;
      } catch (err) {
        console.error('Failed to open conversation', err);
      }
    }
    navigate('/messages', { state: { from: 'maid-dashboard', subject: app.employer || app.title, applicationId: app.id, prefillEmail: app.employerEmail || (app.employer && app.employer.email) } });
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h2 className="text-xl font-semibold">My Dashboard</h2>
          <div className="text-sm text-gray-500">Manage your profile and job applications</div>
        </div>
        <div className="flex items-center gap-3">
          <button className="px-3 py-1 rounded border">Edit Profile</button>
        </div>
      </div>

      {/* Profile banner */}
      <div>
        <ProfileCard />
      </div>

      {/* Stats row */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-4">
        <StatTile value="7" label="Active Applications" />
        <StatTile value="24" label="Total Applications" />
        <StatTile value="8" label="Messages" />
        <StatTile value="4.8" label="Average Rating" />
      </div>

      {/* Tabs / actions */}
      <div className="flex items-center gap-3 mt-4">
        <div className="flex gap-2 text-sm bg-gray-100 rounded p-1">
          <button onClick={() => setTab('overview')} className={`px-3 py-1 rounded ${tab === 'overview' ? 'bg-white' : ''}`}>Overview</button>
          <button onClick={() => setTab('find')} className={`px-3 py-1 rounded ${tab === 'find' ? 'bg-white' : ''}`}>Find Job</button>
          <button onClick={() => setTab('applications')} className={`px-3 py-1 rounded ${tab === 'applications' ? 'bg-white' : ''}`}>My Applications</button>
          <button onClick={() => setTab('settings')} className={`px-3 py-1 rounded ${tab === 'settings' ? 'bg-white' : ''}`}>Settings</button>
          <button onClick={() => navigate('/profile')} className="px-3 py-1 rounded">My Profile</button>
        </div>
      </div>

      {/* Main content depending on active tab */}
      {tab === 'overview' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mt-6">
          <div className="lg:col-span-2 space-y-4">
            <div className="bg-white rounded p-4 shadow">
              <h3 className="font-semibold mb-3">Recommended Jobs</h3>
              <JobList jobs={jobs} onApply={handleApply} onView={handleView} onSave={handleSave} />
            </div>
          </div>

          <div className="lg:col-span-1 space-y-4">
            <div className="bg-white rounded p-4 shadow">
              <h4 className="font-semibold mb-3">Recent Applications</h4>
              <ApplicationList applications={applications} onView={handleView} onMessage={handleMessage} />
            </div>
          </div>
        </div>
      )}

      {tab === 'find' && (
        <div className="mt-6">
          <FindJob />
        </div>
      )}

      {tab === 'applications' && (
        <div className="mt-6 bg-white rounded p-4 shadow">
          <h3 className="font-semibold mb-3">My Applications</h3>
          <ApplicationList applications={applications} onView={handleView} onMessage={handleMessage} />
        </div>
      )}

      {tab === 'settings' && (
        <div className="mt-6">
          <h3 className="font-semibold mb-3">Settings</h3>
          <p className="text-gray-600">Manage your account and notification preferences</p>
          <div className="mt-3">
            <SettingsPage />
          </div>
        </div>
      )}
    </div>
  );
}