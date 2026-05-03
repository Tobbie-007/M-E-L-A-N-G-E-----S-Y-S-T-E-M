'use client';

import { useState, useEffect } from 'react';
import { useAuth } from '@/src/contexts/AuthContext';
import { useRouter } from 'next/navigation';
import { Loader2, RotateCcw } from 'lucide-react';

export default function Login() {
  const { login } = useAuth();
  const router = useRouter();
  
  const [selectedRole, setSelectedRole] = useState<'admin' | 'manager' | 'vendor'>('admin');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [showProgress, setShowProgress] = useState(false);

  const handleLogin = async () => {
    if (!password.trim()) return;
    
    setIsLoading(true);
    setShowProgress(true);
    
    // Simulate 3.5-second login process
    setTimeout(() => {
      login(selectedRole, selectedRole.charAt(0).toUpperCase() + selectedRole.slice(1));
      router.push('/operations');
    }, 3500);
  };

  const handleSwitchAccount = () => {
    const { switchAccount } = useAuth();
    
    // Start switch animation
    setShowProgress(true);
    
    // After animation, reset to login form
    setTimeout(() => {
      setShowProgress(false);
      setPassword('');
      setSelectedRole('admin');
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-terracotta-gradient relative flex items-center justify-center">
      {/* Backdrop Blur Overlay */}
      <div className={`absolute inset-0 bg-black/20 backdrop-blur-xl transition-all duration-500 ${
        showProgress ? 'backdrop-blur-2xl' : ''
      }`}></div>
      
      {/* Melange Login Card */}
      <div className={`relative z-10 bg-white rounded-2xl shadow-2xl p-8 w-full max-w-md transition-all duration-500 ${
        showProgress ? 'scale-95 opacity-90' : 'scale-100 opacity-100'
      }`}>
        {/* Logo/Brand */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-extrabold font-montserrat text-nutmeg">MELANGE</h1>
          <p className="text-sm font-montserrat text-nutmeg/60 mt-2">Kariokor Auto Spares POS System</p>
        </div>
        
        {/* Login Form */}
        <div className="space-y-6">
          {/* User Account Dropdown */}
          <div>
            <label className="block text-sm font-medium font-montserrat mb-2 text-nutmeg">User Account</label>
            <select
              value={selectedRole}
              onChange={(e) => setSelectedRole(e.target.value as 'admin' | 'manager' | 'vendor')}
              className="w-full px-4 py-3 border border-nutmeg/20 rounded-lg font-montserrat focus:outline-none focus:border-nutmeg/40 bg-white"
              disabled={isLoading}
            >
              <option value="admin">Admin Account</option>
              <option value="manager">Manager Account</option>
              <option value="vendor">Vendor Account</option>
            </select>
          </div>
          
          {/* Password Field */}
          <div>
            <label className="block text-sm font-medium font-montserrat mb-2 text-nutmeg">Password</label>
            <div className="relative">
              {/* Password dots/numbers representation */}
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter password"
                className="w-full px-4 py-3 border border-nutmeg/20 rounded-lg font-sora focus:outline-none focus:border-nutmeg/40 pr-12"
                disabled={isLoading}
              />
              {/* Custom password display for visual effect */}
              <div className="absolute right-4 top-1/2 transform -translate-y-1/2 font-montserrat text-nutmeg/40 pointer-events-none">
                {password ? '••••••••' : ''}
              </div>
            </div>
          </div>
          
          {/* Login Button */}
          <button
            onClick={handleLogin}
            disabled={isLoading || !password.trim()}
            className="w-full bg-nutmeg text-white py-3 rounded-lg font-montserrat hover:bg-nutmeg-800 transition-colors flex items-center justify-center space-x-2 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isLoading ? (
              <>
                <Loader2 className="animate-spin" size={16} />
                <span>Authenticating...</span>
              </>
            ) : (
              <span>Log In</span>
            )}
          </button>
        </div>
        
        {/* Switch Account Link */}
        <div className="mt-6 text-center">
          <button
            onClick={handleSwitchAccount}
            disabled={showProgress}
            className="text-nutmeg hover:text-nutmeg-800 font-montserrat text-sm transition-colors flex items-center justify-center space-x-2 disabled:opacity-50"
          >
            <RotateCcw size={16} />
            <span>Switch Account</span>
          </button>
        </div>
        
        {/* Progress Bar Overlay */}
        {showProgress && (
          <div className="absolute top-0 left-0 right-0 h-1 bg-blue-500 rounded-full overflow-hidden">
            <div className="h-full bg-blue-600 rounded-full animate-pulse relative">
              <div className="absolute inset-0 bg-gradient-to-r from-blue-400 to-blue-600 rounded-full animate-pulse"></div>
              {/* Glowing trail effect */}
              <div className="absolute -inset-1 bg-blue-400/30 rounded-full blur-md animate-pulse"></div>
            </div>
            {/* Progress animation */}
            <div 
              className="absolute top-0 left-0 h-full bg-gradient-to-r from-blue-500 to-blue-600 rounded-full transition-all duration-1000 ease-out"
              style={{ animation: 'progress 3.5s ease-out forwards' }}
            ></div>
          </div>
        )}
      </div>
      
      <style jsx>{`
        @keyframes progress {
          0% { width: 0%; }
          100% { width: 100%; }
        }
      `}</style>
    </div>
  );
}
