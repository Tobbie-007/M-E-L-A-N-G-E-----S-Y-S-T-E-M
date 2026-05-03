'use client';

import { Search, Bell, HelpCircle, Plus, Edit, Trash2, Circle, ShoppingCart, ArrowRight, Package } from 'lucide-react';
import { useState } from 'react';
import { useCart } from '@/contexts/CartContext';
import { useInventory } from '@/src/contexts/InventoryContext';
import { useRouter } from 'next/navigation';

export default function OperationsHub() {
  const { inventory, updateStock } = useInventory();

  const { cart, addToCart, getTotalItems } = useCart();
  const router = useRouter();
  const [searchTerm, setSearchTerm] = useState('');

  const getTotal = () => {
    return cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  };

  const isAvailable = (stock: number) => stock > 0;
  const isLowStock = (stock: number) => stock <= 5 && stock > 0;
  
  const filteredInventory = inventory.filter(item => {
    const matchesSearch = item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          item.supplier.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesSearch;
  });
  
  const getStockColor = (stock: number) => {
    if (stock <= 0) return 'text-red-600';
    if (stock <= 5) return 'text-gold';
    return 'text-nutmeg';
  };

  return (
    <div className="flex flex-col h-screen relative">
      {/* Top Utility Bar */}
      <div className="bg-white border-b border-nutmeg/20 px-8 py-4">
        <div className="flex items-center justify-between">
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
          <div className="flex items-center space-x-4">
            <button className="p-2 hover:bg-nutmeg/10 rounded-lg transition-colors">
              <Bell size={20} className="text-nutmeg" />
            </button>
            <button className="p-2 hover:bg-nutmeg/10 rounded-lg transition-colors">
              <HelpCircle size={20} className="text-nutmeg" />
            </button>
            <button className="bg-nutmeg text-white px-4 py-2 rounded-lg font-montserrat hover:bg-nutmeg-800 transition-colors flex items-center space-x-2">
              <Plus size={16} />
              <span>New Transaction</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="flex-1 overflow-auto">
        <div className="p-8">
          <h1 className="text-3xl font-bold font-montserrat mb-6 text-nutmeg">Inventory Overview</h1>
          
          {/* Inventory Table */}
          <div className="bg-white rounded-lg shadow-sm border border-nutmeg/20 overflow-hidden">
            <table className="w-full">
              <thead className="bg-nutmeg/10 border-b border-nutmeg/20">
                <tr>
                  <th className="px-6 py-4 text-left font-semibold font-montserrat text-nutmeg">NAME</th>
                  <th className="px-6 py-4 text-left font-semibold font-montserrat text-nutmeg">PRICE (Ksh.)</th>
                  <th className="px-6 py-4 text-left font-semibold font-montserrat text-nutmeg">AVAIL</th>
                  <th className="px-6 py-4 text-left font-semibold font-montserrat text-nutmeg">STOCK (Units)</th>
                  <th className="px-6 py-4 text-left font-semibold font-montserrat text-nutmeg">ACTIONS</th>
                </tr>
              </thead>
              <tbody>
                {filteredInventory.map((item) => (
                  <tr key={item.id} className="border-b border-nutmeg/10 hover:bg-nutmeg/5">
                    <td className="px-6 py-4 font-montserrat text-nutmeg">{item.name}</td>
                    <td className="px-6 py-4 font-sora text-nutmeg font-medium">{item.price}</td>
                    <td className="px-6 py-4">
                      <div className="flex items-center space-x-2">
                        <Circle 
                          size={12} 
                          className={isAvailable(item.stock) ? 'text-green-500 fill-current' : 'text-red-500 fill-current'} 
                        />
                        <span className="font-montserrat text-sm text-nutmeg/80">
                          {isAvailable(item.stock) ? 'Available' : 'Out of Stock'}
                        </span>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className={`font-sora font-medium ${getStockColor(item.stock)}`}>
                        {item.stock}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center space-x-2">
                        <button 
                          onClick={() => addToCart(item)}
                          className="p-1 hover:bg-nutmeg/10 rounded transition-colors"
                          disabled={!isAvailable(item.stock)}
                        >
                          <ShoppingCart size={16} className={isAvailable(item.stock) ? 'text-nutmeg' : 'text-nutmeg/30'} />
                        </button>
                        <button className="p-1 hover:bg-nutmeg/10 rounded transition-colors">
                          <Edit size={16} className="text-nutmeg" />
                        </button>
                        <button className="p-1 hover:bg-nutmeg/10 rounded transition-colors">
                          <Trash2 size={16} className="text-nutmeg" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-nutmeg/20 px-8 py-4">
        <div className="flex items-center justify-between">
          <div className="text-sm font-montserrat text-nutmeg/60">
            {cart.length} items • Ksh. {getTotal()}
          </div>
          <div className="flex items-center space-x-3">
            {/* Management FAB */}
            <a
              href="/inventory"
              className="border border-nutmeg text-nutmeg px-4 py-2 rounded-lg font-montserrat hover:bg-nutmeg/10 transition-colors flex items-center space-x-2"
            >
              <Package size={16} />
              <span>Manage Inventory</span>
            </a>
            
            <button
              className="bg-nutmeg text-white px-4 py-2 rounded-full font-montserrat hover:bg-nutmeg-800 transition-colors flex items-center space-x-2 disabled:opacity-50 disabled:cursor-not-allowed"
              disabled={cart.length === 0}
              onClick={() => router.push('/checkout')}
            >
              <span>Proceed to Checkout</span>
              <ArrowRight size={16} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
