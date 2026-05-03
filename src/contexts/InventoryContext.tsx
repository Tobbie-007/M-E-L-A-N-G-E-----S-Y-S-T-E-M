'use client';

import React, { createContext, useContext, useState, ReactNode } from 'react';
import { InventoryItem, MOCK_INVENTORY, getLowStockItems, calculateTotalInventoryValue, calculateTotalUnitsInStock } from '@/data/mockData';

interface InventoryContextType {
  inventory: InventoryItem[];
  updateStock: (itemId: number, newStock: number) => void;
  addItem: (item: Omit<InventoryItem, 'id'>) => void;
  removeItem: (itemId: number) => void;
  getLowStockItems: (threshold?: number) => InventoryItem[];
  getTotalInventoryValue: () => number;
  getTotalUnitsInStock: () => number;
  getItemById: (id: number) => InventoryItem | undefined;
  searchItems: (query: string) => InventoryItem[];
  filterByCategory: (category: string) => InventoryItem[];
}

const InventoryContext = createContext<InventoryContextType | undefined>(undefined);

interface InventoryProviderProps {
  children: ReactNode;
}

export function InventoryProvider({ children }: InventoryProviderProps) {
  const [inventory, setInventory] = useState<InventoryItem[]>(MOCK_INVENTORY);

  const updateStock = (itemId: number, newStock: number) => {
    setInventory(prev => 
      prev.map(item => 
        item.id === itemId 
          ? { ...item, stock: Math.max(0, newStock) }
          : item
      )
    );
  };

  const addItem = (newItem: Omit<InventoryItem, 'id'>) => {
    const maxId = Math.max(...inventory.map(item => item.id));
    setInventory(prev => [...prev, { ...newItem, id: maxId + 1 }]);
  };

  const removeItem = (itemId: number) => {
    setInventory(prev => prev.filter(item => item.id !== itemId));
  };

  const getLowStockItemsFunc = (threshold: number = 5) => {
    return getLowStockItems(inventory, threshold);
  };

  const getTotalInventoryValueFunc = () => {
    return calculateTotalInventoryValue(inventory);
  };

  const getTotalUnitsInStockFunc = () => {
    return calculateTotalUnitsInStock(inventory);
  };

  const getItemById = (id: number) => {
    return inventory.find(item => item.id === id);
  };

  const searchItems = (query: string) => {
    return inventory.filter(item => 
      item.name.toLowerCase().includes(query.toLowerCase())
    );
  };

  const filterByCategory = (category: string) => {
    if (category === 'all') return inventory;
    return inventory.filter(item => item.category === category);
  };

  const value: InventoryContextType = {
    inventory,
    updateStock,
    addItem,
    removeItem,
    getLowStockItems: getLowStockItemsFunc,
    getTotalInventoryValue: getTotalInventoryValueFunc,
    getTotalUnitsInStock: getTotalUnitsInStockFunc,
    getItemById,
    searchItems,
    filterByCategory,
  };

  return (
    <InventoryContext.Provider value={value}>
      {children}
    </InventoryContext.Provider>
  );
}

export function useInventory() {
  const context = useContext(InventoryContext);
  if (context === undefined) {
    throw new Error('useInventory must be used within an InventoryProvider');
  }
  return context;
}
