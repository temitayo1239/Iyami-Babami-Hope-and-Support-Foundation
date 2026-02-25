// src/app/page.tsx
import Link from 'next/link';
import { 
  ArrowRight, CheckCircle, GraduationCap, HeartPulse, 
  Briefcase, Users, UtensilsCrossed, Target, Heart 
} from 'lucide-react';

export default function Home() {
  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-green-600 to-green-700 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            Welcome to The Iyami Babami Hope and Support Foundation
          </h1>
          <p className="text-xl md:text-2xl mb-8 text-green-50">
            Bringing hope, support, and empowerment to vulnerable families and communities
          </p>
          <p className="text-lg max-w-4xl mx-auto mb-10 text-green-50">
            A humanitarian nonprofit dedicated to improving the lives of children, widows, youths, and underserved communities through empowerment, education, health support, and community development.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/donate"
              className="bg-white text-green-600 px-8 py-3 rounded-lg font-semibold hover:bg-green-50 transition-colors"
            >
              Donate Today
            </Link>
            <Link
              href="/volunteer"
              className="border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-green-600 transition-colors"
            >
              Become a Volunteer
            </Link>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-white p-8 rounded-lg shadow-md">
              <div className="flex items-center mb-4">
                <Target className="h-8 w-8 text-green-600 mr-3" />
                <h2 className="text-2xl font-bold text-gray-900">Our Mission</h2>
              </div>
              <p className="text-gray-700">
                To provide sustainable support, uplift lives, and create opportunities for vulnerable groups in society.
              </p>
            </div>
            <div className="bg-white p-8 rounded-lg shadow-md">
              <div className="flex items-center mb-4">
                <Heart className="h-8 w-8 text-green-600 mr-3" />
                <h2 className="text-2xl font-bold text-gray-900">Our Vision</h2>
              </div>
              <p className="text-gray-700">
                A world where every child, woman, and family has access to hope, care, education, and opportunities for a better life.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Programs */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center mb-12 text-gray-900">Featured Programs</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { icon: Users, title: 'Support for Widows & Single Mothers', color: 'bg-purple-500' },
              { icon: GraduationCap, title: 'Education Support for Children', color: 'bg-blue-500' },
              { icon: HeartPulse, title: 'Health & Welfare Outreach', color: 'bg-red-500' },
              { icon: Briefcase, title: 'Youth Empowerment & Skill Acquisition', color: 'bg-orange-500' },
              { icon: UtensilsCrossed, title: 'Community Feeding & Relief Support', color: 'bg-green-500' },
            ].map((program, index) => (
              <div key={index} className="bg-white p-6 rounded-lg shadow-md hover:shadow-xl transition-shadow">
                <div className={`${program.color} w-12 h-12 rounded-lg flex items-center justify-center mb-4`}>
                  <program.icon className="h-6 w-6 text-white" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">{program.title}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Latest Updates */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center mb-12 text-gray-900">Latest Updates</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              'Back-to-school support program for underprivileged children',
              'Free medical outreach for rural communities',
              'Food distribution project in underserved areas'
            ].map((update, index) => (
              <div key={index} className="bg-white p-6 rounded-lg shadow-md">
                <div className="flex items-start">
                  <CheckCircle className="h-6 w-6 text-green-600 mr-3 flex-shrink-0 mt-1" />
                  <p className="text-gray-700">{update}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-16 bg-green-600 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-6">Join Us in Making a Difference</h2>
          <p className="text-xl mb-8">Together, we can create lasting impact in our communities</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/donate"
              className="bg-white text-green-600 px-8 py-3 rounded-lg font-semibold hover:bg-green-50 transition-colors inline-flex items-center justify-center"
            >
              Donate Now <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
            <Link
              href="/contact"
              className="border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-green-600 transition-colors"
            >
              Partner With Us
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}