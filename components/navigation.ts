// src/components/navigation.ts
import {
  Home,
  Info,
  FolderOpen,
  Users,
  Image as LucideImage,
  DollarSign,
  UserPlus,
  Mail,
} from 'lucide-react';

export const mainNavigation = [
  { href: '/',          label: 'Home',       icon: Home       },
  { href: '/about',     label: 'About Us',   icon: Info       },
  { href: '/programs',  label: 'Programs',   icon: FolderOpen },
  { href: '/impact',    label: 'Impact',     icon: Users      },
  { href: '/gallery',   label: 'Gallery',    icon: LucideImage},
  { href: '/donate',    label: 'Donate',     icon: DollarSign },
  { href: '/volunteer', label: 'Volunteer',  icon: UserPlus   },
  { href: '/contact',   label: 'Contact',    icon: Mail       },
] as const;