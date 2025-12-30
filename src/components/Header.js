import React, { useState, useRef, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import logo from '../assets/logo.svg';
import { resolveAssetUrl } from '../services/api';
import ProfileDropdown from './ui/ProfileDropdown';
import useAuth from '../hooks/useAuth';

export default function Header() {
  const { user, logout } = useAuth();
  const [open, setOpen] = useState(false);
  const profileRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    function handleClick(e) {
      if (open && profileRef.current && !profileRef.current.contains(e.target)) {
        setOpen(false);
      }
    }
    function handleKey(e) {
      if (e.key === 'Escape') setOpen(false);
    }
    document.addEventListener('click', handleClick);
    document.addEventListener('keydown', handleKey);
    return () => {
      document.removeEventListener('click', handleClick);
      document.removeEventListener('keydown', handleKey);
    };
  }, [open]);

  // Public header (landing) for unauthenticated users
  if (!user) {
    return (
      <header className="bg-blue-600 text-white py-4">
        <div className="container mx-auto px-4 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-3">
            <img src={logo} alt="HouseMaid" className="w-8 h-8" />
            <div className="font-semibold">HouseMaid Connect Rwanda</div>
          </Link>

          <div className="flex gap-2 items-center">
            <Link to="/register" className="px-3 py-1 rounded bg-white text-blue-600 text-sm">SignUp</Link>
            <Link to="/login" className="px-3 py-1 rounded bg-white/20 text-white text-sm">Sign in</Link>
            <Link to="/jobs/create" className="px-3 py-1 rounded bg-black text-white text-sm">post job</Link>
          </div>
        </div>
      </header>
    );
  }

  // Authenticated header
  function handleLogout() {
    logout();
    navigate('/login');
  }

  const displayName = user?.name || user?.fullName || user?.email?.split('@')[0] || 'User';
  const role = (user?.role || (user?.userType && typeof user.userType === 'string' ? user.userType.toLowerCase() : user?.userType?.name?.toLowerCase())) || '';
  const initials = displayName.split(' ').filter(Boolean).slice(0,2).map(s => s[0].toUpperCase()).join('');

  return (
    <header className="bg-white shadow-sm">
      <div className="bg-pink-50">
        <div className="container mx-auto px-4 py-2 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-3">
            <div className="bg-blue-600 p-1 rounded">
              <img src={logo} alt="HouseMaid" className="w-6 h-6" />
            </div>
            <span className="text-sm font-semibold">HouseMaid Connect</span>
          </Link>

          <div className="flex items-center gap-3">
            <Link to="/messages" aria-label="messages" className="relative p-2 rounded hover:bg-gray-100">
              <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5 text-gray-700" viewBox="0 0 24 24" fill="none" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 10h.01M12 10h.01M16 10h.01M21 12c0 4.418-4.03 8-9 8-1.346 0-2.607-.226-3.664-.618L3 21l1.618-5.336C3.837 14.154 3 13.12 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"/></svg>
              {user?.unreadMessages > 0 && <span className="absolute -top-1 -right-1 bg-red-600 text-white text-[10px] px-1 rounded-full">{user.unreadMessages}</span>}
            </Link>

            <button aria-label="notifications" className="relative p-2 rounded hover:bg-gray-100">
              <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5 text-gray-700" viewBox="0 0 24 24" fill="none" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6 6 0 10-12 0v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"/></svg>
              {user?.notificationsCount > 0 && <span className="absolute -top-1 -right-1 bg-red-600 text-white text-[10px] px-1 rounded-full">{user.notificationsCount}</span>}
            </button>

            <div ref={profileRef} className="relative">
            <div onClick={() => setOpen(!open)} className="flex items-center gap-3 bg-white px-3 py-1 rounded shadow-sm cursor-pointer">
              {user?.avatar ? (
                <img src={resolveAssetUrl(user.avatar)} alt={displayName} className="w-8 h-8 rounded-full object-cover" />
              ) : (
                <div className="w-8 h-8 rounded-full bg-gray-200 flex items-center justify-center text-sm">{initials}</div>
              )}

              <div className="hidden sm:block">
                <div className="text-sm font-semibold">{displayName}</div>
                <div className="text-xs text-gray-500">{role}</div>
              </div>
              <div className="ml-3 text-gray-400 hover:text-gray-700">▾</div>
            </div>

            {open && <ProfileDropdown onLogout={() => { setOpen(false); handleLogout(); }} />}
          </div>
          </div>
        </div>
      </div>
    </header>
  );
}
