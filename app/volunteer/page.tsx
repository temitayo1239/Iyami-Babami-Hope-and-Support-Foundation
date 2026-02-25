// src/app/volunteer/page.tsx
import { CheckCircle, UserPlus } from 'lucide-react';
import Link from 'next/link';

export default function Volunteer() {
  return (
    <div className="py-16 bg-gray-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-4xl font-bold text-center mb-6 text-gray-900">Become a Volunteer</h1>
        <p className="text-xl text-center mb-12 text-gray-600">
          Join our growing network of compassionate individuals dedicated to humanitarian service.
        </p>

        {/* Volunteer Roles */}
        <div className="bg-white p-8 rounded-lg shadow-md mb-8">
          <h2 className="text-2xl font-bold mb-6 text-gray-900">Volunteer Roles</h2>
          <div className="space-y-4">
            {[
              'Outreach support',
              'Logistics and distribution',
              'Fundraising',
              'Media & communications',
              'Teaching or skill training',
              'Event coordination'
            ].map((role, index) => (
              <div key={index} className="flex items-center p-4 bg-gray-50 rounded-lg hover:bg-green-50 transition-colors">
                <UserPlus className="h-5 w-5 text-green-600 mr-3 flex-shrink-0" />
                <span className="text-gray-700 font-medium">{role}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Why Volunteer */}
        <div className="bg-white p-8 rounded-lg shadow-md mb-8">
          <h2 className="text-2xl font-bold mb-6 text-gray-900">Why Volunteer With Us?</h2>
          <div className="grid md:grid-cols-2 gap-4">
            {[
              'Make real community impact',
              'Develop humanitarian skills',
              'Meet like-minded changemakers',
              'Contribute to a meaningful cause'
            ].map((reason, index) => (
              <div key={index} className="flex items-start p-4 bg-green-50 rounded-lg">
                <CheckCircle className="h-5 w-5 text-green-600 mr-3 flex-shrink-0 mt-0.5" />
                <span className="text-gray-700">{reason}</span>
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="bg-gradient-to-r from-green-600 to-green-700 text-white p-8 rounded-lg text-center">
          <h3 className="text-2xl font-bold mb-4">Ready to Make a Difference?</h3>
          <p className="mb-6">Sign up through our contact form or reach out to us directly.</p>
          <Link
            href="/contact"
            className="bg-white text-green-600 px-8 py-3 rounded-lg font-semibold hover:bg-green-50 transition-colors inline-flex items-center"
          >
            Contact Us <span className="ml-2">→</span>
          </Link>
        </div>
      </div>
    </div>
  );
}