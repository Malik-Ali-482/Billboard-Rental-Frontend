'use client';

import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import { getUser } from '@/lib/auth';

export default function OwnerLayout({ children }) {
  const router = useRouter();

  useEffect(() => {
    const user = getUser();
    if (!user || user.role !== 'owner') {
      router.push('/login');
    }
  }, [router]);

  return <>{children}</>;
}
