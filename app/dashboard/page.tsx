'use client';

import { useState, useMemo, useEffect, Suspense } from 'react';
import { useInventory } from '@/src/contexts/InventoryContext';
import { MOCK_PURCHASES } from '@/src/data/mockData';
import { useAuth } from '@/src/contexts/AuthContext';

interface Transaction {
  id: string;
  source: string;
  timestamp: string;
  user: string;
  amount: number;
}

interface StockAlert {
  id: number;
  item: string;
  currentStock: number;
  threshold: number;
}

export default function Dashboard() {
  const { inventory, getLowStockItems } = useInventory();
  const { activeUserRole } = useAuth();
  const [hasMounted, setHasMounted] = useState(false);

  useEffect(() => {
    setHasMounted(true);
  }, []);
  
  // Generate realistic transactions from MOCK_PURCHASES
  const transactions = useMemo(() => {
    // Only generate random data after mounting to prevent hydration mismatch
    if (!hasMounted) {
      return MOCK_PURCHASES.map((purchase, index) => ({
        id: `TXN${String(index + 1).padStart(3, '0')}`,
        source: 'Loading...',
        timestamp: '--:--',
        user: '--',
        amount: purchase.total
      }));
    }

    const autoParts = [
      'Brake Pads', 'Oil Filter', 'Air Filter', 'Spark Plugs', 'Fuel Pump',
      'Shock Absorber', 'Clutch Kit', 'Timing Belt', 'Alternator', 'Starter Motor'
    ];

    // Use index-based seeding for consistent random generation
    return MOCK_PURCHASES.map((purchase, index) => {
      // Simple hash function for consistent "random" selection based on index
      const hashIndex = (index * 7) % autoParts.length;
      const randomPart = autoParts[hashIndex];
      const date = new Date(purchase.date);
      const serverIndex = (index % 3) + 1;
      
      return {
        id: `TXN${String(index + 1).padStart(3, '0')}`,
        source: `${randomPart} Sale`,
        timestamp: date.toLocaleTimeString('en-US', { 
          hour: '2-digit', 
          minute: '2-digit',
          hour12: true 
        }),
        user: `Server ${serverIndex}`,
        amount: purchase.total
      };
    });
  }, [hasMounted]);

  // Real-time stock alerts from shared inventory state
  const stockAlerts = useMemo(() => {
    const lowStockItems = getLowStockItems(2); // threshold of 2 units for critical
    return lowStockItems.map((item, index) => ({
      id: index + 1,
      item: item.name,
      currentStock: item.stock,
      threshold: 2
    }));
  }, [inventory, getLowStockItems]);

  // Calculate real-time metrics
  const metrics = useMemo(() => {
    const today = new Date();
    const yesterday = new Date(today);
    yesterday.setDate(yesterday.getDate() - 1);

    // Today's transactions
    const todayTransactions = transactions.filter(t => {
      const transactionDate = new Date(t.timestamp);
      return transactionDate.toDateString() === today.toDateString();
    });

    // Yesterday's transactions (simulated)
    const yesterdayRevenue = todayTransactions.reduce((sum, t) => sum + t.amount, 0) * 0.85; // 15% less than today
    const yesterdayCount = Math.max(1, todayTransactions.length - 2); // 2 fewer than today

    const dailyRevenue = todayTransactions.reduce((sum, t) => sum + t.amount, 0);
    const dailyTransactions = todayTransactions.length;
    
    // Calculate growth percentages
    const revenueGrowth = yesterdayRevenue > 0 
      ? Math.round(((dailyRevenue - yesterdayRevenue) / yesterdayRevenue) * 100)
      : 0;
    
    const transactionGrowth = yesterdayCount > 0
      ? Math.round(((dailyTransactions - yesterdayCount) / yesterdayCount) * 100)
      : 0;

    return {
      dailyRevenue,
      dailyTransactions,
      revenueGrowth,
      transactionGrowth
    };
  }, [transactions]);

  return (
    <div className="min-h-screen bg-terracotta-gradient p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold font-montserrat mb-2 text-nutmeg">Business Overview</h1>
          <p className="text-lg font-montserrat text-nutmeg/80">Real-time command center metrics</p>
        </div>

        {/* Main KPI Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          {/* Daily Revenue Card - Hide for Vendors */}
          {activeUserRole !== 'vendor' && (
            <div className="bg-white rounded-lg shadow-sm border border-nutmeg/20 p-8">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h3 className="text-lg font-semibold font-montserrat text-nutmeg">Daily Revenue</h3>
                  <div className="text-4xl font-bold font-sora text-nutmeg mt-2">Ksh. {metrics.dailyRevenue.toLocaleString()}</div>
                </div>
                <div className={`flex items-center space-x-2 ${metrics.revenueGrowth >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                  <span className="text-2xl">{metrics.revenueGrowth >= 0 ? '↑' : '↓'}</span>
                  <span className="font-sora font-semibold">{metrics.revenueGrowth >= 0 ? '+' : ''}{metrics.revenueGrowth}%</span>
                </div>
              </div>
              <p className="text-sm font-montserrat text-nutmeg/60">vs yesterday</p>
            </div>
          )}

          {/* Transactions Card - Hide for Vendors */}
          {activeUserRole !== 'vendor' && (
            <div className="bg-white rounded-lg shadow-sm border border-nutmeg/20 p-8">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h3 className="text-lg font-semibold font-montserrat text-nutmeg">Transactions</h3>
                  <div className="text-4xl font-bold font-sora text-nutmeg mt-2">{metrics.dailyTransactions}</div>
                </div>
                <div className={`flex items-center space-x-2 ${metrics.transactionGrowth >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                  <span className="text-2xl">{metrics.transactionGrowth >= 0 ? '↑' : '↓'}</span>
                  <span className="font-sora font-semibold">{metrics.transactionGrowth >= 0 ? '+' : ''}{metrics.transactionGrowth}%</span>
                </div>
              </div>
              <p className="text-sm font-montserrat text-nutmeg/60">vs yesterday</p>
            </div>
          )}

          {/* Vendor-Specific Summary */}
          {activeUserRole === 'vendor' && (
            <div className="bg-white rounded-lg shadow-sm border border-nutmeg/20 p-8">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h3 className="text-lg font-semibold font-montserrat text-nutmeg">Recent Transactions</h3>
                  <div className="text-4xl font-bold font-sora text-nutmeg mt-2">{metrics.dailyTransactions}</div>
                </div>
                <div className={`flex items-center space-x-2 ${metrics.transactionGrowth >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                  <span className="text-2xl">{metrics.transactionGrowth >= 0 ? '↑' : '↓'}</span>
                  <span className="font-sora font-semibold">{metrics.transactionGrowth >= 0 ? '+' : ''}{metrics.transactionGrowth}%</span>
                </div>
              </div>
              <p className="text-sm font-montserrat text-nutmeg/60">vs yesterday</p>
            </div>
          )}
        </div>

        {/* Bottom Section */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Recent Ledger Entries */}
          <div className="lg:col-span-2 bg-white rounded-lg shadow-sm border border-nutmeg/20 p-6">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-semibold font-montserrat text-nutmeg">Recent Ledger Entries</h3>
              <a href="/ledger" className="text-nutmeg hover:text-nutmeg-800 font-montserrat text-sm underline">
                View All
              </a>
            </div>
            
            <Suspense fallback={
              <div className="space-y-3">
                <div className="flex items-center justify-center p-8">
                  <div className="text-nutmeg/60 font-montserrat">Loading transactions...</div>
                </div>
              </div>
            }>
              <div className="space-y-3">
                {transactions.map((transaction) => (
                  <div key={transaction.id} className="flex items-center justify-between p-3 border border-nutmeg/10 rounded-lg hover:bg-nutmeg/5 transition-colors">
                    <div className="flex-1">
                      <div className="font-medium font-montserrat text-nutmeg">{transaction.source}</div>
                      <div className="text-sm font-montserrat text-nutmeg/60">{transaction.timestamp} • {transaction.user}</div>
                    </div>
                    <div className="font-sora font-semibold text-nutmeg">{transaction.amount}</div>
                  </div>
                ))}
              </div>
            </Suspense>
          </div>

          {/* Stock Alerts */}
          <div className="bg-white rounded-lg shadow-sm border border-nutmeg/20 p-6">
            <div className="flex items-center space-x-2 mb-6">
              <div className="w-8 h-8 bg-red-100 rounded-full flex items-center justify-center">
                <span className="text-red-600 font-bold">!</span>
              </div>
              <h3 className="text-xl font-semibold font-montserrat text-nutmeg">Stock Alerts</h3>
            </div>
            
            <div className="space-y-3 mb-6">
              {stockAlerts.map((alert) => (
                <div key={alert.id} className={`p-3 border rounded-lg ${
                  alert.currentStock <= 2 
                    ? 'border-red-300 bg-red-100' 
                    : 'border-red-200 bg-red-50'
                }`}>
                  <div className="font-medium font-montserrat text-nutmeg">{alert.item}</div>
                  <div className={`text-sm font-montserrat ${
                    alert.currentStock <= 2 ? 'text-red-700' : 'text-red-600'
                  }`}>
                    {alert.currentStock} units remaining (≤ {alert.threshold} threshold)
                  </div>
                </div>
              ))}
            </div>
            
            <a href="/inventory?filter=low-stock" className="w-full border border-nutmeg text-nutmeg px-4 py-2 rounded-lg font-montserrat hover:bg-nutmeg/10 transition-colors block text-center">
              Order Inventory
            </a>
          </div>
        </div>

        {/* Floating Action Button */}
        <div className="fixed bottom-8 right-8">
          <a href="/operations" className="bg-nutmeg text-white px-6 py-3 rounded-lg font-montserrat hover:bg-nutmeg-800 transition-colors shadow-lg flex items-center space-x-2">
            <span className="text-lg font-bold">+</span>
            <span>Start New Sale</span>
          </a>
        </div>
      </div>
    </div>
  );
}
