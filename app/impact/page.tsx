// src/app/impact/page.tsx
import { CheckCircle } from 'lucide-react';

export default function Impact() {
  return (
    <div className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-4xl font-bold text-center mb-6 text-gray-900">Impact & Success Stories</h1>
        <h2 className="text-2xl text-center mb-12 text-gray-600">Transforming Lives Through Compassion</h2>

        <div className="bg-white p-8 rounded-lg shadow-md mb-12">
          <p className="text-gray-700 text-lg mb-6">
            Over the years, the Iyami Babami Hope and Support Foundation has impacted hundreds of lives through its humanitarian programs.
          </p>
        </div>

        <h3 className="text-2xl font-bold mb-8 text-gray-900">Examples of Our Impact</h3>
        <div className="grid md:grid-cols-2 gap-6 mb-12">
          {[
            'Helped widows start small businesses through empowerment grants',
            'Supported over 200 school children with books and uniforms',
            'Conducted medical outreaches that benefited rural communities',
            'Distributed food parcels to struggling families during tough economic periods',
            'Trained youths in skills that led to jobs and entrepreneurship opportunities'
          ].map((impact, index) => (
            <div key={index} className="bg-gradient-to-r from-green-50 to-green-100 p-6 rounded-lg shadow-md">
              <div className="flex items-start">
                <CheckCircle className="h-6 w-6 text-green-600 mr-3 flex-shrink-0 mt-1" />
                <p className="text-gray-700 font-medium">{impact}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="bg-green-600 text-white p-8 rounded-lg shadow-xl text-center">
          <p className="text-2xl font-bold">Every donation we receive translates into a story of hope.</p>
        </div>
      </div>
    </div>
  );
}