import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import useAuth from '../../hooks/useAuth';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { loginSchema } from '../../validation/auth';
import TextInput from '../../components/ui/TextInput';
import Button from '../../components/ui/Button';

export default function Login() {
  const navigate = useNavigate();
  const location = useLocation();
  const { login } = useAuth();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({ resolver: yupResolver(loginSchema) });

  async function onSubmit(values) {
    try {
      const data = await (await import('../../services/auth')).login(values);
      const token = data.token || data.accessToken;
      const user = data.user || data;
      if (token) {
        const me = await login(token, user);
        const from = location.state?.from?.pathname;
        const redirect = from || (me?.role === 'employer' ? '/employer/dashboard' : me?.role === 'admin' ? '/admin' : '/dashboard'); // employers go to employer dashboard
        navigate(redirect, { replace: true });
      }
    } catch (err) {
      console.error('Login failed', err);
      alert(err?.response?.data?.message || 'Login failed');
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
            <p className="text-sm text-gray-500">You're Welcome! Please login with your information.</p>
          </div>

          <div className="flex items-center bg-gray-100 rounded-full p-1 mb-6">
            <div className="flex-1 py-2 rounded-full bg-white text-sm text-gray-900 text-center">Login</div>
            <button type="button" onClick={() => navigate('/register')} className="flex-1 py-2 rounded-full text-sm text-gray-700">Register</button>
          </div>

          <form onSubmit={handleSubmit(onSubmit)}>
            <TextInput label="Email" name="email" type="email" register={register} errors={errors} inputClassName="bg-gray-200" />
            <TextInput label="Password" name="password" type="password" register={register} errors={errors} inputClassName="bg-gray-200" />

            <div className="flex items-center justify-between mb-4">
              <div></div>
              <a href="/forgot-password" className="text-sm text-blue-600">Forgot password?</a>
            </div>

            <Button type="submit" className="w-full">Sign in</Button>
          </form>
        </div>
      </div>
    </div>
  );
}
