import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import api from '../../services/api';
import { resolveAssetUrl } from '../../services/api';
import * as profileService from '../../services/profile';
import useAuth from '../../hooks/useAuth';
import Button from '../../components/ui/Button';
import TextInput from '../../components/ui/TextInput';

const baseSchema = yup.object().shape({
  name: yup.string().required('Name is required'),
  phone: yup.string().nullable(),
  location: yup.string().nullable(),
  avatar: yup.string().url('Must be a valid URL').nullable(),
  skills: yup.string().nullable(),
  experience: yup.number().nullable().transform((value, original) => (original === '' ? null : value)),
  hourlyRate: yup.number().nullable().transform((value, original) => (original === '' ? null : value)),
  companyName: yup.string().nullable(),
  businessType: yup.string().nullable(),
  address: yup.string().nullable(),
  city: yup.string().nullable(),
  country: yup.string().nullable(),
  description: yup.string().nullable(),
  dateOfBirth: yup.string().nullable(),
  availability: yup.string()
    .nullable()
    .oneOf(['full-time','part-time','flexible'], 'Invalid availability option'),
  bio: yup.string().nullable(),
  languages: yup.string().nullable(),
  certifications: yup.string().nullable(),
});

export default function EditProfile() {
  const { user, login, logout } = useAuth();
  const navigate = useNavigate();

  const { register, handleSubmit, formState: { errors, isSubmitting }, reset } = useForm({
    resolver: yupResolver(baseSchema),
    defaultValues: {
      name: user?.name || user?.fullName || '',
      phone: user?.phone || '',
      location: user?.location || '',
      avatar: user?.avatar || '',
      skills: (user?.skills || []).join(', '),
      experience: user?.experienceYears || '',
      hourlyRate: (() => {
        try {
          const sr = user?.salaryRange || '';
          const m = sr ? sr.match(/([0-9,]+(?:\.\d+)?)/) : null;
          return m ? Number(m[1].replace(/,/g,'')) : '';
        } catch (e) { return ''; }
      })(),
      companyName: user?.companyName || user?.name || user?.fullName || '',
      businessType: user?.businessType || '',
      address: user?.address || user?.location || '',
      city: user?.city || '',
      country: user?.country || '',
      description: user?.description || '',
      dateOfBirth: '',
      availability: '',
      bio: '',
      languages: '',
      certifications: ''
    }
  });

  const [toast, setToast] = useState(null);
  const [profile, setProfile] = useState(null);
  const [resumeFile, setResumeFile] = useState(null);
  const [avatarFile, setAvatarFile] = useState(null);
  const [avatarPreview, setAvatarPreview] = useState(null);
  const [uploading, setUploading] = useState(false);

  // fetch role-specific profile to populate extra fields
  useEffect(() => {
    if (!user || !user.userType) return;

    const token = localStorage.getItem('auth_token');
    if (!token) return; // no token, let submit handle redirect

    if (user.userType === 'MAID' || (user.userType && user.userType.name === 'MAID')) {
      profileService.getProfile().then(res => {
        setProfile(res || {});
        reset(prev => ({
          ...prev,
          bio: res?.bio || '',
          hourlyRate: res?.hourlyRate || '',
          availability: res?.availability || '',
          experience: res?.experience || '',
          dateOfBirth: res?.dateOfBirth || '',
          skills: (() => {
            const s = res?.specializations;
            if (!s) return prev.skills;
            if (Array.isArray(s)) return s.join(', ');
            try {
              const parsed = typeof s === 'string' ? JSON.parse(s) : s;
              if (Array.isArray(parsed)) return parsed.join(', ');
            } catch (e) {
              // fallback to comma-split if not JSON
              return typeof s === 'string' ? s.split(',').map(x => x.trim()).filter(Boolean).join(', ') : prev.skills;
            }
            return prev.skills;
          })(),
        }));
      }).catch(err => {
        // silently ignore or show a toast
        console.debug('No maid profile found or failed to fetch', err?.response?.status);
      });
    }

    if (user.userType === 'EMPLOYER' || (user.userType && user.userType.name === 'EMPLOYER')) {
      api.get('/employers/me').then(res => {
        setProfile(res.data || {});
        reset(prev => ({
          ...prev,
          companyName: res.data?.companyName || prev.name,
          businessType: res.data?.businessType || '',
          address: res.data?.address || '',
          city: res.data?.city || '',
          country: res.data?.country || '',
          description: res.data?.description || '',
        }));
      }).catch(err => {
        console.debug('No employer profile found or failed to fetch', err?.response?.status);
      });
    }

  }, [user, reset]);

  // cleanup object URL created for avatar preview to avoid memory leaks
  useEffect(() => {
    return () => {
      if (avatarPreview) {
        try { URL.revokeObjectURL(avatarPreview); } catch (e) { }
      }
    };
  }, [avatarPreview]);

  function isTokenExpired(token) {
    try {
      const payload = JSON.parse(atob(token.split('.')[1].replace(/-/g, '+').replace(/_/g, '/')));
      if (!payload.exp) return false;
      // exp is seconds since epoch
      return Date.now() / 1000 > payload.exp;
    } catch (e) {
      return false;
    }
  }

  function handleInvalid(errors) {
    console.debug('EditProfile.validationErrors', errors);
    const firstField = Object.keys(errors || {})[0];
    const firstMsg = firstField ? (errors[firstField]?.message || 'Invalid value') : 'Validation failed';
    // show specific message and keep it on screen a bit longer
    setToast({ type: 'error', message: `Validation error: ${firstMsg}` });
    setTimeout(() => setToast(null), 4000);
    // try to focus and scroll to the problematic input
    if (firstField) {
      try {
        const el = document.getElementsByName(firstField)[0];
        if (el && typeof el.focus === 'function') {
          el.focus();
          el.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
      } catch (e) {
        console.debug('Failed to focus field', firstField, e);
      }
    }
    console.debug('First validation field:', firstField, firstMsg);
  }

  function handleSaveClick() {
    console.debug('Save clicked (handler)', { isSubmitting, uploading });
    try {
      handleSubmit(onSubmit, handleInvalid)();
    } catch (e) {
      console.error('handleSubmit threw', e);
      setToast({ type: 'error', message: e.message || 'Unexpected error during submit' });
      setTimeout(() => setToast(null), 3000);
    }
  }

  async function onSubmit(values) {
    console.debug('EditProfile.onSubmit', values);
    try {
      const token = localStorage.getItem('auth_token');
      if (!token) {
        setToast({ type: 'error', message: 'You are not authenticated. Please log in.' });
        setTimeout(() => setToast(null), 2000);
        logout();
        navigate('/login');
        return;
      }

      console.debug('[EditProfile] onSubmit - current token present (len=', token.length, ')');

      if (isTokenExpired(token)) {
        setToast({ type: 'error', message: 'Session expired. Please log in again.' });
        setTimeout(() => setToast(null), 2000);
        logout();
        navigate('/login');
        return;
      }

      const userPayload = {
        name: values.name,
        phone: values.phone,
        location: values.location,
        avatar: values.avatar || null,
        skills: values.skills ? values.skills.split(',').map(s => s.trim()).filter(Boolean) : [],
      };

      // if there's an avatar file selected, upload it first so saved profile includes the image URL
      if (avatarFile) {
        setUploading(true);
        try {
          setToast({ type: 'info', message: 'Uploading avatar image...' });
          const url = await profileService.uploadAvatar(avatarFile);
          setToast({ type: 'success', message: 'Avatar uploaded' });
          setTimeout(() => setToast(null), 800);
          // ensure the user payload contains the uploaded URL
          userPayload.avatar = url || userPayload.avatar;
          // clear the selected file and preview
          setAvatarFile(null);
          if (avatarPreview) {
            try { URL.revokeObjectURL(avatarPreview); } catch (e) {}
            setAvatarPreview(null);
          }
        } catch (uerr) {
          console.error('Failed to upload avatar', uerr);
          const status = uerr?.response?.status;
          if (status === 401) {
            setToast({ type: 'error', message: 'Session expired. Please log in again.' });
            setTimeout(() => setToast(null), 2000);
            // do not logout immediately to avoid losing form state
            setUploading(false);
            return;
          }

          setToast({ type: 'error', message: 'Failed to upload avatar. Please try again later.' });
          setTimeout(() => setToast(null), 3000);
          setUploading(false);
          return;
        } finally {
          setUploading(false);
        }
      }

      // if there's a resume selected, upload it first so the saved profile includes it
      if (resumeFile) {
        setUploading(true);
        try {
          setToast({ type: 'info', message: 'Uploading resume...' });
          await profileService.uploadResume(resumeFile);
          setToast({ type: 'success', message: 'Resume uploaded' });
          setTimeout(() => setToast(null), 800);
          // clear selected resume
          setResumeFile(null);
        } catch (uerr) {
          console.error('Failed to upload resume', uerr);
          const status = uerr?.response?.status;
          if (status === 401) {
            setToast({ type: 'error', message: 'Session expired. Please log in again.' });
            setTimeout(() => setToast(null), 2000);
            // do not force logout to avoid losing the form state
            setUploading(false);
            return;
          }

          setToast({ type: 'error', message: 'Failed to upload resume. Please try again later.' });
          setTimeout(() => setToast(null), 3000);
          setUploading(false);
          return;
        } finally {
          setUploading(false);
        }
      }

      // first update /users/me
      const userRes = await profileService.updateUser(userPayload);
      console.debug('updateUser response', userRes);

      // then update role-specific profile depending on returned userType (ensure we use server truth)
      const returnedRole = userRes?.userType || (userRes?.role ? userRes.role.toUpperCase() : null);

      if (returnedRole === 'MAID' || (returnedRole && returnedRole.name === 'MAID') || (user?.userType === 'MAID')) {
        const maidPayload = {
          dateOfBirth: values.dateOfBirth || null,
          experience: values.experience ? Number(values.experience) : null,
          specializations: values.skills ? values.skills.split(',').map(s => s.trim()).filter(Boolean) : null,
          languages: values.languages ? values.languages.split(',').map(s => s.trim()).filter(Boolean) : null,
          certifications: values.certifications ? values.certifications.split(',').map(s => s.trim()).filter(Boolean) : null,
          profileImage: values.avatar || null,
          bio: values.bio || null,
          hourlyRate: values.hourlyRate ? Number(values.hourlyRate) : null,
          availability: values.availability || null,
        };
        try {
          // debug token presence immediately before sending maid update
          const tokenPreview = (() => { try { const t = localStorage.getItem('auth_token'); return t ? (t.length>8? t.substring(0,6)+'...'+t.substring(t.length-4):t) : null } catch(e) { return null } })();
          console.debug('[EditProfile] About to call updateMaidProfile; token preview:', tokenPreview, 'payload:', maidPayload);

          const maidRes = await profileService.updateMaidProfile(maidPayload);
          console.debug('updateMaidProfile response', maidRes);
        } catch (e) {
          console.error('Failed to update maid profile', e);
          setToast({ type: 'error', message: 'Failed to save maid profile details' });
          setTimeout(() => setToast(null), 3000);
        }
      }

      if (returnedRole === 'EMPLOYER' || (returnedRole && returnedRole.name === 'EMPLOYER') || (user?.userType === 'EMPLOYER')) {
        const empPayload = {
          companyName: values.companyName || values.name,
          businessType: values.businessType || null,
          address: values.address || values.location || null,
          city: values.city || null,
          country: values.country || null,
          profileImage: values.avatar || null,
          description: values.description || null,
        };
        try {
          const empRes = await profileService.updateEmployerProfile(empPayload);
          console.debug('updateEmployerProfile response', empRes);
        } catch (e) {
          console.error('Failed to update employer profile', e);
          setToast({ type: 'error', message: 'Failed to save employer profile details' });
          setTimeout(() => setToast(null), 3000);
        }
      }

      // refresh auth context by re-fetching the current profile so resume and computed fields are updated
      const fresh = await profileService.getProfile();
      await login(token, fresh);
      setProfile(fresh);

      setToast({ type: 'success', message: 'Profile updated successfully' });
      setTimeout(() => {
        setToast(null);
        navigate('/profile');
      }, 1000);
    } catch (err) {
      console.error('Failed to update profile', err);
      const status = err?.response?.status;
      if (status === 401) {
            console.debug('Received 401 while uploading resume, session may be expired');
            setToast({ type: 'error', message: 'Session expired. Please log in again.' });
            setTimeout(() => setToast(null), 4000);
            // do not force logout/redirect here; let user choose to re-login so they don't lose form state
      }

      if (status >= 500) {
        setToast({ type: 'error', message: 'Server error while saving profile. Please try again later.' });
        setTimeout(() => setToast(null), 4000);
        return;
      }

      setToast({ type: 'error', message: err?.response?.data?.message || 'Failed to update profile' });
      setTimeout(() => setToast(null), 3000);
    }
  }

  return (
    <section className="container mx-auto p-4">
      <div className="max-w-lg bg-white rounded p-6 shadow relative">
        <h2 className="text-lg font-semibold mb-4">Edit Profile</h2>
        {(user?.rating || user?.reviewsCount) && (
          <div className="text-sm text-gray-600 mb-2">Rating: {user?.rating || '—'} ({user?.reviewsCount || 0} reviews)</div>
        )}

        <form onSubmit={handleSubmit(onSubmit)} onSubmitCapture={(e) => console.debug('form submit capture', e)} className="space-y-4">
          <TextInput label="Full name" name="name" register={register} errors={errors} />
          <TextInput label="Phone" name="phone" register={register} errors={errors} />
          <TextInput label="Location" name="location" register={register} errors={errors} />
          <TextInput label="Avatar URL" name="avatar" register={register} errors={errors} />

          <div>
            <label className="block text-sm font-medium text-gray-700">Avatar Image</label>
            {user?.avatar && (
              <div className="text-sm text-blue-600 underline mb-2"><a href={resolveAssetUrl(user.avatar)} target="_blank" rel="noreferrer">View current avatar</a></div>
            )}
            {avatarPreview && (
              <div className="mb-2"><img src={avatarPreview} alt="Selected avatar preview" style={{ width: 80, height: 80, objectFit: 'cover', borderRadius: 8 }} /></div>
            )}
            <input type="file" accept="image/*" onChange={e => {
              const f = e?.target?.files && e.target.files[0] ? e.target.files[0] : null;
              setAvatarFile(f);
              if (f) {
                try {
                  setAvatarPreview(URL.createObjectURL(f));
                } catch (err) { setAvatarPreview(null); }
              } else {
                setAvatarPreview(null);
              }
            }} />
            {avatarFile && (
              <div className="text-sm text-gray-700 mt-1">Selected file: {avatarFile.name}</div>
            )}
          </div>

          {/* role specific fields */}
          {(user?.userType === 'MAID' || (user?.userType && user.userType.name === 'MAID')) && (
            <>
              <TextInput label="Date of birth (ISO)" name="dateOfBirth" register={register} errors={errors} />
              <TextInput label="Experience (years)" name="experience" register={register} errors={errors} />
              <TextInput label="Languages (comma separated)" name="languages" register={register} errors={errors} />
              <TextInput label="Certifications (comma separated)" name="certifications" register={register} errors={errors} />
              <TextInput label="Bio" name="bio" register={register} errors={errors} />
              <TextInput label="Hourly rate" name="hourlyRate" register={register} errors={errors} />
              <div>
                <label className="block text-sm font-medium text-gray-700">Availability</label>
                <select {...register('availability')} className="mt-1 block w-full rounded border-gray-300 p-2">
                  <option value="">Select availability</option>
                  <option value="full-time">Full-time</option>
                  <option value="part-time">Part-time</option>
                  <option value="flexible">Flexible</option>
                </select>
                {errors.availability && <div className="text-sm text-red-600 mt-1">{errors.availability.message}</div>}
              </div>
            </>
          )}

          {(user?.userType === 'EMPLOYER' || (user?.userType && user.userType.name === 'EMPLOYER')) && (
            <>
              <TextInput label="Company name" name="companyName" register={register} errors={errors} />
              <TextInput label="Business type" name="businessType" register={register} errors={errors} />
              <TextInput label="Address" name="address" register={register} errors={errors} />
              <TextInput label="City" name="city" register={register} errors={errors} />
              <TextInput label="Country" name="country" register={register} errors={errors} />
              <TextInput label="Description" name="description" register={register} errors={errors} />
            </>
          )}

          <TextInput label="Skills (comma separated)" name="skills" register={register} errors={errors} />

          <div>
            <label className="block text-sm font-medium text-gray-700">Resume / CV</label>
            {user?.resume && (
              <div className="text-sm text-blue-600 underline mb-2"><a href={resolveAssetUrl(user.resume)} target="_blank" rel="noreferrer">View current resume</a></div>
            )}
            <input type="file" accept="application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document" onChange={e => setResumeFile(e.target.files && e.target.files[0] ? e.target.files[0] : null)} />
            {resumeFile && (
              <div className="text-sm text-gray-700 mt-1">Selected file: {resumeFile.name}</div>
            )}
          </div>

          <div className="flex gap-2">
            <Button type="submit" onClick={handleSaveClick} disabled={isSubmitting || uploading}>{uploading ? 'Saving...' : 'Save'}</Button>
            <Button type="button" className="bg-gray-200 text-gray-700" onClick={() => navigate(-1)}>Cancel</Button>
          </div>
        </form>

        {/* Toast */}
        {toast && (
          <div className={`fixed top-6 right-6 z-50 px-4 py-2 rounded shadow text-white ${toast.type === 'success' ? 'bg-green-600' : 'bg-red-600'}`}>
            {toast.message}
          </div>
        )}
      </div>
    </section>
  );
}