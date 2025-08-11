'use client';

import dynamic from 'next/dynamic';
import React from 'react';

const ThemeSwitcher = dynamic(() => import('./ThemeSwitcher'), {
  ssr: false,
  loading: () => <div className="w-6 h-6" />,
});

export default function DynamicThemeSwitcher() {
  return <ThemeSwitcher />;
}
