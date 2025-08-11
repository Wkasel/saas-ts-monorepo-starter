import type * as React from 'react';

export interface NavItem {
  title: string;
  href: string;
  disabled?: boolean;
  external?: boolean;
  label?: string;
  icon?: React.ComponentType<React.SVGProps<SVGSVGElement>>; // Example if using icons
}

export interface NavConfig {
  mainNav: NavItem[];
  sidebarNav?: NavItem[]; // Optional, if you have a sidebar
  // You can add other navigation groups here, e.g., footerNav
}

export const platformNavConfig: NavConfig = {
  mainNav: [
    {
      title: 'Dashboard',
      href: '/dashboard',
    },
    {
      title: 'Projects',
      href: '/projects',
    },
    {
      title: 'Team',
      href: '/team',
    },
    {
      title: 'Settings',
      href: '/settings',
    },
    {
      title: 'Support',
      href: '/support',
    },
  ],
  sidebarNav: [
    {
      title: 'General',
      href: '/settings',
    },
    {
      title: 'Profile',
      href: '/settings/profile',
    },
    {
      title: 'Billing',
      href: '/settings/billing',
    },
    {
      title: 'Team',
      href: '/settings/team',
    },
    {
      title: 'API Keys',
      href: '/settings/api-keys',
    },
  ],
};
