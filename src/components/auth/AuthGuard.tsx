"use client";

import { useEffect } from 'react';
import { useRouter, usePathname } from 'next/navigation';

export default function AuthGuard({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    const isAuthenticated = localStorage.getItem('isAuthenticated');
    
    // Se não está autenticado e não está na página de login, redireciona
    if (!isAuthenticated && pathname !== '/login') {
      router.push('/login');
    }
    
    // Se está autenticado e está na página de login, redireciona para home
    if (isAuthenticated && pathname === '/login') {
      router.push('/');
    }
  }, [pathname, router]);

  return <>{children}</>;
}
