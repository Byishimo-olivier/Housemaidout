import React from 'react';

export default function EmployerProfile() {
  return (
    <section className="container mx-auto p-4">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-semibold">Employer Profile</h2>
          <p className="text-gray-600 mt-2">Employer profile content and company details.</p>
        </div>

        <div>
          <a href="/employer/dashboard" className="px-3 py-1 rounded bg-black text-white">Open Dashboard</a>
        </div>
      </div>
    </section>
  );
}
