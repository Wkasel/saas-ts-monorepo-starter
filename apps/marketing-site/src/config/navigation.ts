import type * as React from 'react';

export interface NavItem {
  title: string;
  href: string;
  disabled?: boolean;
  external?: boolean;
  label?: string;
  icon?: React.ComponentType<React.SVGProps<SVGSVGElement>>;
}

export interface NavConfig {
  mainNav: NavItem[];
  footerNav?: NavItem[];
}

export const marketingNavConfig: NavConfig = {
  mainNav: [
    {
      title: 'Home',
      href: '/',
    },
    {
      title: 'Services',
      href: '/services',
    },
    {
      title: 'About Us',
      href: '/about',
    },
    {
      title: 'Blog',
      href: '/blog',
    },
    {
      title: 'Contact',
      href: '/contact',
    },
  ],
  footerNav: [
    {
      title: 'Privacy Policy',
      href: '/privacy',
    },
    {
      title: 'Terms of Service',
      href: '/terms',
    },
    {
      title: 'Careers',
      href: '/careers',
    },
  ],
};
