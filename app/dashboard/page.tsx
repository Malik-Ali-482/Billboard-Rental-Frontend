'use client';

import { getUser } from '@/lib/auth';
import { redirect } from 'next/navigation';

export default function DashboardRedirect() {
  const user = getUser();
  if (!user) redirect('/login');

  if (user.role === 'admin') redirect('/admin/dashboard');
  if (user.role === 'owner') redirect('/owner/dashboard');
  redirect('/advertiser/dashboard');
}
