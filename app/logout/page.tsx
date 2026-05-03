'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/src/contexts/AuthContext';

export default function Logout() {
  const router = useRouter();
  const { logout } = useAuth();

  useEffect(() => {
    // Clear localStorage and logout
    logout();
    
    // Redirect to login after a short delay
    setTimeout(() => {
      router.push('/login');
    }, 500);
  }, [logout, router]);

  return (
    <div className="min-h-screen bg-terracotta-gradient flex items-center justify-center">
      <div className="text-center">
        <div className="w-16 h-16 bg-nutmeg/20 rounded-full flex items-center justify-center mb-8 animate-spin">
          <div className="w-8 h-8 bg-nutmeg rounded-full"></div>
        </div>
        <h2 className="text-2xl font-semibold font-montserrat text-nutmeg mb-4">Logging out...</h2>
        <p className="text-nutmeg/60 font-montserrat">Clearing session data</p>
      </div>
    </div>
  );
}
