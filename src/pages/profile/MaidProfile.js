import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import ProfileCard from '../../components/ui/ProfileCard';
import StatTile from '../../components/ui/StatTile';
import ApplicationList from '../../components/ui/ApplicationList';
import api from '../../services/api';
import useAuth from '../../hooks/useAuth';

export default function MaidProfile() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [tab, setTab] = useState('overview');
  const [applications, setApplications] = useState([]);
  const [loadingApps, setLoadingApps] = useState(false);
  const [appsError, setAppsError] = useState(null);

  // fetch applications when the applications tab is selected
  useEffect(() => {
    let ignore = false;
    async function loadApplications() {
      setLoadingApps(true);
      setAppsError(null);
      try {
        const res = await api.get('/applications/me');
        if (!ignore) setApplications(res.data || []);
      } catch (err) {
        console.error('Failed to load applications', err);
        if (!ignore) setAppsError(err);
      } finally {
        if (!ignore) setLoadingApps(false);
      }
    }

    if (tab === 'applications') {
      loadApplications();
    }

    return () => { ignore = true; };
  }, [tab]);
  const name = user?.name || user?.fullName || 'Uwineza Aline';
  const phone = user?.phone || user?.profile?.phone || '+250 788 123 456';
  const email = user?.email || 'uwineza@example.com';
  const location = user?.location || user?.profile?.location || 'Kigali, Gasabo District';
  const rating = user?.rating || 4.8;

  return (
    <section className="container mx-auto p-4">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h2 className="text-xl font-semibold">My Profile</h2>
          <p className="text-gray-600 mt-2">Manage your profile and job applications</p>
        </div>

        <div className="flex items-center gap-3">
          <button onClick={() => navigate('/profile/edit')} className="px-3 py-1 rounded border">Edit Profile</button>
          <Link to="/profile/salary" className="px-3 py-1 rounded bg-blue-600 text-white">Salary Expectation</Link>
        </div>
      </div>

      {/* Top area with profile card */}
      <div className="bg-white rounded p-6 shadow">
        <div>
          <ProfileCard name={name} title={`${user?.experienceYears || 5} years experience`} location={location} rating={rating} />
        </div>

        {/* Stat tiles row under profile card */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 mt-4">
          <StatTile value={user?.activeApplications || '7'} label="Active Applications" />
          <StatTile value={user?.totalApplications || '24'} label="Total Applications" />

          <div className="relative">
            <StatTile value={user?.messagesCount || '8'} label="Messages" />
            {user?.unreadMessages > 0 ? (
              <div className="absolute -top-2 -right-2 bg-red-600 text-white text-xs px-2 py-0.5 rounded-full">{user.unreadMessages} New</div>
            ) : null}
          </div>

          <StatTile value={user?.avgRating || '4.8'} label="Average Rating" />
        </div>
      </div>

      {/* Tabs */}
      <div className="flex items-start gap-3 mt-4">
        <div className="flex gap-2 text-sm bg-gray-100 rounded p-1">
          <button onClick={() => navigate('/dashboard', { state: { tab: 'overview' } })} className={`px-3 py-1 rounded ${tab === 'overview' ? 'bg-white' : ''}`}>Overview</button>
          <button onClick={() => navigate('/dashboard', { state: { tab: 'find' } })} className={`px-3 py-1 rounded ${tab === 'find' ? 'bg-white' : ''}`}>Find Job</button>
          <button onClick={() => navigate('/dashboard', { state: { tab: 'applications' } })} className={`px-3 py-1 rounded ${tab === 'applications' ? 'bg-white' : ''}`}>My Applications</button>
          <button onClick={() => setTab('profile')} className={`px-3 py-1 rounded ${tab === 'profile' ? 'bg-white' : ''}`}>My Profile</button>
          <button onClick={() => navigate('/dashboard', { state: { tab: 'settings' } })} className={`px-3 py-1 rounded ${tab === 'settings' ? 'bg-white' : ''}`}>Settings</button>
        </div>
      </div>

      {/* Main content */}
      {tab === 'overview' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mt-6">
          <div className="lg:col-span-2 space-y-4">
            <div className="bg-white rounded p-4 shadow">
              <div className="flex items-center justify-between">
                <h3 className="font-semibold mb-3">Personal Information</h3>
                <button onClick={() => navigate('/profile/edit')} className="text-sm border px-2 py-1 rounded">Edit</button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <div className="text-sm text-gray-700">Full Name</div>
                  <div className="font-medium">{name}</div>

                  <div className="text-sm text-gray-700 mt-3">Phone Number</div>
                  <div className="flex items-center gap-3">
                    <div className="font-medium">{phone}</div>
                    <button onClick={() => navigate('/profile/edit')} className="text-xs text-gray-500">✏️ Edit</button>
                  </div>

                  <div className="text-sm text-gray-700 mt-3">Email</div>
                  <div className="font-medium">{email}</div>
                </div>

                <div>
                  <div className="text-sm text-gray-700">Location</div>
                  <div className="font-medium">{location}</div>

                  <div className="text-sm text-gray-700 mt-3">Verification Status</div>
                  <div className="flex gap-2 mt-2 items-center">
                    <div className="flex items-center gap-2 text-sm text-green-700">
                      <span className="bg-green-100 px-2 py-0.5 rounded">Identity Verified ✓</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-green-700">
                      <span className="bg-green-100 px-2 py-0.5 rounded">Background Check ✓</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white rounded p-4 shadow">
              <div className="flex items-center justify-between">
                <h3 className="font-semibold mb-3">Experience & Skills</h3>
                <button onClick={() => navigate('/profile/edit')} className="text-sm border px-2 py-1 rounded">Edit</button>
              </div>
              <div className="text-sm text-gray-700">{user?.experienceYears || '5'} years experience</div>
              <div className="flex gap-2 mt-3 flex-wrap">
                {(user?.skills || ['Cooking','Cleaning','Childcare','Laundry']).map((s) => (
                  <span key={s} className="text-xs bg-gray-100 px-2 py-1 rounded">{s}</span>
                ))}
              </div>
            </div>

            <div className="bg-white rounded p-4 shadow">
              <div className="flex items-center justify-between">
                <h3 className="font-semibold mb-3">Work History</h3>
                <button onClick={() => navigate('/profile/edit')} className="text-sm border px-2 py-1 rounded">Add</button>
              </div>
              {(user?.workHistory || [{ title: 'Cleaner - Johnson Residence', date: '2018 - 2020', desc: 'Maintained cleanliness and organization of a large household.' }]).map((w, idx) => (
                <div key={idx} className="mb-3">
                  <div className="font-medium">{w.title} ({w.date})</div>
                  <div className="text-sm text-gray-700 mt-1">{w.desc}</div>
                </div>
              ))}
            </div>
          </div>

          <aside className="space-y-4">
            <div className="bg-white rounded p-4 shadow">
              <h4 className="font-medium mb-2">Documents</h4>
              <ul className="text-sm text-gray-700 space-y-1">
                {(user?.documents || ['National ID', 'References', 'Certificates']).map((d) => (
                  <li key={d} className="flex items-center gap-2">📄 <span>{d}</span></li>
                ))}
              </ul>
            </div>

            <div className="bg-white rounded p-4 shadow">
              <h4 className="font-medium mb-2">Ratings & Reviews</h4>
              <div className="text-sm text-gray-700">{rating} based on {user?.reviewsCount || 12} reviews</div>
              <button onClick={() => navigate('/profile/reviews')} className="mt-3 px-3 py-1 rounded border text-sm">View All Reviews</button>
            </div>
          </aside>
        </div>
      )}

      {tab === 'applications' && (
        <div className="mt-6">
          <h3 className="font-semibold mb-3">My Applications</h3>

          {loadingApps ? (
            <div>Loading applications…</div>
          ) : appsError ? (
            <div className="text-red-600">Failed to load applications.</div>
          ) : (
            <ApplicationList applications={applications} onView={(a) => alert('View ' + a.jobTitle)} onMessage={(a) => alert('Message ' + a.employer)} />
          )}

          <div className="mt-3">
            <button onClick={() => navigate('/dashboard')} className="px-3 py-1 rounded border">View All Applications</button>
          </div>
        </div>
      )}

      {tab === 'profile' && (
        <div className="mt-6">
          <h3 className="font-semibold mb-3">Profile</h3>
          <p className="text-gray-600">Profile details (same as Overview).</p>
        </div>
      )}

      {tab === 'settings' && (
        <div className="mt-6">
          <h3 className="font-semibold mb-3">Settings</h3>
          <p className="text-gray-600">Manage privacy and notification settings here.</p>
          <div className="mt-3">
            <button onClick={() => navigate('/profile/edit')} className="px-3 py-1 rounded border">Edit Profile</button>
          </div>
        </div>
      )}
    </section>
  );
}
