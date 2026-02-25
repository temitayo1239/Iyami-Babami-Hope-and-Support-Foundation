// src/app/programs/page.tsx
import { CheckCircle, Users, GraduationCap, Briefcase, HeartPulse, UtensilsCrossed, Shield } from 'lucide-react';

export default function Programs() {
  return (
    <div className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-4xl font-bold text-center mb-12 text-gray-900">Our Programs & Projects</h1>

        <div className="space-y-8">
          {/* Program 1 */}
          <div className="bg-white p-8 rounded-lg shadow-md">
            <div className="flex items-center mb-4">
              <div className="bg-purple-500 w-12 h-12 rounded-lg flex items-center justify-center mr-4">
                <Users className="h-6 w-6 text-white" />
              </div>
              <h2 className="text-2xl font-bold text-gray-900">Widow & Single Mother Support Initiative</h2>
            </div>
            <p className="text-gray-700">
              Providing emotional support, food assistance, small business grants, and skill training to help widows and single mothers become financially independent.
            </p>
          </div>

          {/* Program 2 */}
          <div className="bg-white p-8 rounded-lg shadow-md">
            <div className="flex items-center mb-4">
              <div className="bg-blue-500 w-12 h-12 rounded-lg flex items-center justify-center mr-4">
                <GraduationCap className="h-6 w-6 text-white" />
              </div>
              <h2 className="text-2xl font-bold text-gray-900">Child Education Support Program</h2>
            </div>
            <p className="text-gray-700 mb-4">We provide:</p>
            <ul className="space-y-2 text-gray-700">
              <li className="flex items-start">
                <CheckCircle className="h-5 w-5 text-green-600 mr-2 flex-shrink-0 mt-0.5" />
                <span>School fees assistance</span>
              </li>
              <li className="flex items-start">
                <CheckCircle className="h-5 w-5 text-green-600 mr-2 flex-shrink-0 mt-0.5" />
                <span>Learning materials</span>
              </li>
              <li className="flex items-start">
                <CheckCircle className="h-5 w-5 text-green-600 mr-2 flex-shrink-0 mt-0.5" />
                <span>Uniforms and books</span>
              </li>
              <li className="flex items-start">
                <CheckCircle className="h-5 w-5 text-green-600 mr-2 flex-shrink-0 mt-0.5" />
                <span>Scholarships for outstanding students</span>
              </li>
            </ul>
            <p className="text-gray-700 mt-4 italic">We believe no child should be denied education because of poverty.</p>
          </div>

          {/* Program 3 */}
          <div className="bg-white p-8 rounded-lg shadow-md">
            <div className="flex items-center mb-4">
              <div className="bg-orange-500 w-12 h-12 rounded-lg flex items-center justify-center mr-4">
                <Briefcase className="h-6 w-6 text-white" />
              </div>
              <h2 className="text-2xl font-bold text-gray-900">Youth Empowerment & Skill Acquisition</h2>
            </div>
            <p className="text-gray-700 mb-4">Training young people in:</p>
            <div className="grid md:grid-cols-2 gap-3">
              {['Fashion design', 'Catering', 'ICT', 'Hair & beauty', 'Crafts & production skills'].map((skill, index) => (
                <div key={index} className="flex items-center">
                  <CheckCircle className="h-5 w-5 text-green-600 mr-2" />
                  <span className="text-gray-700">{skill}</span>
                </div>
              ))}
            </div>
            <p className="text-gray-700 mt-4 italic">This helps them become self-reliant and productive.</p>
          </div>

          {/* Program 4 */}
          <div className="bg-white p-8 rounded-lg shadow-md">
            <div className="flex items-center mb-4">
              <div className="bg-red-500 w-12 h-12 rounded-lg flex items-center justify-center mr-4">
                <HeartPulse className="h-6 w-6 text-white" />
              </div>
              <h2 className="text-2xl font-bold text-gray-900">Free Medical Outreach</h2>
            </div>
            <p className="text-gray-700 mb-4">We organize community health programs featuring:</p>
            <ul className="space-y-2 text-gray-700">
              {['Free medical checkups', 'Drugs & basic treatments', 'Maternal health care', 'Health education seminars'].map((item, index) => (
                <li key={index} className="flex items-start">
                  <CheckCircle className="h-5 w-5 text-green-600 mr-2 flex-shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Program 5 */}
          <div className="bg-white p-8 rounded-lg shadow-md">
            <div className="flex items-center mb-4">
              <div className="bg-green-500 w-12 h-12 rounded-lg flex items-center justify-center mr-4">
                <UtensilsCrossed className="h-6 w-6 text-white" />
              </div>
              <h2 className="text-2xl font-bold text-gray-900">Community Feeding Program</h2>
            </div>
            <p className="text-gray-700 mb-4">Food items and relief materials are distributed to:</p>
            <div className="grid md:grid-cols-2 gap-3">
              {['Orphaned children', 'Disabled individuals', 'Elderly citizens', 'Low-income families'].map((group, index) => (
                <div key={index} className="flex items-center">
                  <CheckCircle className="h-5 w-5 text-green-600 mr-2" />
                  <span className="text-gray-700">{group}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Program 6 */}
          <div className="bg-white p-8 rounded-lg shadow-md">
            <div className="flex items-center mb-4">
              <div className="bg-yellow-500 w-12 h-12 rounded-lg flex items-center justify-center mr-4">
                <Shield className="h-6 w-6 text-white" />
              </div>
              <h2 className="text-2xl font-bold text-gray-900">Emergency Relief Support</h2>
            </div>
            <p className="text-gray-700 mb-4">For families affected by hardship, crisis, or disasters. We provide:</p>
            <ul className="space-y-2 text-gray-700">
              {['Food packs', 'Clothing', 'Hygiene kits', 'Temporary shelter support'].map((item, index) => (
                <li key={index} className="flex items-start">
                  <CheckCircle className="h-5 w-5 text-green-600 mr-2 flex-shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}