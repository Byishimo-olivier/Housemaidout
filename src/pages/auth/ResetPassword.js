import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import TextInput from '../../components/ui/TextInput';
import Button from '../../components/ui/Button';

export default function ResetPassword() {
  const { register, handleSubmit } = useForm();
  const [done, setDone] = useState(false);

  function onSubmit(values) {
    // stubbed
    setDone(true);
  }

  if (done) {
    return (
      <div className="min-h-screen bg-blue-50 flex items-center justify-center py-10 px-4">
        <div className="w-full max-w-md">
          <div className="bg-white rounded-lg shadow px-6 py-8 text-center">
            <h3 className="text-lg font-semibold">Password updated</h3>
            <p className="mt-4 text-sm text-gray-600">You can now sign in with your new password.</p>
            <div className="mt-6">
              <a href="/login" className="text-blue-600">Go to login</a>
            </div>
          </div>
        </div>
      </div>
    );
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
            <h2 className="text-lg font-semibold">Reset password</h2>
            <p className="text-sm text-gray-500">Enter a new password to continue.</p>
          </div>

          <form onSubmit={handleSubmit(onSubmit)}>
            <TextInput label="New password" name="password" type="password" register={register} inputClassName="bg-gray-200 placeholder-gray-500 rounded-full px-4 py-3" />
            <TextInput label="Confirm password" name="confirmPassword" type="password" register={register} inputClassName="bg-gray-200 placeholder-gray-500 rounded-full px-4 py-3" />
            <Button type="submit" className="w-full">Update password</Button>
          </form>
        </div>
      </div>
    </div>
  );
}