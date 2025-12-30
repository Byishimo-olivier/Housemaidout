import React from 'react';
import { Link } from 'react-router-dom';
import Button from '../components/ui/Button';
import FeatureCard from '../components/ui/FeatureCard';

export default function Home() {
  return (
    <div className="min-h-screen">
      {/* Big blue hero */}
      <header className="bg-blue-600 text-white py-12">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between mb-6">
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            <div>
              <h1 className="text-3xl md:text-4xl font-extrabold mb-4">Connect with Qualified Domestic Workers in Rwanda</h1>
              <p className="text-white/90 mb-6">The trusted platform for hiring housemaids with verified credentials, background checks, and transparent reviews. Safe, efficient, and professional.</p>

              <div className="flex gap-3">
                <Link to="/jobs"><Button className="bg-blue text-blue-600">Hire a housemaid</Button></Link>
                <Link to="/jobs" className="ml-2"><Button variant="secondary">Find work</Button></Link>
              </div>
            </div>
          </div>
        </div>
      </header>

          <div className="hidden md:block">
            <div className="bg-white rounded p-6 shadow">
              <h4 className="font-semibold mb-3">Why Choose HouseMaid Connect?</h4>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
                <FeatureCard
                  title="Verified Profiles"
                  description="All housemaids undergo background checks and identity verification for your peace of mind."
                  icon={<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5"><path d="M12 1.5l6 2.5v5.2c0 4-2.9 7.6-6 8.8-3.1-1.2-6-4.8-6-8.8V4L12 1.5zM10 11.5l-1.4-1.4L7.2 11.5 10 14.4 17 7.5l-1.4-1.4L10 11.5z"/></svg>}
                  iconBg="bg-blue-50"
                  iconColor="text-blue-600"
                  className="h-full"
                />

                <FeatureCard
                  title="Ratings & Reviews"
                  description="Read genuine reviews from other employers to make informed hiring decisions."
                  icon={<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5"><path d="M12 17.3l6.18 3.25-1.18-6.88L21 9.5l-6.91-1L12 2.5 9.91 8.5 3 9.5l4 3.17L5.82 20.6 12 17.3z"/></svg>}
                  iconBg="bg-green-50"
                  iconColor="text-green-600"
                  className="h-full"
                />

                <FeatureCard
                  title="Digital Contracts"
                  description="Create and sign legally binding contracts digitally to ensure clear terms and professional relationships."
                  icon={<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5"><path d="M7 2h7l5 5v13a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V3a1 1 0 0 1 1-1h2zM13 3.5V8h4.5L13 3.5zM8 12h8v2H8v-2zm0 4h8v2H8v-2z"/></svg>}
                  iconBg="bg-purple-50"
                  iconColor="text-purple-600"
                  className="h-full"
                />
              </div>
            </div>
          </div>

      {/* How it works */}
      <section className="container mx-auto px-4 py-12">
        <h2 className="text-xl font-semibold text-center mb-6">How It Works</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="bg-gray-100 p-6 rounded">
            <h3 className="font-semibold mb-4">For Employers</h3>
            <ol className="space-y-4">
              <li className="flex items-start gap-4">
                <div className="w-8 h-8 rounded-full bg-blue-600 text-white flex items-center justify-center">1</div>
                <div>
                  <div className="font-medium">Post Your Job</div>
                  <div className="text-sm text-gray-600">Create a detailed job posting with requirements and salary.</div>
                </div>
              </li>
              <li className="flex items-start gap-4">
                <div className="w-8 h-8 rounded-full bg-blue-600 text-white flex items-center justify-center">2</div>
                <div>
                  <div className="font-medium">Review Applications</div>
                  <div className="text-sm text-gray-600">Browse verified profiles and review applications.</div>
                </div>
              </li>
              <li className="flex items-start gap-4">
                <div className="w-8 h-8 rounded-full bg-blue-600 text-white flex items-center justify-center">3</div>
                <div>
                  <div className="font-medium">Interview & Hire</div>
                  <div className="text-sm text-gray-600">Interview candidates and hire the best fit for your household.</div>
                </div>
              </li>
            </ol>
          </div>

          <div className="bg-gray-100 p-6 rounded">
            <h3 className="font-semibold mb-4">For Housemaids</h3>
            <ol className="space-y-4">
              <li className="flex items-start gap-4">
                <div className="w-8 h-8 rounded-full bg-green-600 text-white flex items-center justify-center">1</div>
                <div>
                  <div className="font-medium">Create Your Profile</div>
                  <div className="text-sm text-gray-600">Build a professional profile with your experience and skills.</div>
                </div>
              </li>
              <li className="flex items-start gap-4">
                <div className="w-8 h-8 rounded-full bg-green-600 text-white flex items-center justify-center">2</div>
                <div>
                  <div className="font-medium">Browse & Apply</div>
                  <div className="text-sm text-gray-600">Search for jobs that match your skills and location.</div>
                </div>
              </li>
              <li className="flex items-start gap-4">
                <div className="w-8 h-8 rounded-full bg-green-600 text-white flex items-center justify-center">3</div>
                <div>
                  <div className="font-medium">Get Hired</div>
                  <div className="text-sm text-gray-600">Receive offers and start working with verified employers.</div>
                </div>
              </li>
            </ol>
          </div>
        </div>
      </section>

      {/* Big stats row */}
      <section className="bg-blue-600 text-white py-8">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
            <div>
              <div className="text-3xl font-bold">2,500+</div>
              <div className="text-sm">Verified Housemaids</div>
            </div>
            <div>
              <div className="text-3xl font-bold">2,500+</div>
              <div className="text-sm">Verified Housemaids</div>
            </div>
            <div>
              <div className="text-3xl font-bold">2,500+</div>
              <div className="text-sm">Verified Housemaids</div>
            </div>
            <div>
              <div className="text-3xl font-bold">2,500+</div>
              <div className="text-sm">Verified Housemaids</div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer-like links */}
      <footer className="bg-black text-white py-8">
        <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-6">
          <div>
            <div className="font-semibold">HouseMaid Connect</div>
            <div className="text-sm text-gray-400">Connecting households with qualified domestic workers in Rwanda.</div>
          </div>
          <div>
            <div className="font-semibold">For Employers</div>
            <ul className="mt-2 text-sm text-gray-400">
              <li><Link to="/jobs">Post a Job</Link></li>
              <li><Link to="/jobs">browse profile</Link></li>
              <li><Link to="/jobs">Pricing</Link></li>
            </ul>
          </div>
          <div>
            <div className="font-semibold">For Housemaids</div>
            <ul className="mt-2 text-sm text-gray-400">
              <li><Link to="/register">create profile</Link></li>
              <li><Link to="/jobs">find jobs</Link></li>
              <li><Link to="/">Resources</Link></li>
            </ul>
          </div>
          <div>
            <div className="font-semibold">Company</div>
            <ul className="mt-2 text-sm text-gray-400">
              <li><Link to="/about">about us</Link></li>
              <li><Link to="/contact">contact</Link></li>
              <li><Link to="/privacy">policy & privacy</Link></li>
            </ul>
          </div>
        </div>
        <div className="container mx-auto px-4 mt-6 text-center text-sm text-gray-400">© 2025 HouseMaid Connect Rwanda. All rights reserved.</div>
      </footer>
    </div>
  );
}
