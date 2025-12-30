import React from 'react';
import { useForm } from 'react-hook-form';
import TextInput from '../../components/ui/TextInput';
import Button from '../../components/ui/Button';

export default function ForgotPassword() {
  const { register, handleSubmit } = useForm();

  function onSubmit(values) {
    // stubbed
    alert('If this email exists, a reset link will be sent.');
  }

  return (
    <div className="min-h-screen bg-blue-50 flex items-start justify-center py-10 px-4">
      <div className="w-full max-w-md">
        <div className="mb-4 text-sm text-blue-800">
          <a href="/" className="hover:underline">← Back home</a>
        </div>

        <div className="bg-white rounded-lg shadow px-6 py-8">
          <div className="flex flex-col items-center mb-4">
            <img src={require('../../assets/logo.svg').default} alt="logo" className="w-10 h-10 mb-3" />
            <h2 className="text-lg font-semibold">Forgot password</h2>
            <p className="text-sm text-gray-500">Enter your email and we'll send a reset link.</p>
          </div>

          <form onSubmit={handleSubmit(onSubmit)}>
            <TextInput label="Email" name="email" type="email" register={register} inputClassName="bg-gray-200 placeholder-gray-500 rounded-full px-4 py-3" />
            <Button type="submit" className="w-full">Send reset link</Button>
          </form>
        </div>
      </div>
    </div>
  );
}