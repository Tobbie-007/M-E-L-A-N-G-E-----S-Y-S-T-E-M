'use client';

import { useAuth } from '@/src/contexts/AuthContext';
import { useRouter } from 'next/navigation';

interface ProtectedRouteProps {
  children: React.ReactNode;
  requiredRole?: 'admin' | 'manager' | 'vendor';
}

export default function ProtectedRoute({ children, requiredRole }: ProtectedRouteProps) {
  const { activeUserRole } = useAuth();
  const router = useRouter();

  // Check if user has required role
  const hasRequiredRole = requiredRole 
    ? activeUserRole === requiredRole
    : true; // If no role required, any authenticated user can access

  const hasAccess = activeUserRole && hasRequiredRole;

  if (!hasAccess) {
    // Redirect to unauthorized page if not authenticated or doesn't have required role
    return (
      <div className="min-h-screen bg-terracotta-gradient flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold font-montserrat text-nutmeg mb-4">Access Denied</h1>
          <p className="text-nutmeg/80 font-montserrat mb-6">
            {requiredRole 
              ? `You need ${requiredRole} privileges to access this page.`
              : 'You must be logged in to access this page.'
            }
          </p>
          <button
            onClick={() => router.push('/unauthorized')}
            className="bg-nutmeg text-white px-6 py-3 rounded-lg font-montserrat hover:bg-nutmeg-800 transition-colors"
          >
            Return to Dashboard
          </button>
        </div>
      </div>
    );
  }

  return <>{children}</>;
}
