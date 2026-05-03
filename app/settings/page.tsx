'use client';

import { useState, useEffect } from 'react';
import { useSettings } from '@/src/contexts/SettingsContext';
import { Loader2, Pencil, Trash2 } from 'lucide-react';
import ProtectedRoute from '@/components/ui/ProtectedRoute';

interface StaffMember {
  id: number;
  name: string;
  role: string;
}

export default function Settings() {
  const { settings, updateSettings } = useSettings();
  const [activeTab, setActiveTab] = useState<'business' | 'system' | 'staff'>('business');
  const [isSaving, setIsSaving] = useState(false);
  const [successMessage, setSuccessMessage] = useState('');
  
  // Local state for form values
  const [localSettings, setLocalSettings] = useState(settings);

  // Update local settings when global settings change
  useEffect(() => {
    setLocalSettings(settings);
  }, [settings]);

  // Staff Management State
  const [staffMembers, setStaffMembers] = useState<StaffMember[]>([
    { id: 1, name: 'Joshua', role: 'Admin' },
    { id: 2, name: 'Sarah Otieno', role: 'Admin' },
    { id: 3, name: 'David Mwangi', role: 'Manager' },
    { id: 4, name: 'Grace Wanjiru', role: 'Admin' }
  ]);

  // Permissions dropdown state
  const [selectedStaffMember, setSelectedStaffMember] = useState<number | null>(null);
  const [staffPermissions, setStaffPermissions] = useState<{ [key: number]: { viewLedger: boolean; editStock: boolean; processSales: boolean } }>({
    1: { viewLedger: true, editStock: true, processSales: true },
    2: { viewLedger: true, editStock: true, processSales: true },
    3: { viewLedger: true, editStock: true, processSales: false },
    4: { viewLedger: true, editStock: true, processSales: true }
  });

  const tabs = [
    { id: 'business', label: 'Business Profile', icon: '🏢' },
    { id: 'system', label: 'System Preferences', icon: '⚙️' },
    { id: 'staff', label: 'Staff Management', icon: '👥' }
  ];

  const handleSaveChanges = async () => {
    setIsSaving(true);
    
    // Simulate 2-second sync process
    setTimeout(() => {
      updateSettings(localSettings);
      setSuccessMessage('System preferences updated. Global thresholds synced.');
      setIsSaving(false);
      
      // Clear message after 3 seconds
      setTimeout(() => setSuccessMessage(''), 3000);
    }, 2000);
  };

  const getRoleBadgeColor = (role: string) => {
    switch (role.toLowerCase()) {
      case 'admin': return 'bg-green-100 text-green-800 border-green-200';
      case 'manager': return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const handleRoleChange = (memberId: number, newRole: string) => {
    setStaffMembers(prev => 
      prev.map(member => 
        member.id === memberId 
          ? { ...member, role: newRole }
          : member
      )
    );
  };

  const handlePermissionToggle = (memberId: number, permission: keyof { viewLedger: boolean; editStock: boolean; processSales: boolean }) => {
    setStaffPermissions(prev => ({
      ...prev,
      [memberId]: {
        ...prev[memberId],
        [permission]: !prev[memberId][permission]
      }
    }));
  };

  const togglePermissionsDropdown = (memberId: number) => {
    setSelectedStaffMember(selectedStaffMember === memberId ? null : memberId);
  };

  return (
    <ProtectedRoute requiredRole="admin">
      <div className="min-h-screen bg-terracotta-gradient p-8">
        <div className="max-w-6xl mx-auto">
          <h1 className="text-3xl font-bold font-montserrat mb-8 text-nutmeg">Settings</h1>
          
          <div className="flex gap-6">
          {/* Vertical Sidebar Tabs */}
          <div className="w-64 bg-white rounded-lg shadow-sm border border-nutmeg/20 p-4">
            <nav className="space-y-2">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as 'business' | 'system' | 'staff')}
                  className={`w-full text-left px-4 py-3 rounded-lg font-montserrat transition-colors flex items-center space-x-3 ${
                    activeTab === tab.id
                      ? 'bg-nutmeg text-white'
                      : 'text-nutmeg hover:bg-nutmeg/10'
                  }`}
                >
                  <span className="text-lg">{tab.icon}</span>
                  <span>{tab.label}</span>
                </button>
              ))}
            </nav>
          </div>

          {/* Main Content Area */}
          <div className="flex-1 bg-white rounded-lg shadow-sm border border-nutmeg/20 p-6 relative">
            {/* Business Profile Tab */}
            {activeTab === 'business' && (
              <div>
                <h2 className="text-xl font-semibold font-montserrat mb-6 text-nutmeg">Business Profile</h2>
                
                <div className="space-y-6">
                  <div>
                    <label className="block text-sm font-medium font-montserrat mb-2 text-nutmeg">Business Name</label>
                    <input
                      type="text"
                      value={localSettings.businessName}
                      onChange={(e) => setLocalSettings({...localSettings, businessName: e.target.value})}
                      className="w-full px-4 py-2 border border-nutmeg/20 rounded-lg font-sora focus:outline-none focus:ring-2 focus:ring-terracotta"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium font-montserrat mb-2 text-nutmeg">Business Phone</label>
                    <input
                      type="text"
                      value={localSettings.businessPhone}
                      onChange={(e) => setLocalSettings({...localSettings, businessPhone: e.target.value})}
                      className="w-full px-4 py-2 border border-nutmeg/20 rounded-lg font-sora focus:outline-none focus:ring-2 focus:ring-terracotta"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium font-montserrat mb-2 text-nutmeg">Business Email</label>
                    <input
                      type="email"
                      value={localSettings.businessEmail}
                      onChange={(e) => setLocalSettings({...localSettings, businessEmail: e.target.value})}
                      className="w-full px-4 py-2 border border-nutmeg/20 rounded-lg font-sora focus:outline-none focus:ring-2 focus:ring-terracotta"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium font-montserrat mb-2 text-nutmeg">KRA PIN</label>
                    <input
                      type="text"
                      value={localSettings.kraPin}
                      onChange={(e) => setLocalSettings({...localSettings, kraPin: e.target.value})}
                      placeholder="Enter KRA PIN for compliance tracking"
                      className="w-full px-4 py-2 border border-nutmeg/20 rounded-lg font-sora focus:outline-none focus:ring-2 focus:ring-terracotta"
                    />
                  </div>
                </div>
              </div>
            )}

            {/* System Preferences Tab */}
            {activeTab === 'system' && (
              <div>
                <h2 className="text-xl font-semibold font-montserrat mb-6 text-nutmeg">System Preferences</h2>
                
                <div className="space-y-6">
                  <div>
                    <label className="block text-sm font-medium font-montserrat mb-2 text-nutmeg">Inventory Rules</label>
                    <div className="bg-nutmeg/10 rounded-lg p-4 border border-nutmeg/20">
                      <div className="mb-4">
                        <label className="block text-sm font-medium font-montserrat mb-2 text-nutmeg">
                          Global Low Stock Alert Threshold
                        </label>
                        <input
                          type="number"
                          value={localSettings.lowStockThreshold}
                          onChange={(e) => setLocalSettings({...localSettings, lowStockThreshold: parseInt(e.target.value) || 0})}
                          min="1"
                          className="w-full px-4 py-2 border border-nutmeg/20 rounded-lg font-sora focus:outline-none focus:ring-2 focus:ring-terracotta"
                        />
                        <p className="text-xs font-montserrat text-nutmeg/60 mt-2">
                          Alert when stock falls below this threshold
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Staff Management Tab */}
            {activeTab === 'staff' && (
              <div>
                <h2 className="text-xl font-semibold font-montserrat mb-6 text-nutmeg">Staff Management</h2>
                
                <div className="space-y-4">
                  {staffMembers.map((member) => (
                    <div key={member.id} className="flex items-center justify-between p-4 border border-nutmeg/10 rounded-lg">
                      <div className="flex items-center space-x-4 flex-1">
                        <div className="w-10 h-10 bg-nutmeg/20 rounded-full flex items-center justify-center">
                          <span className="font-montserrat font-bold text-nutmeg">
                            {member.name.charAt(0)}
                          </span>
                        </div>
                        <div className="flex-1">
                          <div className="font-medium font-montserrat text-nutmeg">{member.name}</div>
                          <div className="relative">
                            <button
                              onClick={() => togglePermissionsDropdown(member.id)}
                              className="text-sm font-montserrat text-nutmeg/60 cursor-pointer hover:text-nutmeg"
                            >
                              Permissions
                            </button>
                            {selectedStaffMember === member.id && (
                              <div className="absolute top-full left-0 mt-1 bg-white border border-nutmeg/20 rounded-lg shadow-lg p-3 z-10">
                                <div className="space-y-2">
                                  <label className="flex items-center space-x-2 cursor-pointer">
                                    <input
                                      type="checkbox"
                                      checked={staffPermissions[member.id]?.viewLedger || false}
                                      onChange={() => handlePermissionToggle(member.id, 'viewLedger')}
                                      className="text-nutmeg focus:ring-2 focus:ring-terracotta"
                                    />
                                    <span className="text-sm font-montserrat text-nutmeg">View Ledger</span>
                                  </label>
                                  <label className="flex items-center space-x-2 cursor-pointer">
                                    <input
                                      type="checkbox"
                                      checked={staffPermissions[member.id]?.editStock || false}
                                      onChange={() => handlePermissionToggle(member.id, 'editStock')}
                                      className="text-nutmeg focus:ring-2 focus:ring-terracotta"
                                    />
                                    <span className="text-sm font-montserrat text-nutmeg">Edit Stock</span>
                                  </label>
                                  <label className="flex items-center space-x-2 cursor-pointer">
                                    <input
                                      type="checkbox"
                                      checked={staffPermissions[member.id]?.processSales || false}
                                      onChange={() => handlePermissionToggle(member.id, 'processSales')}
                                      className="text-nutmeg focus:ring-2 focus:ring-terracotta"
                                    />
                                    <span className="text-sm font-montserrat text-nutmeg">Process Sales</span>
                                  </label>
                                </div>
                              </div>
                            )}
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center space-x-3">
                        <select
                          value={member.role}
                          onChange={(e) => handleRoleChange(member.id, e.target.value)}
                          className={`px-3 py-1 rounded-full border font-montserrat text-sm focus:outline-none focus:ring-2 focus:ring-terracotta ${getRoleBadgeColor(member.role)}`}
                        >
                          <option value="Admin">Admin</option>
                          <option value="Manager">Manager</option>
                          <option value="Vendor">Vendor</option>
                        </select>
                        <div className="flex items-center space-x-2">
                          <button className="p-1 hover:bg-nutmeg/10 rounded transition-colors">
                            <Pencil size={16} className="text-nutmeg" />
                          </button>
                          <button className="p-1 hover:bg-red-50 rounded transition-colors">
                            <Trash2 size={16} className="text-red-600" />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Success Message */}
            {successMessage && (
              <div className="absolute top-6 left-6 right-6 p-4 bg-green-50 border border-green-200 rounded-lg flex items-center space-x-3">
                <div className="w-2 h-2 bg-green-600 rounded-full"></div>
                <span className="font-montserrat text-green-800">{successMessage}</span>
              </div>
            )}

            {/* Save Changes Button - Fixed at Bottom */}
            <div className="flex justify-end pt-6">
              <button
                onClick={handleSaveChanges}
                disabled={isSaving}
                className={`px-6 py-3 rounded-lg font-montserrat transition-colors shadow-lg flex items-center space-x-2 ${
                  isSaving
                    ? 'bg-nutmeg/50 text-white cursor-not-allowed'
                    : 'bg-nutmeg text-white hover:bg-nutmeg-800'
                }`}
              >
                {isSaving && <Loader2 className="animate-spin" size={16} />}
                <span>{isSaving ? 'Syncing Preferences...' : 'Save Changes'}</span>
              </button>
            </div>
          </div>
          </div>
        </div>
      </div>
    </ProtectedRoute>
  );
}
