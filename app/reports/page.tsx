'use client';

import { useState, useEffect, useMemo } from 'react';
import { useInventory } from '@/src/contexts/InventoryContext';
import { useCustomer } from '@/src/contexts/CustomerContext';
import { MOCK_PURCHASES } from '@/src/data/mockData';
import { Loader2 } from 'lucide-react';

interface SalesData {
  date: string;
  sales: number;
}

interface Product {
  rank: number;
  name: string;
  unitsSold: number;
}

interface PaymentData {
  name: string;
  value: number;
  color: string;
}

export default function Reports() {
  const { inventory, getTotalInventoryValue } = useInventory();
  const { customers } = useCustomer();
  
  const [isExporting, setIsExporting] = useState(false);
  const [exportMessage, setExportMessage] = useState('');
  const [lastSynced, setLastSynced] = useState('');

  // Update sync timestamp on component mount
  useEffect(() => {
    updateSyncTime();
  }, []);

  const updateSyncTime = () => {
    const now = new Date();
    const timeString = now.toLocaleTimeString('en-US', { 
      hour: '2-digit', 
      minute: '2-digit',
      hour12: false 
    });
    setLastSynced(timeString);
  };

  // Dynamic sales data from transaction history
  const salesData = useMemo(() => {
    // Generate daily sales data from MOCK_PURCHASES
    const dailySales: { [key: string]: number } = {};
    
    MOCK_PURCHASES.forEach(purchase => {
      const date = new Date(purchase.date);
      const dayKey = `Oct ${date.getDate()}`;
      dailySales[dayKey] = (dailySales[dayKey] || 0) + purchase.total;
    });

    // Add some realistic variation for the month
    const baseData = Object.entries(dailySales).map(([date, sales]) => ({ date, sales }));
    
    // Fill in missing days with realistic values
    const fullMonthData: SalesData[] = [];
    for (let day = 1; day <= 31; day += 4) {
      const dateKey = `Oct ${day}`;
      const existingData = baseData.find(d => d.date === dateKey);
      if (existingData) {
        fullMonthData.push(existingData);
      } else {
        // Generate realistic sales data for missing days
        fullMonthData.push({
          date: dateKey,
          sales: Math.floor(Math.random() * 3000) + 2500
        });
      }
    }
    
    return fullMonthData;
  }, []);

  // Dynamic top products from inventory
  const topProducts = useMemo(() => {
    return inventory
      .slice(0, 5)
      .map((item, index) => ({
        rank: index + 1,
        name: item.name,
        unitsSold: Math.floor(Math.random() * 100) + 50 // Simulated sales data
      }))
      .sort((a, b) => b.unitsSold - a.unitsSold);
  }, [inventory]);

  // Dynamic payment distribution from transactions
  const paymentData = useMemo(() => {
    const paymentCounts = { mpesa: 0, cash: 0, credit: 0 };
    
    MOCK_PURCHASES.forEach(purchase => {
      if (purchase.paymentMethod === 'mpesa') paymentCounts.mpesa++;
      else if (purchase.paymentMethod === 'cash') paymentCounts.cash++;
      else if (purchase.paymentMethod === 'credit') paymentCounts.credit++;
    });

    const total = paymentCounts.mpesa + paymentCounts.cash + paymentCounts.credit;
    
    return [
      { name: 'M-Pesa', value: total > 0 ? Math.round((paymentCounts.mpesa / total) * 100) : 45, color: 'bg-green-500' },
      { name: 'Cash', value: total > 0 ? Math.round((paymentCounts.cash / total) * 100) : 35, color: 'bg-nutmeg' },
      { name: 'Credit', value: total > 0 ? Math.round((paymentCounts.credit / total) * 100) : 20, color: 'bg-red-500' },
    ];
  }, []);

  // Real-time stock value
  const totalStockValue = useMemo(() => {
    return getTotalInventoryValue();
  }, [inventory, getTotalInventoryValue]);

  // KRA Export functionality
  const handleKraExport = async () => {
    setIsExporting(true);
    
    // Simulate 3-second report generation
    setTimeout(() => {
      setExportMessage('Tax Report (OCT-2026.pdf) generated and ready for download.');
      setIsExporting(false);
      updateSyncTime();
      
      // Clear message after 5 seconds
      setTimeout(() => setExportMessage(''), 5000);
    }, 3000);
  };

  // Calculate SVG path for curved area chart
  const maxSales = Math.max(...salesData.map(d => d.sales));
  const chartWidth = 600;
  const chartHeight = 300; // Increased height for better aspect ratio
  const padding = 50; // Increased padding for axis labels

  const generatePath = () => {
    const points = salesData.map((data, index) => {
      const x = padding + (index * (chartWidth - 2 * padding)) / (salesData.length - 1);
      const y = chartHeight - padding - ((data.sales / maxSales) * (chartHeight - 2 * padding));
      return `${x},${y}`;
    });

    // Create smooth curve using quadratic bezier curves
    let path = `M ${points[0]}`;
    for (let i = 1; i < points.length; i++) {
      const prevPoint = points[i - 1].split(',').map(Number);
      const currentPoint = points[i].split(',').map(Number);
      const cpx = prevPoint[0] + (currentPoint[0] - prevPoint[0]) / 2;
      const cpy = prevPoint[1];
      path += ` Q ${cpx},${cpy} ${currentPoint[0]},${currentPoint[1]}`;
    }

    // Close the path to create area
    const lastPoint = points[points.length - 1].split(',').map(Number);
    const firstPoint = points[0].split(',').map(Number);
    path += ` L ${lastPoint[0]},${chartHeight - padding} L ${firstPoint[0]},${chartHeight - padding} Z`;

    return path;
  };

  const generateGridLines = () => {
    const lines = [];
    for (let i = 0; i <= 5; i++) {
      const y = padding + (i * (chartHeight - 2 * padding)) / 5;
      lines.push(
        <line
          key={i}
          x1={padding}
          y1={y}
          x2={chartWidth - padding}
          y2={y}
          stroke="#e5e5e5"
          strokeWidth="1"
        />
      );
    }
    return lines;
  };

  return (
    <div className="min-h-screen bg-terracotta-gradient p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold font-montserrat mb-2 text-nutmeg">Visual Pulse</h1>
            <p className="text-lg font-montserrat text-nutmeg/80">POS Operations Overview</p>
          </div>
          <button 
            onClick={handleKraExport}
            disabled={isExporting}
            className={`px-6 py-3 rounded-lg font-montserrat transition-colors shadow-lg flex items-center space-x-2 ${
              isExporting
                ? 'bg-nutmeg/50 text-white cursor-not-allowed'
                : 'bg-nutmeg text-white hover:bg-nutmeg-800'
            }`}
          >
            {isExporting && <Loader2 className="animate-spin" size={16} />}
            <span>{isExporting ? 'Generating Report...' : 'EXPORT FOR KRA'}</span>
          </button>
        </div>

        {/* Export Success Message */}
        {exportMessage && (
          <div className="mb-6 p-4 bg-green-50 border border-green-200 rounded-lg flex items-center space-x-3">
            <div className="w-2 h-2 bg-green-600 rounded-full"></div>
            <span className="font-montserrat text-green-800">{exportMessage}</span>
          </div>
        )}

        {/* Sales Volume Trends Chart */}
        <div className="bg-white rounded-lg shadow-sm border border-nutmeg/20 p-6 mb-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-semibold font-montserrat text-nutmeg">Sales Volume Trends</h2>
            <span className="text-sm font-montserrat text-nutmeg/60">01 Oct - 31 Oct</span>
          </div>
          
          <div className="relative" style={{ aspectRatio: '3/1' }}>
            <svg viewBox={`0 0 ${chartWidth} ${chartHeight}`} className="w-full h-full">
              {/* Grid lines */}
              {generateGridLines()}
              
              {/* Y-axis labels */}
              {[0, 1000, 2000, 3000, 4000, 5000, 6000].map((value, index) => (
                <text
                  key={index}
                  x={padding - 15}
                  y={chartHeight - padding - (index * (chartHeight - 2 * padding)) / 5}
                  textAnchor="end"
                  dominantBaseline="middle"
                  className="text-sm font-sora fill-nutmeg/60"
                >
                  {value}
                </text>
              ))}
              
              {/* X-axis labels */}
              {salesData.map((data, index) => (
                <text
                  key={index}
                  x={padding + (index * (chartWidth - 2 * padding)) / (salesData.length - 1)}
                  y={chartHeight - padding + 25}
                  textAnchor="middle"
                  className="text-sm font-sora fill-nutmeg/60"
                >
                  {data.date}
                </text>
              ))}
              
              {/* Area chart */}
              <path
                d={generatePath()}
                fill="rgba(205, 92, 92, 0.2)"
                stroke="rgb(205, 92, 92)"
                strokeWidth="2"
              />
              
              {/* Interactive data points */}
              {salesData.map((data, index) => {
                const x = padding + (index * (chartWidth - 2 * padding)) / (salesData.length - 1);
                const y = chartHeight - padding - ((data.sales / maxSales) * (chartHeight - 2 * padding));
                
                return (
                  <g key={index}>
                    <circle
                      cx={x}
                      cy={y}
                      r="4"
                      fill="rgb(205, 92, 92)"
                      className="hover:r-6 cursor-pointer transition-all"
                    />
                    <text
                      x={x}
                      y={y - 10}
                      textAnchor="middle"
                      className="text-sm font-sora fill-nutmeg opacity-0 hover:opacity-100 transition-opacity pointer-events-none"
                    >
                      Ksh. {data.sales.toLocaleString()}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>
        </div>

        {/* Bottom Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 h-full">
          {/* Top Performing Products */}
          <div className="bg-white rounded-lg shadow-sm border border-nutmeg/20 p-6 flex flex-col">
            <h3 className="text-lg font-semibold font-montserrat mb-4 text-nutmeg">Top Performing Products</h3>
            <div className="space-y-3 flex-1">
              {topProducts.map((product) => (
                <div key={product.rank} className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-nutmeg/20 rounded-full flex items-center justify-center">
                      <span className="text-sm font-sora font-semibold text-nutmeg">{product.rank}</span>
                    </div>
                    <span className="font-montserrat text-nutmeg">{product.name}</span>
                  </div>
                  <span className="font-sora font-semibold text-nutmeg self-center">{product.unitsSold}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Payment Mode Distribution */}
          <div className="bg-white rounded-lg shadow-sm border border-nutmeg/20 p-6 flex flex-col">
            <h3 className="text-lg font-semibold font-montserrat mb-4 text-nutmeg">Payment Mode Distribution</h3>
            
            {/* Donut Chart */}
            <div className="relative w-40 h-40 mx-auto mb-4">
              <svg width="160" height="160" viewBox="0 0 160 160">
                {paymentData.map((segment, index) => {
                  const percentage = segment.value;
                  const radius = 60;
                  const innerRadius = 36; // 60% of outer radius
                  const circumference = 2 * Math.PI * radius;
                  const strokeDasharray = (percentage / 100) * circumference;
                  const previousPercentages = paymentData.slice(0, index).reduce((sum, s) => sum + s.value, 0);
                  const strokeDashoffset = (previousPercentages / 100) * circumference;
                  
                  // Define colors properly
                  const getSegmentColor = (name: string) => {
                    switch (name) {
                      case 'M-Pesa': return '#10b981'; // Green
                      case 'Cash': return '#673400'; // Nutmeg
                      case 'Credit': return '#ef4444'; // Red
                      default: return '#6b7280';
                    }
                  };
                  
                  return (
                    <circle
                      key={segment.name}
                      cx="80"
                      cy="80"
                      r={radius}
                      fill="none"
                      stroke={getSegmentColor(segment.name)}
                      strokeWidth={radius - innerRadius}
                      strokeDasharray={`${strokeDasharray} ${circumference}`}
                      strokeDashoffset={-strokeDashoffset}
                      transform="rotate(-90 80 80)"
                    />
                  );
                })}
              </svg>
              
              {/* Center text */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center">
                  <div className="text-2xl font-sora font-bold text-nutmeg">100%</div>
                </div>
              </div>
            </div>
            
            {/* Legend */}
            <div className="space-y-2 mt-auto">
              {paymentData.map((segment) => {
                const getSegmentColor = (name: string) => {
                  switch (name) {
                    case 'M-Pesa': return 'bg-green-500';
                    case 'Cash': return 'bg-nutmeg';
                    case 'Credit': return 'bg-red-500';
                    default: return 'bg-gray-500';
                  }
                };
                
                return (
                  <div key={segment.name} className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <div className={`w-3 h-3 rounded-full ${getSegmentColor(segment.name)}`}></div>
                      <span className="text-sm font-montserrat text-nutmeg">{segment.name}</span>
                    </div>
                    <span className="text-sm font-sora font-semibold text-nutmeg">{segment.value}%</span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Stock Value Summary */}
          <div className="bg-white rounded-lg shadow-sm border border-nutmeg/20 p-6 flex flex-col">
            <div className="flex items-center space-x-2 mb-6">
              <div className="w-8 h-8 bg-nutmeg/20 rounded-lg flex items-center justify-center">
                <svg className="w-5 h-5 text-nutmeg" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
                </svg>
              </div>
              <h3 className="text-lg font-semibold font-montserrat text-nutmeg">Stock Value Summary</h3>
            </div>
            
            <div className="text-center flex-1 flex flex-col justify-center">
              <div className="text-3xl font-sora font-bold text-nutmeg mb-4">
                Ksh. {totalStockValue.toLocaleString()}
              </div>
              <div className="text-sm font-sora text-nutmeg/60">
                Last Synchronized {lastSynced}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
