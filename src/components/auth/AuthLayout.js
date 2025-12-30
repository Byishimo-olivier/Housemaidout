import React from 'react';
import logo from '../../assets/logo.svg';

export default function AuthLayout({ title, children }) {
  return (
    <div className="min-h-screen flex flex-col md:flex-row">
      <aside className="md:w-1/2 bg-accent text-white flex items-center justify-center p-8">
        <div className="max-w-md text-center">
          <img src={logo} alt="HouseMaid" className="mx-auto mb-6 w-14 h-14" />
          <h2 className="text-2xl font-bold mb-2">House Maid Recruiting</h2>
          <p className="opacity-90">Find trusted housemaids or create your professional profile. Secure, verified, and easy to use.</p>
        </div>
      </aside>
      <main className="md:w-1/2 flex items-center justify-center p-8 bg-gray-50">
        <div className="w-full max-w-md bg-white p-6 rounded shadow-soft">
          <h3 className="text-lg font-semibold mb-4">{title}</h3>
          {children}
        </div>
      </main>
    </div>
  );
}
