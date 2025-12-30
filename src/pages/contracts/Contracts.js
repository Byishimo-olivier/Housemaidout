import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useContracts, useTerminateContract } from '../../hooks/useContracts';
import { downloadContract } from '../../services/contracts';

export function ContractsList({ hideHeader = false }) {
  const { data: contracts = [], isLoading, error } = useContracts();
  const terminate = useTerminateContract();
  const [downloading, setDownloading] = useState(null);

  if (isLoading) return <div className="p-4">Loading contracts...</div>;
  if (error) return <div className="p-4 text-red-600">Failed to load contracts</div>;

  function getFileNameFromDisposition(disposition, fallbackId) {
    if (!disposition) return `contract-${fallbackId}.pdf`;
    const match = /filename[^;=\n]*=((['"]).*?\2|[^;\n]*)/.exec(disposition);
    if (match) return match[1].replace(/['"]/g, '');
    return `contract-${fallbackId}.pdf`;
  }

  async function handleDownload(id) {
    try {
      setDownloading(id);
      const res = await downloadContract(id);
      const disposition = res.headers['content-disposition'] || res.headers['Content-Disposition'];
      const filename = getFileNameFromDisposition(disposition, id);
      const blob = new Blob([res.data], { type: res.headers['content-type'] || 'application/octet-stream' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = filename;
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(url);
    } catch (err) {
      console.error('Download failed', err);
      alert('Failed to download contract');
    } finally {
      setDownloading(null);
    }
  }

  async function handleTerminate(id) {
    const ok = window.confirm('Are you sure you want to terminate this contract? This action cannot be undone.');
    if (!ok) return;
    try {
      await terminate.mutateAsync(id);
      alert('Contract terminated');
    } catch (err) {
      console.error('Terminate failed', err);
      alert('Failed to terminate contract');
    }
  }

  return (
    <div className="mt-2 space-y-4">
      {!hideHeader && (
        <>
          <h3 className="text-lg font-semibold">Contract Management</h3>
          <div className="text-sm text-gray-500 mt-1">Manage your job contracts</div>
        </>
      )}

      {contracts.length === 0 && <div className="text-gray-500 mt-4">No contracts found</div>}

      {contracts.map((c) => (
        <div key={c.id} className="bg-white rounded p-4 shadow flex items-center justify-between">
          <div>
            <div className="font-semibold">{c.maidName || c.maid?.name || 'Maid'}</div>
            <div className="text-sm text-gray-500">{c.type || 'Full-time Employment'}</div>

            <div className="mt-3 text-sm text-gray-600 grid grid-cols-2 gap-4">
              <div>Start Date <div className="font-semibold">{c.startDate ? new Date(c.startDate).toLocaleDateString() : '-'}</div></div>
              <div>End Date <div className="font-semibold">{c.endDate ? new Date(c.endDate).toLocaleDateString() : '-'}</div></div>
              <div>Salary <div className="font-semibold">{c.salary || c.price || ''}</div></div>
              <div>Signed By <div className="font-semibold">{(c.signedByCount || 0) + '/' + (c.totalSigners || 2)}</div></div>
            </div>
          </div>

          <div className="flex gap-2">
            <button onClick={() => alert('View contract ' + c.id)} className="px-3 py-1 rounded border text-sm">View Contract</button>
            <button onClick={() => handleDownload(c.id)} disabled={downloading === c.id} className="px-3 py-1 rounded border text-sm">{downloading === c.id ? 'Downloading...' : 'Download'}</button>
            <button onClick={() => handleTerminate(c.id)} disabled={terminate.isLoading} className="px-3 py-1 rounded bg-red-600 text-white text-sm">{terminate.isLoading ? 'Processing...' : 'Terminate'}</button>
          </div>
        </div>
      ))}
    </div>
  );
}

export default function Contracts() {
  const navigate = useNavigate();

  return (
    <section className="container mx-auto p-4">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h2 className="text-xl font-semibold">Contracts</h2>
          <div className="text-sm text-gray-500">Create and manage contracts</div>
        </div>

        <div>
          <button onClick={() => navigate('/contracts/templates')} className="px-3 py-1 rounded bg-blue-500 text-white">+ Create New Contract</button>
        </div>
      </div>

      <ContractsList />
    </section>
  );
}
