'use client';

import { usePathname } from 'next/navigation';
import { Settings, LogOut, Home, ShoppingCart, BarChart3, FileText, Users, User } from 'lucide-react';
import { useAuth, getThemeColor } from '@/src/contexts/AuthContext';

interface SidebarItem {
  icon: React.ReactNode;
  label: string;
  href: string;
  isActive?: boolean;
}

const Sidebar = () => {
  const pathname = usePathname();
  const { activeUserRole, userName, logout } = useAuth();
  
  const getProfileIconColor = () => {
    return getThemeColor(activeUserRole);
  };

  const topItems: SidebarItem[] = [
    { icon: <Home size={20} />, label: 'Dashboard', href: '/dashboard' },
    { icon: <ShoppingCart size={20} />, label: 'Operations Hub', href: '/operations' },
    { icon: <BarChart3 size={20} />, label: 'Reports', href: '/reports' },
    { icon: <FileText size={20} />, label: 'Business Ledger', href: '/ledger' },
    { icon: <Users size={20} />, label: 'Customer Management', href: '/customers' },
  ];

  const bottomItems: SidebarItem[] = [
    { icon: <Settings size={20} />, label: 'Settings', href: '/settings' },
    { icon: <LogOut size={20} />, label: 'Logout', href: '/logout' },
  ];

  // Filter items based on user role
  const filteredBottomItems = bottomItems.filter(item => {
    // Hide Settings and Reports from Vendors
    if (activeUserRole === 'vendor') {
      return item.label !== 'Settings' && item.label !== 'Reports';
    }
    return true;
  });

  return (
    <div className="fixed left-0 top-0 h-full w-64 bg-nutmeg text-white flex flex-col">
      {/* Logo Section */}
      <div className="p-6 border-b border-nutmeg-700">
        <h1 className="text-2xl font-bold font-montserrat">MELANGE</h1>
        <p className="text-sm opacity-90 font-montserrat">POS System</p>
      </div>

      {/* User Profile Section */}
      {activeUserRole && (
        <div className="p-6 border-b border-nutmeg-700">
          <div className="flex items-center space-x-3">
            <User 
            size={24} 
            className={`${getProfileIconColor()} transition-colors duration-200`}
            style={{
              filter: activeUserRole ? `drop-shadow(0 0 8px ${getThemeColor(activeUserRole)})` : 'none'
            }}
          />
            <div>
              <div className="text-sm font-medium font-montserrat">{userName}</div>
              <div className="text-xs font-montserrat opacity-75 capitalize">{activeUserRole}</div>
            </div>
          </div>
        </div>
      )}

      {/* Navigation Items */}
      <div className="flex-1 flex flex-col justify-between py-6">
        {/* Top Navigation */}
        <nav className="space-y-2 px-4">
          {topItems.map((item, index) => {
            const isActive = pathname === item.href;
            return (
              <a
                key={index}
                href={item.href}
                className={`flex items-center space-x-3 px-4 py-3 rounded-lg hover:bg-nutmeg-700 transition-colors duration-200 font-montserrat ${
                  isActive ? 'text-terracotta border-l-4 border-terracotta font-bold' : 'text-white'
                }`}
                style={{
                  ...(isActive && {
                    borderLeftColor: '#E2725B',
                    borderLeftWidth: '4px',
                    borderLeftStyle: 'solid',
                    boxShadow: isActive ? '-2px 0 8px rgba(226, 114, 91, 0.3)' : 'none'
                  })
                }}
              >
                {item.icon}
                <span className="font-medium">{item.label}</span>
              </a>
            );
          })}
        </nav>

        {/* Bottom Navigation */}
        <nav className="space-y-2 px-4">
          {filteredBottomItems.map((item, index) => (
            <a
              key={index}
              href={item.href}
              className="flex items-center space-x-3 px-4 py-3 rounded-lg hover:bg-nutmeg-700 transition-colors duration-200 font-montserrat"
            >
              {item.icon}
              <span className="font-medium">{item.label}</span>
            </a>
          ))}
        </nav>
      </div>
    </div>
  );
};

export default Sidebar;
