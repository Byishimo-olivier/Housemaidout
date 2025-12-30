import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import ProfileCard from '../../components/ui/ProfileCard';
import StatTile from '../../components/ui/StatTile';
import ApplicationList from '../../components/ui/ApplicationList';
import { useJobs } from '../../hooks/useJobs';
import { useApplications } from '../../hooks/useApplications';
import { ContractsList } from '../contracts/Contracts';
import { openConversation } from '../../services/messages';

const mockApps = [
  { id: 1, title: 'Live-in Housemaid', status: 'Applied', employer: 'Uwineza Aline', date: '1 day ago', candidate: 'Aline Uwineza' },
  { id: 2, title: 'Part-time Cleaner', status: 'New', employer: 'Uwineza Aline', date: '2 days ago', candidate: 'Beatrice M.' },
  { id: 3, title: 'Cook and Housekeeper', status: 'Interview', employer: 'Uwineza Aline', date: '3 days ago', candidate: 'Cindy K.' },
];



const mockMaids = new Array(6).fill(0).map((_, i) => ({ id: `m${i + 1}`, name: `Uwineza Aline`, title: '5 years experience', location: 'Kigali, Kicukiro', rating: 4.8 }));

export default function EmployerDashboard() {
  const location = useLocation();
  const params = new URLSearchParams(location.search);
  const initialTab = location.state?.tab || params.get('tab') || 'overview';
  const [tab, setTab] = useState(initialTab);
  const { data: applicationsData = [], isLoading: appsLoading } = useApplications();
  const applications = applicationsData.length ? applicationsData : mockApps;
  const { data: jobs = [], isLoading } = useJobs();
  const [maids] = useState(mockMaids);
  const navigate = useNavigate();

  useEffect(() => {
    const p = new URLSearchParams(location.search);
    const t = location.state?.tab || p.get('tab');
    if (t && t !== tab) setTab(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [location.key, location.search, location.state]);

  function handleViewApplication(app) {
    alert('View application for ' + app.title + ' by ' + (app.candidate || app.employer));
  }
  async function handleMessage(app) {
    // Try open conversation if we have an id for the other user, else fallback to messages list with context
    const otherUserId = app.candidateId || (app.candidate && app.candidate.id) || app.userId || null;
    if (otherUserId) {
      try {
        const conv = await openConversation(otherUserId);
        navigate(`/messages/${conv.id}`);
        return;
      } catch (err) {
        console.error('Failed to open conversation', err);
      }
    }
    navigate('/messages', { state: { from: 'employer-dashboard', subject: app.candidate || app.employer, applicationId: app.id, prefillEmail: app.candidateEmail || (app.candidate && app.candidate.email) } });
  }
  function handleEditJob(job) {
    alert('Edit job: ' + job.title);
  }
  function handleViewJob(job) {
    alert('View job: ' + job.title);
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h2 className="text-xl font-semibold">Employer Dashboard</h2>
          <div className="text-sm text-gray-500">Manage your job postings and applications</div>
        </div>
        <div className="flex items-center gap-3">
          <button onClick={() => navigate('/jobs/create')} className="px-3 py-1 rounded bg-black text-white">+ Post New Job</button>
        </div>
      </div>

      <div className="bg-white rounded p-4 shadow width-full">
        <div>
          <ProfileCard />
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-4">
          <StatTile value="3" label="Active Jobs" />
          <StatTile value="24" label="Total Applications" />
          <div className="cursor-pointer" onClick={() => navigate('/messages')} title="Open Messages">
            <StatTile value="12" label="Messages" />
          </div>
          <StatTile value="2" label="Hired" />
        </div>

        <div className="flex items-center gap-3 mt-6">
          <div className="flex gap-2 text-sm bg-gray-100 rounded p-1">
            <button onClick={() => setTab('overview')} className={`px-3 py-1 rounded ${tab === 'overview' ? 'bg-white' : ''}`}>Overview</button>
            <button onClick={() => setTab('myjobs')} className={`px-3 py-1 rounded ${tab === 'myjobs' ? 'bg-white' : ''}`}>My Jobs</button>
            <button onClick={() => setTab('applications')} className={`px-3 py-1 rounded ${tab === 'applications' ? 'bg-white' : ''}`}>Applications</button>
            <button onClick={() => setTab('browse')} className={`px-3 py-1 rounded ${tab === 'browse' ? 'bg-white' : ''}`}>Browse Maids</button>
            <button onClick={() => setTab('contracts')} className={`px-3 py-1 rounded ${tab === 'contracts' ? 'bg-white' : ''}`}>Contracts</button>
          </div>
        </div>

        <div className="mt-6">
          {tab === 'overview' && (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="lg:col-span-2 space-y-4">
                <div className="bg-white rounded p-4 shadow">
                  <h3 className="font-semibold mb-3">Active Job Postings</h3>
                  <div className="space-y-3">
                    {isLoading ? (
                      <div className="text-gray-500">Loading jobs...</div>
                    ) : (
                      jobs.map((j) => (
                        <div key={j.id} className="border rounded p-3 flex items-center justify-between">
                          <div>
                            <div className="font-semibold">{j.title}</div>
                            <div className="text-sm text-gray-500">{j.location} • {j.postedAgo || j.createdAt || ''}</div>
                            <div className="text-sm mt-1">{j.salary || j.price || ''} • <span className="text-sm text-gray-500">{j.applicants ?? j.applicationsCount ?? 0} applications</span></div>
                          </div>
                          <div className="flex gap-2">
                            <button onClick={() => handleViewJob(j)} className="px-3 py-1 rounded border text-sm">View</button>
                            <button onClick={() => handleEditJob(j)} className="px-3 py-1 rounded bg-black text-white text-sm">Edit</button>
                          </div>
                        </div>
                      ))
                    )}
                  </div>
                </div>
              </div>

              <div className="lg:col-span-1 space-y-4">
                <div className="bg-white rounded p-4 shadow">
                  <h4 className="font-semibold mb-3">Recent Applications</h4>
                  {appsLoading ? <div className="text-gray-500">Loading applications...</div> : <ApplicationList applications={applications} onView={handleViewApplication} onMessage={handleMessage} /> }
                </div>
              </div>
            </div>
          )}

          {tab === 'myjobs' && (
            <div className="mt-4 space-y-4">
              <h3 className="font-semibold">My Job Postings</h3>
              {isLoading ? (
                <div className="text-gray-500">Loading jobs...</div>
              ) : (
                jobs.map((j) => (
                  <div key={j.id} className="bg-white rounded p-4 shadow flex items-center justify-between">
                    <div>
                      <div className="font-semibold">{j.title}</div>
                      <div className="text-sm text-gray-500">{j.location} • {j.postedAgo || j.createdAt || ''}</div>
                      <div className="text-sm mt-1">{j.salary || j.price || ''} • <span className="text-sm text-gray-500">{j.applicants ?? j.applicationsCount ?? 0} applications</span></div>
                    </div>
                    <div className="flex gap-2">
                      <button onClick={() => handleViewJob(j)} className="px-3 py-1 rounded border text-sm">View Application</button>
                      <button onClick={() => handleEditJob(j)} className="px-3 py-1 rounded bg-black text-white text-sm">Edit Job</button>
                    </div>
                  </div>
                ))
              )}
            </div>
          )}

          {tab === 'applications' && (
            <div className="mt-4 bg-white rounded p-4 shadow">
              <h3 className="font-semibold mb-3">Applications</h3>
              {appsLoading ? <div className="text-gray-500">Loading applications...</div> : <ApplicationList applications={applications} onView={handleViewApplication} onMessage={handleMessage} /> }
            </div>
          )}

          {tab === 'browse' && (
            <div className="mt-4">
              <h3 className="font-semibold mb-3">Browse Housemaids</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {maids.map((m) => (
                  <div key={m.id} className="bg-white rounded p-4 shadow">
                    <div className="flex items-start gap-3">
                      <div className="w-12 h-12 rounded-full bg-gray-200 flex items-center justify-center text-lg">UA</div>
                      <div className="flex-1">
                        <div className="font-semibold">{m.name}</div>
                        <div className="text-sm text-gray-500">{m.title} • {m.location}</div>
                        <div className="mt-2 flex gap-2">
                          <button onClick={() => navigate('/profile')} className="px-3 py-1 rounded border text-sm">View Profile</button>
                          <button onClick={async () => {
                              if (m.id) {
                                try {
                                  const conv = await openConversation(m.id);
                                  navigate(`/messages/${conv.id}`);
                                  return;
                                } catch (err) {
                                  console.error('Failed to open conversation', err);
                                }
                              }
                              navigate('/messages', { state: { from: 'browse', selected: m.name } });
                            }} className="px-3 py-1 rounded border text-sm">Message</button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {tab === 'contracts' && (
            <div className="mt-4 bg-white rounded p-4 shadow">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-semibold">Contracts</h3>
                <button onClick={() => navigate('/contracts')} className="px-3 py-1 rounded bg-blue-500 text-white">+ Create New Contract</button>
              </div>
              <ContractsList hideHeader />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
