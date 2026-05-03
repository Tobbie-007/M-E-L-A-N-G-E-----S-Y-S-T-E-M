export interface InventoryItem {
  id: number;
  name: string;
  price: number;
  stock: number;
  category: 'Engine' | 'Braking' | 'Suspension' | 'Electrical' | 'Fluids' | 'Filters' | 'Transmission';
}

export interface Customer {
  id: number;
  name: string;
  phone: string;
  creditBalance: number;
  totalSpent: number;
  memberType: 'walk-in' | 'sacco' | 'account';
}

export interface Purchase {
  id: number;
  customerId: number;
  date: string;
  items: string[];
  total: number;
  paymentMethod: 'cash' | 'mpesa' | 'credit';
}

export const MOCK_INVENTORY: InventoryItem[] = [
  // Engine Components
  { id: 1, name: 'Synthetic Engine Oil (5L)', price: 6500, stock: 12, category: 'Fluids' },
  { id: 2, name: 'High-Flow Oil Filter', price: 1500, stock: 2, category: 'Filters' }, // Low stock
  { id: 3, name: 'Air Filter Element', price: 1200, stock: 20, category: 'Filters' },
  { id: 4, name: 'Fuel Filter', price: 1800, stock: 4, category: 'Filters' }, // Low stock
  { id: 5, name: 'Oil Pump', price: 8500, stock: 3, category: 'Engine' }, // Low stock
  { id: 6, name: 'Timing Belt Kit', price: 4200, stock: 8, category: 'Engine' },
  { id: 7, name: 'Valve Cover Gasket Set', price: 2200, stock: 15, category: 'Engine' },
  { id: 8, name: 'Crankshaft Position Sensor', price: 3500, stock: 6, category: 'Electrical' },
  
  // Braking System
  { id: 9, name: 'Heavy Duty Brake Pads (Front)', price: 4200, stock: 4, category: 'Braking' }, // Low stock
  { id: 10, name: 'Heavy Duty Brake Pads (Rear)', price: 3800, stock: 7, category: 'Braking' },
  { id: 11, name: 'Brake Disc Rotor (Front)', price: 5500, stock: 5, category: 'Braking' }, // Low stock
  { id: 12, name: 'Brake Disc Rotor (Rear)', price: 4800, stock: 9, category: 'Braking' },
  { id: 13, name: 'Brake Caliper', price: 7500, stock: 3, category: 'Braking' }, // Low stock
  { id: 14, name: 'Brake Fluid (DOT4)', price: 800, stock: 18, category: 'Fluids' },
  { id: 15, name: 'Brake Master Cylinder', price: 3200, stock: 4, category: 'Braking' }, // Low stock
  
  // Electrical System
  { id: 16, name: 'Iridium Spark Plugs (Set of 4)', price: 3800, stock: 15, category: 'Electrical' },
  { id: 17, name: 'Ignition Coil Pack', price: 4500, stock: 6, category: 'Electrical' },
  { id: 18, name: 'Alternator', price: 12000, stock: 2, category: 'Electrical' }, // Low stock
  { id: 19, name: 'Starter Motor', price: 9500, stock: 3, category: 'Electrical' }, // Low stock
  { id: 20, name: 'Headlight Bulb (H4)', price: 450, stock: 25, category: 'Electrical' },
  { id: 21, name: 'LED Fog Lights (Pair)', price: 3200, stock: 8, category: 'Electrical' },
  { id: 22, name: 'Battery (12V 60Ah)', price: 6500, stock: 5, category: 'Electrical' }, // Low stock
  
  // Suspension System
  { id: 23, name: 'Shock Absorber (Front)', price: 8500, stock: 6, category: 'Suspension' },
  { id: 24, name: 'Shock Absorber (Rear)', price: 7800, stock: 4, category: 'Suspension' }, // Low stock
  { id: 25, name: 'Strut Mount', price: 1800, stock: 12, category: 'Suspension' },
  { id: 26, name: 'Control Arm (Upper)', price: 3200, stock: 8, category: 'Suspension' },
  { id: 27, name: 'Control Arm (Lower)', price: 3500, stock: 7, category: 'Suspension' },
  { id: 28, name: 'Sway Bar Links', price: 1200, stock: 15, category: 'Suspension' },
  { id: 29, name: 'Ball Joint', price: 950, stock: 20, category: 'Suspension' },
  
  // Transmission & Drivetrain
  { id: 30, name: 'Automatic Transmission Fluid', price: 2200, stock: 10, category: 'Fluids' },
  { id: 31, name: 'Clutch Kit', price: 12500, stock: 2, category: 'Transmission' }, // Low stock
  { id: 32, name: 'CV Axle Assembly', price: 8500, stock: 4, category: 'Transmission' }, // Low stock
  { id: 33, name: 'Differential Oil', price: 1800, stock: 14, category: 'Fluids' },
  { id: 34, name: 'Transmission Filter', price: 1500, stock: 8, category: 'Filters' },
  
  // Additional Fluids & Maintenance
  { id: 35, name: 'Coolant (Antifreeze)', price: 1200, stock: 16, category: 'Fluids' },
  { id: 36, name: 'Power Steering Fluid', price: 950, stock: 22, category: 'Fluids' },
  { id: 37, name: 'Windshield Washer Fluid', price: 350, stock: 30, category: 'Fluids' },
  { id: 38, name: 'Radiator Flush Kit', price: 1800, stock: 5, category: 'Engine' }, // Low stock
];

