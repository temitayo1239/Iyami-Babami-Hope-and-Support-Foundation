// src/components/Footer.tsx
import Link from 'next/link';
import { mainNavigation } from './navigation';
import { Facebook, Instagram, Twitter } from 'lucide-react';
import { SiTiktok } from 'react-icons/si';
import Image from "next/image";

export default function Footer() {
  const quickLinks = mainNavigation.filter(item => 
    ['/', '/about', '/programs', '/donate'].includes(item.href)
  );

  const getInvolved = mainNavigation.filter(item => 
    ['/volunteer', '/donate', '/contact'].includes(item.href)
  );

  return (
    <footer className="bg-gray-900 text-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          <div>
            <div className="flex items-center space-x-3 mb-4">
              <Image
                src="/logo.png"
                alt="Iyami Babami Hope & Support Foundation Logo"
                width={50}
                height={50}
                className="object-contain"
              />
              <div>
                <h3 className="font-bold text-lg">Iyami Babami</h3>
                <p className="text-xs text-gray-400">Hope & Support Foundation</p>
              </div>
            </div>
            <p className="text-gray-400 text-sm">
              Dedicated to empowering lives and serving humanity
            </p>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              {quickLinks.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="hover:text-green-500 transition-colors">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Get Involved</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              {getInvolved.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="hover:text-green-500 transition-colors">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Connect With Us</h4>
            <div className="flex space-x-3 mb-4">
              <a href="https://www.facebook.com/share/177E6jFrAu/?mibextid=wwXIfr" className="bg-gray-800 p-2 rounded-full hover:bg-green-600 transition-colors">
                <Facebook className="h-5 w-5" />
              </a>
              <a href="https://www.instagram.com/iyamibabamihope/" className="bg-gray-800 p-2 rounded-full hover:bg-green-600 transition-colors">
                <Instagram className="h-5 w-5" />
              </a>
              <a href="https://www.tiktok.com/@iyamibabamifoundation" className="bg-gray-800 p-2 rounded-full hover:bg-green-600 transition-colors">
                <SiTiktok className="h-5 w-5" />
              </a>
            </div>
            <p className="text-sm text-gray-400">
              www.iyamibabamihopeandsupportfoundation.org
            </p>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8 text-center text-sm text-gray-400">
          <p>© {new Date().getFullYear()} The Iyami Babami Hope and Support Foundation. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}