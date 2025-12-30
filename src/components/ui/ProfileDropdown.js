import React from 'react';
import { Link } from 'react-router-dom';
import useAuth from '../../hooks/useAuth';

export default function ProfileDropdown({ onLogout }) {
  const { user } = useAuth();
  const displayName = user?.name || user?.fullName || user?.email?.split('@')[0] || 'User';
  const email = user?.email || '';

  return (
    <div className="absolute right-0 mt-2 w-56 bg-white rounded shadow-lg z-50 py-2">
      <div className="px-4 py-3 border-b">
        <div className="font-semibold text-sm">{displayName}</div>
        <div className="text-xs text-gray-500">{email}</div>
      </div>
      <Link to="/profile" className="block px-4 py-2 text-sm hover:bg-gray-100">My Profile</Link>
      <Link to="/profile/edit" className="block px-4 py-2 text-sm hover:bg-gray-100">Edit Profile</Link>
      <Link to="/settings" className="block px-4 py-2 text-sm hover:bg-gray-100">Settings</Link>
      <div className="border-t my-1"></div>
      <button onClick={onLogout} className="w-full text-left px-4 py-2 text-sm hover:bg-gray-100">Logout</button>
    </div>
  );
}