export const MOCK_CUSTOMERS: Customer[] = [
  { id: 1, name: 'Maina Kamau', phone: '+254712345678', creditBalance: 1500, totalSpent: 4500, memberType: 'sacco' },
  { id: 2, name: 'Sarah Otieno', phone: '+254723456789', creditBalance: 0, totalSpent: 2800, memberType: 'account' },
  { id: 3, name: 'David Mwangi', phone: '+254734567890', creditBalance: 800, totalSpent: 1200, memberType: 'walk-in' },
  { id: 4, name: 'Grace Wanjiru', phone: '+254745678901', creditBalance: 2500, totalSpent: 5600, memberType: 'sacco' },
  { id: 5, name: 'James Kariuki', phone: '+254756789012', creditBalance: 1200, totalSpent: 3200, memberType: 'account' },
  { id: 6, name: 'Esther Achieng', phone: '+254767890123', creditBalance: 0, totalSpent: 800, memberType: 'walk-in' },
  { id: 7, name: 'Peter Ndungu', phone: '+254778901234', creditBalance: 1800, totalSpent: 4100, memberType: 'sacco' },
  { id: 8, name: 'Lucy Wairimu', phone: '+254789012345', creditBalance: 500, totalSpent: 1900, memberType: 'account' },
  { id: 9, name: 'John Kamau', phone: '+254710234567', creditBalance: 3000, totalSpent: 7200, memberType: 'sacco' },
  { id: 10, name: 'Mary Njoroge', phone: '+254721345678', creditBalance: 0, totalSpent: 1500, memberType: 'walk-in' },
  { id: 11, name: 'Samuel Ochieng', phone: '+254732456789', creditBalance: 950, totalSpent: 2800, memberType: 'account' },
  { id: 12, name: 'Rebecca Chebet', phone: '+254743567890', creditBalance: 4200, totalSpent: 8900, memberType: 'sacco' },
  { id: 13, name: 'Michael Mutua', phone: '+254754678901', creditBalance: 0, totalSpent: 600, memberType: 'walk-in' },
  { id: 14, name: 'Ann Wanjiku', phone: '+254765789012', creditBalance: 750, totalSpent: 2100, memberType: 'account' },
  { id: 15, name: 'Daniel Kiplagat', phone: '+254776890123', creditBalance: 1800, totalSpent: 4500, memberType: 'sacco' },
];

export const MOCK_PURCHASES: Purchase[] = [
  { id: 1, customerId: 1, date: '2024-05-01', items: ['Synthetic Engine Oil (5L)', 'Oil Filter'], total: 8000, paymentMethod: 'mpesa' },
  { id: 2, customerId: 2, date: '2024-04-28', items: ['Brake Pads (Front)', 'Brake Fluid'], total: 5000, paymentMethod: 'cash' },
  { id: 3, customerId: 3, date: '2024-04-25', items: ['Spark Plugs (Set of 4)', 'Air Filter'], total: 5000, paymentMethod: 'credit' },
  { id: 4, customerId: 4, date: '2024-04-20', items: ['Shock Absorber (Front)', 'Shock Absorber (Rear)'], total: 16300, paymentMethod: 'mpesa' },
  { id: 5, customerId: 5, date: '2024-04-15', items: ['Battery (12V 60Ah)', 'Alternator'], total: 19000, paymentMethod: 'credit' },
];

// Helper functions for data management
export const getLowStockItems = (inventory: InventoryItem[], threshold: number = 5) => {
  return inventory.filter(item => item.stock <= threshold);
};

export const getCustomerById = (customers: Customer[], id: number) => {
  return customers.find(customer => customer.id === id);
};

export const getInventoryByCategory = (inventory: InventoryItem[], category: string) => {
  return inventory.filter(item => item.category === category);
};

export const calculateTotalInventoryValue = (inventory: InventoryItem[]) => {
  return inventory.reduce((total, item) => total + (item.price * item.stock), 0);
};

export const calculateTotalUnitsInStock = (inventory: InventoryItem[]) => {
  return inventory.reduce((total, item) => total + item.stock, 0);
};
