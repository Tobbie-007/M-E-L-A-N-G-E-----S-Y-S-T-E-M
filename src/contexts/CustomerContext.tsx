'use client';

import React, { createContext, useContext, useState, ReactNode } from 'react';
import { Customer, MOCK_CUSTOMERS, getCustomerById } from '@/data/mockData';

interface CustomerContextType {
  customers: Customer[];
  updateCustomer: (customerId: number, updates: Partial<Customer>) => void;
  addCustomer: (customer: Omit<Customer, 'id'>) => void;
  removeCustomer: (customerId: number) => void;
  getCustomerById: (id: number) => Customer | undefined;
  searchCustomers: (query: string) => Customer[];
  getCustomersWithCredit: () => Customer[];
  updateCustomerBalance: (customerId: number, amount: number) => void;
  processCreditPurchase: (customerId: number, amount: number) => void;
  settleDebt: (customerId: number, paymentAmount: number) => void;
}

const CustomerContext = createContext<CustomerContextType | undefined>(undefined);

interface CustomerProviderProps {
  children: ReactNode;
}

export function CustomerProvider({ children }: CustomerProviderProps) {
  const [customers, setCustomers] = useState<Customer[]>(MOCK_CUSTOMERS);

  const updateCustomer = (customerId: number, updates: Partial<Customer>) => {
    setCustomers(prev => 
      prev.map(customer => 
        customer.id === customerId 
          ? { ...customer, ...updates }
          : customer
      )
    );
  };

  const addCustomer = (newCustomer: Omit<Customer, 'id'>) => {
    const maxId = Math.max(...customers.map(customer => customer.id));
    setCustomers(prev => [...prev, { ...newCustomer, id: maxId + 1 }]);
  };

  const removeCustomer = (customerId: number) => {
    setCustomers(prev => prev.filter(customer => customer.id !== customerId));
  };

  const getCustomerByIdFunc = (id: number) => {
    return getCustomerById(customers, id);
  };

  const searchCustomers = (query: string) => {
    return customers.filter(customer => 
      customer.name.toLowerCase().includes(query.toLowerCase()) ||
      customer.phone.includes(query)
    );
  };

  const getCustomersWithCredit = () => {
    return customers.filter(customer => customer.balance > 0);
  };

  const updateCustomerBalance = (customerId: number, amount: number) => {
    const customer = getCustomerByIdFunc(customerId);
    if (!customer) return;
    
    updateCustomer(customerId, {
      balance: customer.balance + amount,
      totalPurchases: customer.totalPurchases + Math.abs(amount)
    });
  };

  const processCreditPurchase = (customerId: number, amount: number) => {
    const customer = getCustomerByIdFunc(customerId);
    if (!customer) return;
    
    updateCustomer(customerId, {
      balance: customer.balance - amount,
      totalPurchases: customer.totalPurchases + amount
    });
  };

  const settleDebt = (customerId: number, paymentAmount: number) => {
    const customer = getCustomerByIdFunc(customerId);
    if (!customer) return;

    const actualPaymentAmount = Math.min(paymentAmount, Math.abs(customer.balance));
    
    updateCustomer(customerId, {
      balance: customer.balance + actualPaymentAmount,
      totalPurchases: customer.totalPurchases + actualPaymentAmount
    });
  };

  const value: CustomerContextType = {
    customers,
    updateCustomer,
    addCustomer,
    removeCustomer,
    getCustomerById: getCustomerByIdFunc,
    searchCustomers,
    getCustomersWithCredit,
    updateCustomerBalance,
    processCreditPurchase,
    settleDebt,
  };

  return (
    <CustomerContext.Provider value={value}>
      {children}
    </CustomerContext.Provider>
  );
}

export function useCustomer() {
  const context = useContext(CustomerContext);
  if (context === undefined) {
    throw new Error('useCustomer must be used within a CustomerProvider');
  }
  return context;
}
