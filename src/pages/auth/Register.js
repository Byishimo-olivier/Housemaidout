import React, { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { registerSchema } from '../../validation/auth';
import TextInput from '../../components/ui/TextInput';
import Button from '../../components/ui/Button';
import FileUpload from '../../components/ui/FileUpload';
import useAuth from '../../hooks/useAuth';
import { useNavigate } from 'react-router-dom';

export default function Register() {
  const [showPassword] = useState(false);

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm({ resolver: yupResolver(registerSchema) });

  useEffect(() => {
    // default role to maid for registration
    setValue('role', 'maid');
  }, [setValue]);

  const { login } = useAuth();
  const navigate = useNavigate();

  async function onSubmit(values) {
    try {
      const payload = { ...values};
      // If file needs uploading, add upload logic here
      const data = await (await import('../../services/auth')).register(payload);
      // expected response: { token, user }
      const token = data.token || data.accessToken;
      const user = data.user || data;
      if (token) {
        const me = await login(token, user);
        const redirect = me?.role === 'employer' ? '/employer/dashboard' : me?.role === 'admin' ? '/admin' : '/dashboard'; // employers go to employer dashboard
        navigate(redirect, { replace: true });
      }
    } catch (err) {
      console.error('Register failed', err);
      alert(err?.response?.data?.message || 'Registration failed');
    }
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
            <h2 className="text-lg font-semibold">House Maid Signup</h2>
            <p className="text-sm text-gray-500">You're Welcome! Please Signup with Your information.</p>
          </div>

          {/* Toggle */}
          <div className="flex items-center bg-gray-100 rounded-full p-1 mb-6">
            <button type="button" onClick={() => navigate('/login')} className="flex-1 py-2 rounded-full text-sm text-gray-700">Login</button>
            <div className="flex-1 py-2 rounded-full bg-white text-sm text-gray-900 text-center">Register</div>
          </div>

          <form onSubmit={handleSubmit(onSubmit)}>

            <TextInput label="Full Name" name="name" register={register} errors={errors} inputClassName="bg-gray-200" />

            <TextInput label="Email Address" name="email" type="email" register={register} errors={errors} inputClassName="bg-gray-200" />

            <TextInput label="Phone Number" name="phone" type="tel" register={register} errors={errors} placeholder="+250 xxx xxx xxx" inputClassName="bg-gray-200" />

            <TextInput label="Password" name="password" type={showPassword ? 'text' : 'password'} register={register} errors={errors} inputClassName="bg-gray-200" />

            <TextInput label="Confirm Password" name="confirmPassword" type={showPassword ? 'text' : 'password'} register={register} errors={errors} inputClassName="bg-gray-200" />

            <div className="mb-4">
              <div className="text-sm text-gray-700 mb-2">Identity Document</div>
              <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 bg-gray-50 text-center" onClick={() => document.getElementById('file-input')?.click()}>
                <FileUpload onFile={() => {}} />
              </div>
            </div>

            <div className="flex items-start gap-2 mb-4">
              <input {...register('terms')} id="terms" type="checkbox" className="mt-1" />
              <label htmlFor="terms" className="text-sm text-gray-700">I agree to the Terms and Conditions and Privacy Policy</label>
            </div>

            <Button type="submit" className="w-full bg-black">Create Account</Button>
          </form>
        </div>
      </div>
    </div>
  );
}
