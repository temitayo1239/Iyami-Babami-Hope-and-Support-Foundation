// src/app/gallery/page.tsx
import { Users, GraduationCap, HeartPulse, Briefcase, UtensilsCrossed, Heart } from 'lucide-react';
import Image from 'next/image';

export default function Gallery() {
  const categories = [
    {
      title: 'Feeding Programs',
      icon: UtensilsCrossed,
      color: 'bg-green-500',
      imgSrc: '/gallery/feeding.jpg',
    },
    {
      title: 'Medical Outreaches',
      icon: HeartPulse,
      color: 'bg-red-500',
      imgSrc: '/gallery/medical.jpg',
    },
    {
      title: 'Youth Empowerment Trainings',
      icon: Briefcase,
      color: 'bg-orange-500',
      imgSrc: '/gallery/youth_training.jpg',
    },
    {
      title: 'Back-to-School Programs',
      icon: GraduationCap,
      color: 'bg-blue-500',
      imgSrc: '/gallery/back_to_school.jpg',
    },
    {
      title: 'Community Events',
      icon: Users,
      color: 'bg-purple-500',
      imgSrc: '/gallery/community_event.jpg',
    },
    {
      title: 'Team and Volunteers in Action',
      icon: Heart,
      color: 'bg-pink-500',
      imgSrc: '/gallery/volunteers_action.jpg',
    },
  ];

  return (
    <div className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-4xl font-bold text-center mb-12 text-gray-900">Gallery</h1>

        <div className="grid md:grid-cols-3 gap-6">
          {categories.map((category, index) => (
            <div key={index} className="bg-white p-8 rounded-lg shadow-md hover:shadow-xl transition-shadow">
              <div className={`${category.color} w-16 h-16 rounded-lg flex items-center justify-center mb-4 mx-auto`}>
                <category.icon className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 text-center">{category.title}</h3>
              <div className="mt-4 rounded-lg overflow-hidden">
                <Image
                  src={category.imgSrc}
                  alt={category.title}
                  width={400}
                  height={300}
                  className="object-cover w-full h-48"
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
