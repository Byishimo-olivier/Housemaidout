import React from 'react';
import { resolveAssetUrl } from '../../services/api';
import { useNavigate } from 'react-router-dom';
import useAuth from '../../hooks/useAuth';

export default function ProfileCard({ name, title, location, tags, rating }) {
  const navigate = useNavigate();
  const { user } = useAuth();

  const resolvedName = name || user?.name || user?.fullName || user?.email?.split('@')[0] || 'Uwineza Aline';
  const resolvedTitle = title || `${user?.experienceYears || 5} years experience`;
  const resolvedLocation = location || user?.location || user?.profile?.location || 'Kigali, Gasabo District';
  const resolvedTags = tags || user?.skills || ['Cooking','Cleaning','Childcare','Laundry','Elderly Care'];
  const resolvedRating = rating || user?.rating || 4.8;

  const salary = (() => {
    try {
      const s = JSON.parse(localStorage.getItem('salary_range') || '{}');
      if (s.min || s.max) return `RWF ${Number(s.min || 0).toLocaleString()} - RWF ${Number(s.max || 0).toLocaleString()}`;
    } catch (e) {}
    return user?.salaryRange || '80,000 RWF';
  })();

  const initials = resolvedName.split(' ').filter(Boolean).slice(0,2).map(s => s[0].toUpperCase()).join('');

  return (
    <div className="bg-white rounded p-6 shadow">
      <div className="flex items-start gap-4">
        <div className="w-16 h-16 rounded-full bg-gray-200 flex items-center justify-center text-xl">{user?.avatar ? <img src={resolveAssetUrl(user.avatar)} alt={resolvedName} className="w-full h-full object-cover rounded-full" /> : initials}</div>

        <div className="flex-1">
          <div className="flex items-center gap-3">
            <div className="text-lg font-semibold">{resolvedName}</div>
            <div className="text-xs bg-green-100 text-green-700 px-2 py-0.5 rounded">Verified</div>
            <div className="ml-auto text-sm text-gray-500">Profile viewers <span className="font-semibold">{user?.profileViews || 156}</span></div>
            <button onClick={() => navigate('/profile/edit')} className="ml-3 text-sm px-2 py-1 border rounded">Edit</button>
          </div>

          <div className="text-sm text-gray-500 mt-1">{resolvedTitle}</div>

          <div className="flex items-center gap-3 mt-2 text-sm">
            <div className="font-semibold">{resolvedRating} <span className="text-yellow-400">★</span></div>
            <div className="text-gray-400">({user?.reviewsCount || 12} reviews)</div>
          </div>

          <div className="flex gap-2 mt-3 flex-wrap">
            {resolvedTags.map((t) => (
              <span key={t} className="text-xs bg-gray-100 px-2 py-1 rounded">{t}</span>
            ))}
          </div>

          <div className="flex items-center gap-3 mt-3 text-sm text-gray-500">
            <div>{resolvedLocation}</div>
            <div className="ml-3 px-2 py-1 bg-gray-50 rounded text-sm">Salary: <span className="font-semibold">{salary}</span></div>
            <button onClick={() => navigate('/profile/salary')} className="ml-3 text-sm text-blue-600 hover:underline">Edit Salary</button>
          </div>
        </div>
      </div>
    </div>
  );
}