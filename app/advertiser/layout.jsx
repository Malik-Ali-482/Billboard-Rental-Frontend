'use client';

import { getUser } from '@/lib/auth';
import { redirect } from 'next/navigation';

export default function AdvertiserLayout({ children }) {
  const user = getUser();
  if (!user || user.role !== 'advertiser') redirect('/login');
  return <>{children}</>;
}
