'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Shield, Home } from 'lucide-react';
import { useAuth } from '@/src/contexts/AuthContext';

export default function Unauthorized() {
  const router = useRouter();
  const { activeUserRole } = useAuth();

  useEffect(() => {
    // Auto-redirect after 3 seconds
    const timer = setTimeout(() => {
      router.push('/dashboard');
    }, 3000);

    return () => clearTimeout(timer);
  }, [router]);

  return (
    <div className="min-h-screen bg-terracotta-gradient flex items-center justify-center p-8">
      {/* Heavy backdrop blur effect */}
      <div className="absolute inset-0 bg-black/30 backdrop-blur-md"></div>
      
      {/* Central white card */}
      <div className="relative z-10 bg-white rounded-2xl shadow-2xl p-8 max-w-md w-full mx-auto">
        {/* Red shield icon */}
        <div className="flex justify-center mb-6">
          <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center">
            <Shield className="text-red-600" size={32} />
          </div>
        </div>
        
        {/* Access denied message */}
        <div className="text-center">
          <h1 className="text-3xl font-bold font-montserrat text-red-600 mb-4">Access Denied</h1>
          
          <div className="mb-8">
            <p className="text-lg font-montserrat text-nutmeg mb-2">
              Restricted Module: Your current account level (<span className="font-bold capitalize">{activeUserRole}</span>) does not have permission to view this section.
            </p>
            
            <p className="text-nutmeg/60 font-montserrat">
              Please contact your system administrator if you believe this is an error.
            </p>
          </div>
          
          {/* Nutmeg button to return to dashboard */}
          <div className="flex justify-center">
            <button
              onClick={() => router.push('/dashboard')}
              className="bg-nutmeg text-white px-8 py-3 rounded-lg font-montserrat hover:bg-nutmeg-800 transition-colors shadow-lg"
              style={{ backgroundColor: '#673400' }}
            >
              Return to Dashboard
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
