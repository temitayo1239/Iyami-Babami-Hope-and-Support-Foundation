// src/app/donate/page.tsx
import { CheckCircle } from 'lucide-react';

export default function Donate() {
  return (
    <div className="py-16 bg-gray-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-4xl font-bold text-center mb-6 text-gray-900">Support Our Mission</h1>
        <p className="text-xl text-center mb-12 text-gray-600">
          Your contributions enable us to reach more communities, empower more people, and save more lives. No amount is too small.
        </p>

        {/* Donation Account */}
        <div className="bg-gradient-to-r from-green-600 to-green-700 text-white p-8 rounded-lg shadow-xl mb-12">
          <h2 className="text-2xl font-bold mb-6 text-center">Donation Account</h2>
          <div className="bg-white text-gray-900 p-6 rounded-lg space-y-3">
            <div className="flex justify-between border-b pb-3">
              <span className="font-semibold">Bank:</span>
              <span>FCMB</span>
            </div>
            <div className="flex justify-between border-b pb-3">
              <span className="font-semibold">Account Number:</span>
              <span className="text-xl font-bold text-green-600">2006465969</span>
            </div>
            <div className="flex justify-between">
              <span className="font-semibold">Account Name:</span>
              <span className="text-right">Iyami Babami Hope and Support Foundation</span>
            </div>
          </div>
        </div>

        {/* Ways to Support */}
        <div className="bg-white p-8 rounded-lg shadow-md mb-8">
          <h2 className="text-2xl font-bold mb-6 text-gray-900">Ways to Support</h2>
          <div className="grid md:grid-cols-2 gap-4">
            {[
              'One-time donation',
              'Monthly sponsorship',
              'Sponsor a widow',
              "Sponsor a child's education",
              'Donate food or materials',
              'Corporate partnership'
            ].map((way, index) => (
              <div key={index} className="flex items-center p-4 bg-green-50 rounded-lg">
                <CheckCircle className="h-5 w-5 text-green-600 mr-3 flex-shrink-0" />
                <span className="text-gray-700 font-medium">{way}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-green-600 text-white p-6 rounded-lg text-center">
          <p className="text-xl font-bold">Your giving restores hope to the hopeless.</p>
        </div>
      </div>
    </div>
  );
}