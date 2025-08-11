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
      href: '/',
    },
    {
      title: 'Analytics',
      href: '/analytics',
    },
    {
      title: 'Settings',
      href: '/settings',
    },
    {
      title: 'Support',
      href: '/support',
      external: true, // Example of an external link
    },
  ],
  sidebarNav: [
    {
      title: 'Overview',
      href: '/settings/overview',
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
  ],
};
