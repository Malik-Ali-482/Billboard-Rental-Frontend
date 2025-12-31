'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { getUser, isLoggedIn } from '@/lib/auth';

export default function AdminLayout({ children }) {
  const router = useRouter();
  const [isAuthorized, setIsAuthorized] = useState(false);

  useEffect(() => {
    const user = getUser();
    if (isLoggedIn() && user?.role === 'admin') {
      setIsAuthorized(true);
    } else {
      router.push('/login');
    }
  }, [router]);

  if (!isAuthorized) {
    // You can replace this with a more sophisticated loading spinner
    return <p>Loading...</p>;
  }

  return <>{children}</>;
}
