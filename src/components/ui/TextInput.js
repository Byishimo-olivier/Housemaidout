import React from 'react';

export default function TextInput({ label, name, register, errors, type = 'text', placeholder, className = '', inputClassName = '' }) {
  const error = errors?.[name]?.message;
  return (
    <div className={`mb-4 ${className}`}>
      {label && <label className="block text-sm font-medium text-gray-700 mb-1">{label}</label>}
      <input
        {...(register ? register(name) : {})}
        name={name}
        type={type}
        placeholder={placeholder}
        className={`mt-1 block w-full rounded-full px-4 py-3 placeholder-gray-400 ${error ? 'ring-1 ring-red-500' : 'border border-transparent'} ${inputClassName}`}
      />
      {error && <p className="text-sm text-red-600 mt-1">{error}</p>}
    </div>
  );
}
