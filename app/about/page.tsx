// src/app/about/page.tsx
import { CheckCircle, Heart, Shield, Target, Award, Users } from 'lucide-react';

export default function About() {
  return (
    <div className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-4xl font-bold text-center mb-12 text-gray-900">About Us</h1>

        {/* Who We Are */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold mb-6 text-gray-900">Who We Are</h2>
          <div className="bg-white p-8 rounded-lg shadow-md">
            <p className="text-gray-700 mb-4">
              The Iyami Babami Hope and Support Foundation is a registered nonprofit organization committed to humanitarian service, empowerment, and community transformation. We believe in compassion, dignity, and equal opportunity for all.
            </p>
            <p className="text-gray-700">
              Our foundation was established to address the rising needs of vulnerable communities—ensuring that widows, children, youths, and struggling families receive the support they need to survive, grow, and thrive.
            </p>
          </div>
        </section>

        {/* Mission & Vision */}
        <section className="mb-16">
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-green-50 p-8 rounded-lg">
              <h2 className="text-2xl font-bold mb-4 text-gray-900 flex items-center">
                <Target className="h-7 w-7 text-green-600 mr-3" />
                Our Mission
              </h2>
              <p className="text-gray-700">
                To provide hope, empowerment, and sustainable support to vulnerable individuals and communities through education, health services, skill acquisition, and humanitarian assistance.
              </p>
            </div>
            <div className="bg-green-50 p-8 rounded-lg">
              <h2 className="text-2xl font-bold mb-4 text-gray-900 flex items-center">
                <Heart className="h-7 w-7 text-green-600 mr-3" />
                Our Vision
              </h2>
              <p className="text-gray-700">
                A world where no child or woman suffers due to poverty, lack of opportunity, or social disadvantage.
              </p>
            </div>
          </div>
        </section>

        {/* Core Values */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold mb-8 text-center text-gray-900">Our Core Values</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              { icon: Heart, value: 'Compassion' },
              { icon: Shield, value: 'Integrity' },
              { icon: Users, value: 'Service to Humanity' },
              { icon: Award, value: 'Empowerment' },
              { icon: CheckCircle, value: 'Transparency' },
              { icon: Target, value: 'Community Development' }
            ].map((item, index) => (
              <div key={index} className="bg-white p-6 rounded-lg shadow-md text-center">
                <item.icon className="h-12 w-12 text-green-600 mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-gray-900">{item.value}</h3>
              </div>
            ))}
          </div>
        </section>

        {/* Founder's Message */}
        <section className="mb-16">
          <div className="bg-gradient-to-r from-green-600 to-green-700 text-white p-8 md:p-12 rounded-lg shadow-xl">
            <h2 className="text-2xl font-bold mb-4">Message from the Founder & Chairperson</h2>
            <p className="text-lg font-semibold mb-4">Hajia Bilqees Atinuke, Chairperson</p>
            <p className="text-green-50 italic text-lg leading-relaxed">
              "At Iyami Babami Hope and Support Foundation, our purpose is rooted in love, compassion, and a deep desire to uplift the vulnerable. We believe that helping one person may not change the whole world, but it can change their world. Together, we can build stronger communities and brighter futures."
            </p>
          </div>
        </section>

        {/* Focus Areas */}
        <section>
          <h2 className="text-3xl font-bold mb-8 text-center text-gray-900">Our Focus Areas</h2>
          <div className="grid md:grid-cols-2 gap-4">
            {[
              'Widow Support & Empowerment',
              'Child Education & Welfare',
              'Medical and Health Assistance',
              'Emergency Food & Shelter Relief',
              'Youth Skill Development',
              'Mental Health Support',
              'Community Development Projects'
            ].map((area, index) => (
              <div key={index} className="bg-white p-4 rounded-lg shadow-md flex items-center">
                <CheckCircle className="h-6 w-6 text-green-600 mr-3 flex-shrink-0" />
                <span className="text-gray-700 font-medium">{area}</span>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}