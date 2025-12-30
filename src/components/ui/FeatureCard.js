import React from 'react';

export default function FeatureCard({ title, description, icon, iconBg = 'bg-gray-50', iconColor = 'text-blue-600', className = '' }) {
  return (
    <div className={`bg-white rounded p-6 shadow flex gap-4 items-start ${className}`}>
      <div className={`w-12 h-12 rounded-full flex items-center justify-center ${iconBg} ${iconColor} text-xl`}>{icon}</div>
      <div>
        <div className="font-semibold">{title}</div>
        <div className="text-sm text-gray-600">{description}</div>
      </div>
    </div>
  );
} 
