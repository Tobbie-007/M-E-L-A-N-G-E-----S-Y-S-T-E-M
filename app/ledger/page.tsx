'use client';

import { useState, useMemo, useEffect } from 'react';
import { Search, Download, Loader2 } from 'lucide-react';
import { MOCK_PURCHASES } from '@/src/data/mockData';
import { useInventory } from '@/src/contexts/InventoryContext';

interface Transaction {
  id: string;
  time: string;
  items: string;
  paymentMethod: 'cash' | 'mpesa' | 'credit';
  amount: number;
}

export default function BusinessLedger() {
  return (
    <ProtectedRoute requiredRole="vendor">
      {/* Original BusinessLedger content */}
    </ProtectedRoute>
  );
}
  const { inventory } = useInventory();
  
  const [activeFilter, setActiveFilter] = useState<'all' | 'cash' | 'mpesa' | 'credit'>('all');
  const [dateFilter, setDateFilter] = useState<'all' | 'today' | 'week' | 'month'>('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [isExporting, setIsExporting] = useState(false);
  const [exportMessage, setExportMessage] = useState('');

  // Generate realistic auto parts transactions from MOCK_PURCHASES
  const transactions = useMemo(() => {
    const autoParts = [
      'Brake Pads', 'Oil Filter', 'Air Filter', 'Spark Plugs', 'Fuel Pump',
      'Shock Absorber', 'Clutch Kit', 'Timing Belt', 'Alternator', 'Starter Motor',
      'Battery', 'Headlight Bulb', 'Disc Brake Rotor', 'CV Axle', 'Transmission Fluid'
    ];

    return MOCK_PURCHASES.map((purchase, index) => {
      const randomParts = autoParts.slice(0, Math.floor(Math.random() * 3) + 1);
      const quantities = randomParts.map(() => Math.floor(Math.random() * 3) + 1);
      const items = randomParts.map((part, i) => `${part} x${quantities[i]}`).join(', ');
      
      const date = new Date(purchase.date);
      const time = date.toLocaleTimeString('en-US', { 
        hour: '2-digit', 
        minute: '2-digit',
        hour12: false 
      });

      return {
        id: `TXN${String(index + 1).padStart(3, '0')}`,
        time,
        items,
        paymentMethod: purchase.paymentMethod as 'cash' | 'mpesa' | 'credit',
        amount: purchase.total
      };
    });
  }, []);

  // Filter transactions based on date range
  const getFilteredTransactionsByDate = useMemo(() => {
    const now = new Date();
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const weekAgo = new Date(today.getTime() - 7 * 24 * 60 * 60 * 1000);
    const monthAgo = new Date(today.getTime() - 30 * 24 * 60 * 60 * 1000);

    return transactions.filter(transaction => {
      const transactionDate = new Date(transaction.time);
      
      switch (dateFilter) {
        case 'today':
          return transactionDate >= today;
        case 'week':
          return transactionDate >= weekAgo;
        case 'month':
          return transactionDate >= monthAgo;
        default:
          return true;
      }
    });
  }, [transactions, dateFilter]);

  // Filter transactions based on search and payment method
  const filteredTransactions = useMemo(() => {
    return getFilteredTransactionsByDate.filter(transaction => {
      const matchesPayment = activeFilter === 'all' || transaction.paymentMethod === activeFilter;
      const matchesSearch = searchTerm === '' || 
        transaction.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
        transaction.items.toLowerCase().includes(searchTerm.toLowerCase());
      
      return matchesPayment && matchesSearch;
    });
  }, [getFilteredTransactionsByDate, activeFilter, searchTerm]);

  // Calculate summary data based on filtered transactions
  const cashTransactions = filteredTransactions.filter(t => t.paymentMethod === 'cash');
  const mpesaTransactions = filteredTransactions.filter(t => t.paymentMethod === 'mpesa');
  const creditTransactions = filteredTransactions.filter(t => t.paymentMethod === 'credit');

  const cashTotal = cashTransactions.reduce((sum, t) => sum + t.amount, 0);
  const mpesaTotal = mpesaTransactions.reduce((sum, t) => sum + t.amount, 0);
  const creditTotal = creditTransactions.reduce((sum, t) => sum + t.amount, 0);
  const grandTotal = cashTotal + mpesaTotal + creditTotal;

  // Export CSV functionality
  const handleExportCsv = async () => {
    setIsExporting(true);
    
    // Simulate 2-second CSV generation
    setTimeout(() => {
      setExportMessage('Ledger Exported Successfully');
      setIsExporting(false);
      
      // Clear message after 3 seconds
      setTimeout(() => setExportMessage(''), 3000);
    }, 2000);
  };

  const getPaymentBadgeColor = (method: string) => {
    switch (method) {
      case 'mpesa': return 'bg-green-100 text-green-800 border-green-200';
      case 'cash': return 'bg-nutmeg/10 text-nutmeg border-nutmeg/20';
      case 'credit': return 'bg-red-100 text-red-800 border-red-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const formatPaymentMethod = (method: string) => {
    switch (method) {
      case 'mpesa': return 'M-Pesa';
      case 'cash': return 'Cash';
      case 'credit': return 'Credit';
      default: return method;
    }
  };

  return (
    <div className="min-h-screen bg-terracotta-gradient p-8">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-3xl font-bold font-montserrat mb-8 text-nutmeg">Business Ledger</h1>
        
        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-lg shadow-sm border border-nutmeg/20 p-6">
            <h3 className="text-sm font-medium font-montserrat text-nutmeg/80 mb-2">Cash In Hand</h3>
            <div className="text-2xl font-bold font-sora text-nutmeg">Ksh. {cashTotal}</div>
          </div>
          
          <div className="bg-white rounded-lg shadow-sm border border-nutmeg/20 p-6">
            <h3 className="text-sm font-medium font-montserrat text-nutmeg/80 mb-2">M-Pesa Total</h3>
            <div className="text-2xl font-bold font-sora text-nutmeg">Ksh. {mpesaTotal}</div>
          </div>
          
          <div className="bg-white rounded-lg shadow-sm border border-nutmeg/20 p-6">
            <h3 className="text-sm font-medium font-montserrat text-nutmeg/80 mb-2">Credit Authorized</h3>
            <div className="text-2xl font-bold font-sora text-nutmeg">Ksh. {creditTotal}</div>
          </div>
          
          <div className="bg-white rounded-lg shadow-sm border border-nutmeg/20 p-6">
            <h3 className="text-sm font-medium font-montserrat text-nutmeg/80 mb-2">Grand Total</h3>
            <div className="text-2xl font-bold font-sora text-nutmeg">Ksh. {grandTotal}</div>
          </div>
        </div>

        {/* Filter Controls */}
        <div className="mb-6">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
            {/* Payment Method Filters */}
            <div className="flex flex-wrap gap-3">
              <button
                onClick={() => setActiveFilter('all')}
                className={`px-4 py-2 rounded-full font-montserrat text-sm transition-colors ${
                  activeFilter === 'all'
                    ? 'bg-nutmeg text-white'
                    : 'border border-nutmeg/30 text-nutmeg hover:bg-nutmeg/10'
                }`}
              >
                All
              </button>
              
              <button
                onClick={() => setActiveFilter('cash')}
                className={`px-4 py-2 rounded-full font-montserrat text-sm transition-colors ${
                  activeFilter === 'cash'
                    ? 'bg-nutmeg text-white'
                    : 'border border-nutmeg/30 text-nutmeg hover:bg-nutmeg/10'
                }`}
              >
                Cash
              </button>
              
              <button
                onClick={() => setActiveFilter('mpesa')}
                className={`px-4 py-2 rounded-full font-montserrat text-sm transition-colors ${
                  activeFilter === 'mpesa'
                    ? 'bg-nutmeg text-white'
                    : 'border border-nutmeg/30 text-nutmeg hover:bg-nutmeg/10'
                }`}
              >
                M-Pesa
              </button>
              
              <button
                onClick={() => setActiveFilter('credit')}
                className={`px-4 py-2 rounded-full font-montserrat text-sm transition-colors ${
                  activeFilter === 'credit'
                    ? 'bg-nutmeg text-white'
                    : 'border border-nutmeg/30 text-nutmeg hover:bg-nutmeg/10'
                }`}
              >
                Credit
              </button>
            </div>

            {/* Date Filter */}
            <select
              value={dateFilter}
              onChange={(e) => setDateFilter(e.target.value as 'all' | 'today' | 'week' | 'month')}
              className="px-4 py-2 border border-nutmeg/20 rounded-lg font-montserrat text-nutmeg focus:outline-none focus:border-nutmeg/40"
            >
              <option value="all">All Dates</option>
              <option value="today">Today</option>
              <option value="week">This Week</option>
              <option value="month">This Month</option>
            </select>

            {/* Search Bar */}
            <div className="relative flex-1 max-w-xs">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-nutmeg/60" size={16} />
              <input
                type="text"
                placeholder="Search by ID or Item..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-nutmeg/20 rounded-lg font-montserrat text-nutmeg focus:outline-none focus:border-nutmeg/40"
              />
            </div>

            {/* Export Button */}
            <button
              onClick={handleExportCsv}
              disabled={isExporting}
              className={`px-4 py-2 rounded-lg font-montserrat text-sm transition-colors flex items-center space-x-2 ${
                isExporting
                  ? 'bg-nutmeg/50 text-white cursor-not-allowed'
                  : 'bg-nutmeg text-white hover:bg-nutmeg-800'
              }`}
            >
              {isExporting && <Loader2 className="animate-spin" size={14} />}
              <span>{isExporting ? 'Generating...' : 'Export CSV'}</span>
            </button>
          </div>
        </div>

        {/* Export Success Message */}
        {exportMessage && (
          <div className="mb-6 p-4 bg-green-50 border border-green-200 rounded-lg flex items-center space-x-3">
            <div className="w-2 h-2 bg-green-600 rounded-full"></div>
            <span className="font-montserrat text-green-800">{exportMessage}</span>
          </div>
        )}
            
            <button
              onClick={() => setActiveFilter('mpesa')}
              className={`px-4 py-2 rounded-full font-montserrat text-sm transition-colors ${
                activeFilter === 'mpesa'
                  ? 'bg-nutmeg text-white'
                  : 'border border-nutmeg/30 text-nutmeg hover:bg-nutmeg/10'
              }`}
            >
              M-Pesa
            </button>
            
            <button
              onClick={() => setActiveFilter('credit')}
              className={`px-4 py-2 rounded-full font-montserrat text-sm transition-colors ${
                activeFilter === 'credit'
                  ? 'bg-nutmeg text-white'
                  : 'border border-nutmeg/30 text-nutmeg hover:bg-nutmeg/10'
              }`}
            >
              Credit
            </button>
          </div>
        </div>

        {/* Transaction Table */}
        <div className="bg-white rounded-lg shadow-sm border border-nutmeg/20 p-6">
          <h2 className="text-xl font-semibold font-montserrat mb-6 text-nutmeg">Transactions</h2>
          
          {/* Table Headers */}
          <div className="grid grid-cols-5 gap-4 pb-3 border-b border-nutmeg/20 mb-4">
            <div className="font-semibold font-montserrat text-nutmeg">Transaction ID</div>
            <div className="font-semibold font-montserrat text-nutmeg">Time</div>
            <div className="font-semibold font-montserrat text-nutmeg">Items</div>
            <div className="font-semibold font-montserrat text-nutmeg">Payment Method</div>
            <div className="font-semibold font-montserrat text-nutmeg">Amount (Ksh.)</div>
          </div>

          {/* Transaction Rows */}
          <div className="space-y-2">
            {filteredTransactions.map((transaction) => (
              <div
                key={transaction.id}
                className="grid grid-cols-5 gap-4 p-3 border border-nutmeg/10 rounded-lg hover:bg-nutmeg/5 transition-colors"
              >
                <div className="font-sora text-nutmeg">{transaction.id}</div>
                <div className="font-sora text-nutmeg">{transaction.time}</div>
                <div className="font-montserrat text-nutmeg text-sm">{transaction.items}</div>
                <div>
                  <span className={`inline-block px-2 py-1 text-xs font-medium rounded-full border ${getPaymentBadgeColor(transaction.paymentMethod)}`}>
                    {formatPaymentMethod(transaction.paymentMethod)}
                  </span>
                </div>
                <div className="font-sora text-nutmeg">{transaction.amount}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
