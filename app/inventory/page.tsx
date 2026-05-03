'use client';

import { Search, Plus, Edit, Package, Phone, AlertCircle, RefreshCw, X, Loader2 } from 'lucide-react';
import { useState } from 'react';
import { useInventory } from '@/src/contexts/InventoryContext';
import { useAuth } from '@/src/contexts/AuthContext';

interface InventoryItem {
  id: number;
  name: string;
  price: number;
  stock: number;
  category: 'engine-parts' | 'brakes' | 'fluids' | 'filters' | 'electrical';
  supplier: string;
  supplierPhone: string;
}

interface Supplier {
  name: string;
  phone: string;
  criticalItems: string[];
}

export default function InventoryManagement() {
  const { inventory, updateStock, getTotalInventoryValue } = useInventory();
  const { activeUserRole } = useAuth();
  
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [showLowStockOnly, setShowLowStockOnly] = useState(false);
  const [restockingItem, setRestockingItem] = useState<number | null>(null);
  const [successMessage, setSuccessMessage] = useState('');
  const [isRefreshing, setIsRefreshing] = useState(false);

  const categories = [
    { id: 'all', name: 'All Items' },
    { id: 'engine-parts', name: 'Engine Parts' },
    { id: 'brakes', name: 'Brakes' },
    { id: 'fluids', name: 'Fluids' },
    { id: 'filters', name: 'Filters' },
    { id: 'electrical', name: 'Electrical' },
  ];

  const filteredInventory = inventory.filter(item => {
    const matchesSearch = item.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || item.category === selectedCategory;
    const matchesLowStock = !showLowStockOnly || item.stock <= 5;
    return matchesSearch && matchesCategory && matchesLowStock;
  });

  const handleLowStockClick = () => {
    setShowLowStockOnly(true);
  };

  const handleClearFilter = () => {
    setShowLowStockOnly(false);
  };

  const handleRefresh = () => {
    setIsRefreshing(true);
    setTimeout(() => {
      setIsRefreshing(false);
    }, 1000);
  };

  // Calculate metrics using global context
  const totalValuation = getTotalInventoryValue();
  const totalUnits = inventory.reduce((sum, item) => sum + item.stock, 0);
  const lowStockItems = inventory.filter(item => item.stock <= 5).length;

  // Restock functionality
  const handleRestock = (itemId: number, itemName: string) => {
    setRestockingItem(itemId);
    
    // Simulate 3-second restock process
    setTimeout(() => {
      // Add 10 units to the item
      const item = inventory.find(i => i.id === itemId);
      if (item) {
        const newStock = item.stock + 10;
        updateStock(itemId, newStock);
        
        // Show success message
        setSuccessMessage(`Restock successful. 10 units added to ${itemName}.`);
        
        // Clear message after 3 seconds
        setTimeout(() => setSuccessMessage(''), 3000);
      }
      
      setRestockingItem(null);
    }, 3000);
  };

  // Get critical suppliers (items with stock <= 2)
  const criticalSuppliers = inventory
    .filter(item => item.stock <= 2)
    .reduce((acc: Supplier[], item) => {
      if (!acc.find((s: Supplier) => s.name === item.supplier)) {
        acc.push({
          name: item.supplier,
          phone: item.supplierPhone,
          criticalItems: []
        });
      }
      const supplier = acc.find((s: Supplier) => s.name === item.supplier);
      if (supplier) {
        supplier.criticalItems.push(item.name);
      }
      return acc;
    }, [] as Supplier[]);

  const isLowStock = (stock: number) => stock <= 5 && stock > 0;
  const isCriticalStock = (stock: number) => stock <= 2;
  const getStockColor = (stock: number) => {
    if (stock <= 0) return 'text-red-600';
    if (stock <= 2) return 'text-red-600 font-semibold';
    if (stock <= 5) return 'text-yellow-600'; // Gold (#D4AF37) equivalent
    return 'text-nutmeg';
  };

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'engine-parts': return 'bg-blue-100 text-blue-800';
      case 'brakes': return 'bg-red-100 text-red-800';
      case 'fluids': return 'bg-green-100 text-green-800';
      case 'filters': return 'bg-yellow-100 text-yellow-800';
      case 'electrical': return 'bg-purple-100 text-purple-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="min-h-screen bg-terracotta-gradient p-8">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-3xl font-bold font-montserrat mb-8 text-nutmeg">Inventory Management</h1>
        
        <div className="flex gap-6">
          {/* Main Inventory Table */}
          <div className="flex-1">
            <div className="bg-white rounded-lg shadow-sm border border-nutmeg/20">
              {/* Top Bar */}
              <div className="border-b border-nutmeg/20 p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center space-x-4 flex-1">
                    <div className="relative flex-1 max-w-md">
                      <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-nutmeg/60" size={20} />
                      <input
                        type="text"
                        placeholder="Search inventory..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="w-full pl-10 pr-4 py-2 border border-nutmeg/20 rounded-lg font-montserrat focus:outline-none focus:border-nutmeg/40"
                      />
                    </div>
                  </div>
                  <button className="bg-nutmeg text-white px-4 py-2 rounded-lg font-montserrat hover:bg-nutmeg-800 transition-colors flex items-center space-x-2">
                    <Plus size={16} />
                    <span>Add New Item</span>
                  </button>
                </div>

                {/* Category Filters */}
                <div className="flex items-center space-x-2">
                  <div className="flex space-x-2">
                    {categories.map((category) => (
                      <button
                        key={category.id}
                        onClick={() => setSelectedCategory(category.id)}
                        className={`px-3 py-1 rounded-full text-sm font-montserrat transition-colors ${
                          selectedCategory === category.id
                            ? 'bg-nutmeg text-white'
                            : 'border border-nutmeg/30 text-nutmeg hover:bg-nutmeg/10'
                        }`}
                      >
                        {category.name}
                      </button>
                    ))}
                  </div>
                  
                  {/* Clear Filter Button */}
                  {showLowStockOnly && (
                    <div className="flex items-center space-x-2 ml-auto">
                      <span className="text-sm font-montserrat text-nutmeg/60">Showing low stock only</span>
                      <button
                        onClick={handleClearFilter}
                        className="px-3 py-1 rounded-full text-sm font-montserrat border border-nutmeg/30 text-nutmeg hover:bg-nutmeg/10 transition-colors flex items-center space-x-1"
                      >
                        <X size={12} />
                        <span>Clear</span>
                      </button>
                    </div>
                  )}
                </div>
              </div>

              {/* Success Message */}
              {successMessage && (
                <div className="mt-4 p-4 bg-green-50 border border-green-200 rounded-lg flex items-center space-x-3">
                  <div className="w-2 h-2 bg-green-600 rounded-full"></div>
                  <span className="font-montserrat text-green-800">{successMessage}</span>
                </div>
              )}

              {/* Table */}
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-nutmeg/20">
                      <th className="text-left p-4 font-semibold font-montserrat text-nutmeg">Item Name</th>
                      <th className="text-left p-4 font-semibold font-montserrat text-nutmeg">Category</th>
                      <th className="text-left p-4 font-semibold font-montserrat text-nutmeg">Price (Ksh.)</th>
                      <th className="text-left p-4 font-semibold font-montserrat text-nutmeg">Stock</th>
                      <th className="text-left p-4 font-semibold font-montserrat text-nutmeg">Supplier</th>
                      <th className="text-center p-4 font-semibold font-montserrat text-nutmeg">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredInventory.map((item) => (
                      <tr key={item.id} className="border-b border-nutmeg/10 hover:bg-nutmeg/5">
                        <td className="p-4">
                          <div className="font-medium font-montserrat text-nutmeg">{item.name}</div>
                        </td>
                        <td className="p-4">
                          <span className={`px-2 py-1 text-xs font-medium rounded-full ${getCategoryColor(item.category)}`}>
                            {item.category.replace('-', ' ').charAt(0).toUpperCase() + item.category.slice(1).replace('-', ' ')}
                          </span>
                        </td>
                        <td className="p-4">
                          <div className="font-sora text-nutmeg">{item.price}</div>
                        </td>
                        <td className="p-4">
                          <div className={`font-sora ${getStockColor(item.stock)}`}>
                            {item.stock} units
                            {isCriticalStock(item.stock) && <AlertCircle size={12} className="inline ml-1" />}
                          </div>
                        </td>
                        <td className="p-4">
                          <div className="font-montserrat text-nutmeg text-sm">{item.supplier}</div>
                        </td>
                        <td className="p-4">
                          <div className="flex justify-center space-x-2">
                            {/* Disable Add New Item and Edit buttons for Vendors */}
                            {activeUserRole === 'vendor' ? (
                              <div className="flex space-x-2 opacity-50">
                                <button className="p-2 text-gray-400 cursor-not-allowed" disabled>
                                  <Edit size={16} />
                                </button>
                                <button className="p-2 text-gray-400 cursor-not-allowed" disabled>
                                  <Plus size={16} />
                                </button>
                              </div>
                            ) : (
                              <>
                                <button className="p-2 text-nutmeg hover:bg-nutmeg/10 rounded-lg transition-colors">
                                  <Edit size={16} />
                                </button>
                                <button 
                                  onClick={() => handleRestock(item.id, item.name)}
                                  disabled={restockingItem === item.id}
                                  className={`p-2 rounded-lg transition-colors ${
                                    restockingItem === item.id
                                      ? 'text-nutmeg/50 cursor-not-allowed'
                                      : 'text-nutmeg hover:bg-nutmeg/10'
                                  }`}
                                >
                                  {restockingItem === item.id ? (
                                    <Loader2 className="animate-spin" size={16} />
                                  ) : (
                                    <Plus size={16} />
                                  )}
                                </button>
                              </>
                            )}
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          {/* Stock Analysis Card */}
          <div className="w-80">
            <div className="bg-white rounded-lg shadow-sm border border-nutmeg/20 p-6">
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center space-x-2">
                  <Package className="text-nutmeg" size={20} />
                  <h3 className="text-xl font-semibold font-montserrat text-nutmeg">Stock Health Analysis</h3>
                </div>
                <button 
                  onClick={handleRefresh}
                  className={`p-2 text-nutmeg hover:bg-nutmeg/10 rounded-lg transition-colors ${
                    isRefreshing ? 'animate-pulse' : ''
                  }`}
                  style={{
                    animation: isRefreshing ? 'blink 1s ease-in-out' : 'none'
                  }}
                >
                  <RefreshCw size={16} />
                </button>
              </div>

              {/* Metrics */}
              <div className="space-y-4 mb-6">
                <div className="p-4 bg-nutmeg/10 rounded-lg">
                  <div className="text-sm font-montserrat text-nutmeg/80 mb-1">Total Inventory Valuation</div>
                  <div className="text-2xl font-bold font-sora text-nutmeg">Ksh. {totalValuation.toLocaleString()}</div>
                </div>
                
                <div className="p-4 bg-nutmeg/10 rounded-lg">
                  <div className="text-sm font-montserrat text-nutmeg/80 mb-1">Total Units in Stock</div>
                  <div className="text-2xl font-bold font-sora text-nutmeg">{totalUnits}</div>
                </div>
                
                <div className="p-4 bg-red-50 border border-red-200 rounded-lg">
                  <div className="text-sm font-montserrat text-red-800 mb-1">Low-Stock Items</div>
                  <button 
                    onClick={handleLowStockClick}
                    className="text-2xl font-bold font-sora text-red-600 hover:text-red-700 transition-colors cursor-pointer"
                  >
                    {lowStockItems}
                  </button>
                </div>
              </div>

              {/* Supplier Contact */}
              <div className="border-t border-nutmeg/20 pt-4">
                <h4 className="font-semibold font-montserrat text-nutmeg mb-3 flex items-center space-x-2">
                  <Phone size={16} />
                  <span>Critical Suppliers</span>
                </h4>
                <div className="space-y-2">
                  {criticalSuppliers.map((supplier, index) => (
                    <div key={index} className="p-3 bg-red-50 border border-red-200 rounded-lg">
                      <div className="font-medium font-montserrat text-nutmeg text-sm">{supplier.name}</div>
                      <div className="font-sora text-nutmeg/80 text-xs">{supplier.phone}</div>
                      <div className="text-xs font-montserrat text-red-600 mt-1">
                        Critical: {supplier.criticalItems.join(', ')}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
