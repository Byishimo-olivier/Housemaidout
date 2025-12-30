import React, { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';

function Step1({ template, onNext }) {
  return (
    <div>
      <div className="mb-2 text-sm text-gray-500">Step 1: Select Template</div>
      <div className="p-4 border rounded bg-gray-50">Selected template: <b>{template}</b></div>
      <div className="mt-4 flex justify-end">
        <button onClick={onNext} className="px-4 py-2 rounded bg-blue-500 text-white">Next</button>
      </div>
    </div>
  );
}

function Step2({ data, onChange, onNext, onPrev }) {
  return (
    <div>
      <div className="mb-2 text-sm text-gray-500">Step 2: Employee Information</div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <input placeholder="enter full name" value={data.employeeName} onChange={(e) => onChange('employeeName', e.target.value)} className="p-2 border rounded" />
        <input placeholder="employer email" value={data.email} onChange={(e) => onChange('email', e.target.value)} className="p-2 border rounded" />
        <input placeholder="phone number" value={data.phone} onChange={(e) => onChange('phone', e.target.value)} className="p-2 border rounded" />
        <input placeholder="position" value={data.position} onChange={(e) => onChange('position', e.target.value)} className="p-2 border rounded" />
      </div>
      <div className="mt-4 flex justify-between">
        <button onClick={onPrev} className="px-4 py-2 rounded border">Previous</button>
        <button onClick={onNext} className="px-4 py-2 rounded bg-blue-500 text-white">Next</button>
      </div>
    </div>
  );
}

function Step3({ data, onChange, onNext, onPrev }) {
  return (
    <div>
      <div className="mb-2 text-sm text-gray-500">Step 3: Contract Terms</div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <input placeholder="Start Date" value={data.startDate} onChange={(e) => onChange('startDate', e.target.value)} className="p-2 border rounded" />
        <input placeholder="End Date" value={data.endDate} onChange={(e) => onChange('endDate', e.target.value)} className="p-2 border rounded" />
        <input placeholder="Salary" value={data.salary} onChange={(e) => onChange('salary', e.target.value)} className="p-2 border rounded" />
        <input placeholder="Payment Frequency" value={data.frequency} onChange={(e) => onChange('frequency', e.target.value)} className="p-2 border rounded" />
      </div>
      <div className="mt-4 flex justify-between">
        <button onClick={onPrev} className="px-4 py-2 rounded border">Previous</button>
        <button onClick={onNext} className="px-4 py-2 rounded bg-blue-500 text-white">Next</button>
      </div>
    </div>
  );
}

function Step4({ data, onPrev, onCreate }) {
  return (
    <div>
      <div className="mb-2 text-sm text-gray-500">Step 4: Review & Sign</div>
      <div className="p-4 border rounded bg-gray-50">
        <div className="mb-2">Employee: <b>{data.employeeName}</b></div>
        <div className="mb-2">Position: <b>{data.position}</b></div>
        <div className="mb-2">Salary: <b>{data.salary}</b></div>
        <div className="mb-2">Duration: <b>{data.startDate} - {data.endDate}</b></div>
        <div className="mt-4 p-2 bg-green-50 text-green-700 rounded">Contract compliant with labor laws and regulations</div>
      </div>
      <div className="mt-4 flex justify-between">
        <button onClick={onPrev} className="px-4 py-2 rounded border">Previous</button>
        <button onClick={onCreate} className="px-4 py-2 rounded bg-blue-500 text-white">Create Contract</button>
      </div>
    </div>
  );
}

export default function ContractWizard() {
  const { templateId } = useParams();
  const [step, setStep] = useState(1);
  const [form, setForm] = useState({ employeeName: '', email: '', phone: '', position: '', startDate: '', endDate: '', salary: '', frequency: '' });
  const navigate = useNavigate();

  function onChange(field, value) {
    setForm((s) => ({ ...s, [field]: value }));
  }

  function handleCreate() {
    // Placeholder: in a real app we'd call the API to create the contract
    alert('Contract created (mock)');
    navigate('/contracts');
  }

  return (
    <section className="container mx-auto p-4">
      <div className="bg-white rounded p-6 shadow">
        <h3 className="text-lg font-semibold">Contract Creation Wizard</h3>
        <div className="mt-4">
          <div className="flex items-center gap-4 mb-4">
            <div className={`w-8 h-8 rounded-full flex items-center justify-center ${step >= 1 ? 'bg-blue-500 text-white' : 'bg-gray-200'}`}>1</div>
            <div className={`w-8 h-8 rounded-full flex items-center justify-center ${step >= 2 ? 'bg-blue-500 text-white' : 'bg-gray-200'}`}>2</div>
            <div className={`w-8 h-8 rounded-full flex items-center justify-center ${step >= 3 ? 'bg-blue-500 text-white' : 'bg-gray-200'}`}>3</div>
            <div className={`w-8 h-8 rounded-full flex items-center justify-center ${step >= 4 ? 'bg-blue-500 text-white' : 'bg-gray-200'}`}>4</div>
          </div>

          {step === 1 && <Step1 template={templateId || 'none'} onNext={() => setStep(2)} />}
          {step === 2 && <Step2 data={form} onChange={onChange} onNext={() => setStep(3)} onPrev={() => setStep(1)} />}
          {step === 3 && <Step3 data={form} onChange={onChange} onNext={() => setStep(4)} onPrev={() => setStep(2)} />}
          {step === 4 && <Step4 data={form} onPrev={() => setStep(3)} onCreate={handleCreate} />}
        </div>
      </div>
    </section>
  );
}
