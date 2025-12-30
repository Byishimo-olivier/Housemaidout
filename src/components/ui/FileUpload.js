import React, { useRef, useState } from 'react';

export default function FileUpload({ onFile }) {
  const inputRef = useRef();
  const [fileName, setFileName] = useState(null);

  function handleChange(e) {
    const f = e.target.files?.[0];
    if (f) {
      setFileName(f.name);
      onFile && onFile(f);
    }
  }

  return (
    <div>
      <div
        onClick={() => inputRef.current.click()}
        className="p-4 rounded border border-gray-200 bg-white cursor-pointer"
      >
        <div className="text-sm text-muted">Upload identity document (PNG, JPG, PDF)</div>
        <div className="mt-2 text-sm text-gray-700">{fileName || 'No file chosen'}</div>
      </div>
      <input ref={inputRef} type="file" className="hidden" onChange={handleChange} />
    </div>
  );
}
