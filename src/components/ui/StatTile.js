import React from 'react';

export default function StatTile({ value = '0', label = '' }) {
  return (
    <div className="bg-white rounded p-4 shadow text-center">
      <div className="text-2xl font-bold">{value}</div>
      <div className="text-sm text-gray-500">{label}</div>
    </div>
  );
}