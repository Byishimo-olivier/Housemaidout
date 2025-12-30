import React from 'react';

export default function PresenceDot({ online }) {
  return (
    <span className={`w-2.5 h-2.5 rounded-full ${online ? 'bg-green-500' : 'bg-gray-300'} inline-block`} />
  );
}
