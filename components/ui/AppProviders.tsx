'use client';

import { useState, useEffect } from 'react';

interface AppProvidersProps {
  children: React.ReactNode;
}

export default function AppProviders({ children }: AppProvidersProps) {
  const [isInitializing, setIsInitializing] = useState(true);

  useEffect(() => {
    // Simulate initialization
    const timer = setTimeout(() => {
      setIsInitializing(false);
    }, 2000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      {/* Initialization Overlay */}
      {isInitializing && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-xl z-50 flex items-center justify-center">
          <div className="relative">
            {/* Linear Progress Bar */}
            <div className="w-64 h-1 bg-blue-500 rounded-full overflow-hidden">
              <div className="h-full bg-blue-600 rounded-full animate-pulse relative">
                <div className="absolute inset-0 bg-gradient-to-r from-blue-400 to-blue-600 rounded-full animate-pulse"></div>
                {/* Glowing trail effect */}
                <div className="absolute -inset-1 bg-blue-400/30 rounded-full blur-md animate-pulse"></div>
              </div>
              {/* Progress animation */}
              <div 
                className="absolute top-0 left-0 h-full bg-gradient-to-r from-blue-500 to-blue-600 rounded-full transition-all duration-1000 ease-out"
                style={{ animation: 'progress 2s ease-out forwards' }}
              ></div>
            </div>
          </div>
        </div>
      )}

      {children}
    </>
  );
}
