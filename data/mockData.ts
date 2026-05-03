export interface Customer {
  id: number;
  name: string;
  phone: string;
  email: string;
  address: string;
  balance: number;
  totalPurchases: number;
  lastPurchase: string;
  status: 'active' | 'inactive' | 'suspended';
}

export interface InventoryItem {
  id: number;
  name: string;
  price: number;
  stock: number;
  category: 'engine-parts' | 'brakes' | 'fluids' | 'filters' | 'electrical';
  supplier: string;
  supplierPhone: string;
}

export const MOCK_CUSTOMERS: Customer[] = [
  {
    id: 1,
    name: 'John Kamau',
    phone: '+254 712 345 678',
    email: 'john.kamau@email.com',
    address: '123 Thika Road, Nairobi',
    balance: -1500,
    totalPurchases: 45000,
    lastPurchase: '2024-01-15',
    status: 'active'
  },
  {
    id: 2,
    name: 'Mary Wanjiru',
    phone: '+254 734 567 890',
    email: 'mary.wanjiru@email.com',
    address: '456 Mombasa Road, Nairobi',
    balance: 0,
    totalPurchases: 28000,
    lastPurchase: '2024-01-14',
    status: 'active'
  },
  {
    id: 3,
    name: 'David Ochieng',
    phone: '+254 745 678 901',
    email: 'david.ochieng@email.com',
    address: '789 Ngong Road, Nairobi',
    balance: -3200,
    totalPurchases: 62000,
    lastPurchase: '2024-01-13',
    status: 'active'
  },
  {
    id: 4,
    name: 'Grace Mutiso',
    phone: '+254 756 789 012',
    email: 'grace.mutiso@email.com',
    address: '321 Waiyaki Way, Nairobi',
    balance: 500,
    totalPurchases: 15000,
    lastPurchase: '2024-01-12',
    status: 'active'
  },
  {
    id: 5,
    name: 'Samuel Njoroge',
    phone: '+254 767 890 123',
    email: 'samuel.njoroge@email.com',
    address: '654 Langata Road, Nairobi',
    balance: -800,
    totalPurchases: 38000,
    lastPurchase: '2024-01-11',
    status: 'active'
  },
  {
    id: 6,
    name: 'Fatma Ali',
    phone: '+254 778 901 234',
    email: 'fatma.ali@email.com',
    address: '987 Uhuru Highway, Nairobi',
    balance: -2100,
    totalPurchases: 73000,
    lastPurchase: '2024-01-10',
    status: 'active'
  },
  {
    id: 7,
    name: 'Peter Muriuki',
    phone: '+254 789 012 345',
    email: 'peter.muriuki@email.com',
    address: '456 Jogoo Road, Nairobi',
    balance: 1200,
    totalPurchases: 22000,
    lastPurchase: '2024-01-09',
    status: 'active'
  },
  {
    id: 8,
    name: 'Esther Njoki',
    phone: '+254 701 234 567',
    email: 'esther.njoki@email.com',
    address: '789 Riverside Drive, Nairobi',
    balance: -4500,
    totalPurchases: 95000,
    lastPurchase: '2024-01-08',
    status: 'active'
  },
  {
    id: 9,
    name: 'James Karanja',
    phone: '+254 723 456 789',
    email: 'james.karanja@email.com',
    address: '321 Kiambu Road, Nairobi',
    balance: 300,
    totalPurchases: 18000,
    lastPurchase: '2024-01-07',
    status: 'active'
  },
  {
    id: 10,
    name: 'Lucy Wairimu',
    phone: '+254 734 567 890',
    email: 'lucy.wairimu@email.com',
    address: '654 Limuru Road, Nairobi',
    balance: -1800,
    totalPurchases: 52000,
    lastPurchase: '2024-01-06',
    status: 'active'
  },
  {
    id: 11,
    name: 'Michael Odhiambo',
    phone: '+254 745 678 901',
    email: 'michael.odhiambo@email.com',
    address: '987 Outer Ring Road, Nairobi',
    balance: 800,
    totalPurchases: 35000,
    lastPurchase: '2024-01-05',
    status: 'active'
  },
  {
    id: 12,
    name: 'Sarah Chebet',
    phone: '+254 756 789 012',
    email: 'sarah.chebet@email.com',
    address: '456 Kasarani, Nairobi',
    balance: -2800,
    totalPurchases: 68000,
    lastPurchase: '2024-01-04',
    status: 'active'
  },
  {
    id: 13,
    name: 'Daniel Kiplagat',
    phone: '+254 767 890 123',
    email: 'daniel.kiplagat@email.com',
    address: '789 Embakasi, Nairobi',
    balance: 1500,
    totalPurchases: 41000,
    lastPurchase: '2024-01-03',
    status: 'active'
  },
  {
    id: 14,
    name: 'Rebecca Achieng',
    phone: '+254 778 901 234',
    email: 'rebecca.achieng@email.com',
    address: '321 Kibera, Nairobi',
    balance: -900,
    totalPurchases: 29000,
    lastPurchase: '2024-01-02',
    status: 'active'
  },
  {
    id: 15,
    name: 'Joseph Mwangi',
    phone: '+254 789 012 345',
    email: 'joseph.mwangi@email.com',
    address: '654 Karen, Nairobi',
    balance: 2200,
    totalPurchases: 55000,
    lastPurchase: '2024-01-01',
    status: 'active'
  },
  {
    id: 16,
    name: 'Ann Wanjiku',
    phone: '+254 701 234 567',
    email: 'ann.wanjiku@email.com',
    address: '987 Runda, Nairobi',
    balance: -3500,
    totalPurchases: 87000,
    lastPurchase: '2023-12-31',
    status: 'active'
  },
  {
    id: 17,
    name: 'Paul Kamau',
    phone: '+254 723 456 789',
    email: 'paul.kamau@email.com',
    address: '456 Lavington, Nairobi',
    balance: 600,
    totalPurchases: 33000,
    lastPurchase: '2023-12-30',
    status: 'active'
  },
  {
    id: 18,
    name: 'Miriam Njeri',
    phone: '+254 734 567 890',
    email: 'miriam.njeri@email.com',
    address: '789 Westlands, Nairobi',
    balance: -1200,
    totalPurchases: 47000,
    lastPurchase: '2023-12-29',
    status: 'active'
  }
];

export function getCustomerById(id: number): Customer | undefined {
  return MOCK_CUSTOMERS.find(customer => customer.id === id);
}

export function getCustomerByName(name: string): Customer | undefined {
  return MOCK_CUSTOMERS.find(customer => 
    customer.name.toLowerCase().includes(name.toLowerCase())
  );
}

export function getCustomerByPhone(phone: string): Customer | undefined {
  return MOCK_CUSTOMERS.find(customer => 
    customer.phone.includes(phone)
  );
}

export const MOCK_INVENTORY: InventoryItem[] = [
  // Engine Parts
  {
    id: 1,
    name: 'Toyota Camry Water Pump',
    price: 4500,
    stock: 8,
    category: 'engine-parts',
    supplier: 'Toyota Kenya',
    supplierPhone: '+254 722 123 456'
  },
  {
    id: 2,
    name: 'Nissan Altima Timing Belt',
    price: 2800,
    stock: 15,
    category: 'engine-parts',
    supplier: 'Nissan East Africa',
    supplierPhone: '+254 733 234 567'
  },
  {
    id: 3,
    name: 'BMW 3 Series Oil Pump',
    price: 12000,
    stock: 3,
    category: 'engine-parts',
    supplier: 'BMW Parts Kenya',
    supplierPhone: '+254 744 345 678'
  },
  {
    id: 4,
    name: 'Honda Civic Gasket Set',
    price: 3200,
    stock: 12,
    category: 'engine-parts',
    supplier: 'Honda Kenya',
    supplierPhone: '+254 755 456 789'
  },
  {
    id: 5,
    name: 'Ford Focus Fuel Injector',
    price: 5600,
    stock: 6,
    category: 'engine-parts',
    supplier: 'Ford Kenya',
    supplierPhone: '+254 766 567 890'
  },
  {
    id: 6,
    name: 'Mercedes C-Class Piston Rings',
    price: 8900,
    stock: 4,
    category: 'engine-parts',
    supplier: 'Mercedes Kenya',
    supplierPhone: '+254 777 678 901'
  },
  {
    id: 7,
    name: 'Volkswagen Golf Valve Cover',
    price: 3400,
    stock: 9,
    category: 'engine-parts',
    supplier: 'VW Kenya',
    supplierPhone: '+254 788 789 012'
  },
  
  // Brakes
  {
    id: 8,
    name: 'Toyota Camry Brake Pads',
    price: 3500,
    stock: 18,
    category: 'brakes',
    supplier: 'Brembo Kenya',
    supplierPhone: '+254 799 890 123'
  },
  {
    id: 9,
    name: 'Nissan Altima Brake Rotors',
    price: 6800,
    stock: 7,
    category: 'brakes',
    supplier: 'Brembo Kenya',
    supplierPhone: '+254 722 123 456'
  },
  {
    id: 10,
    name: 'BMW 3 Series Brake Calipers',
    price: 14500,
    stock: 2,
    category: 'brakes',
    supplier: 'BMW Parts Kenya',
    supplierPhone: '+254 733 234 567'
  },
  {
    id: 11,
    name: 'Honda Civic Brake Lines',
    price: 2200,
    stock: 14,
    category: 'brakes',
    supplier: 'Honda Kenya',
    supplierPhone: '+254 744 345 678'
  },
  {
    id: 12,
    name: 'Ford Focus Brake Fluid',
    price: 850,
    stock: 22,
    category: 'brakes',
    supplier: 'Ford Kenya',
    supplierPhone: '+254 755 456 789'
  },
  {
    id: 13,
    name: 'Mercedes C-Class ABS Sensor',
    price: 4200,
    stock: 5,
    category: 'brakes',
    supplier: 'Mercedes Kenya',
    supplierPhone: '+254 766 567 890'
  },
  
  // Filters
  {
    id: 14,
    name: 'NGK Oil Filter',
    price: 650,
    stock: 35,
    category: 'filters',
    supplier: 'NGK Kenya',
    supplierPhone: '+254 777 678 901'
  },
  {
    id: 15,
    name: 'Toyota Oil Filter',
    price: 550,
    stock: 28,
    category: 'filters',
    supplier: 'Toyota Kenya',
    supplierPhone: '+254 788 789 012'
  },
  {
    id: 16,
    name: 'Nissan Air Filter',
    price: 750,
    stock: 19,
    category: 'filters',
    supplier: 'Nissan East Africa',
    supplierPhone: '+254 799 890 123'
  },
  {
    id: 17,
    name: 'BMW Cabin Filter',
    price: 1200,
    stock: 11,
    category: 'filters',
    supplier: 'BMW Parts Kenya',
    supplierPhone: '+254 722 123 456'
  },
  {
    id: 18,
    name: 'Honda Fuel Filter',
    price: 950,
    stock: 16,
    category: 'filters',
    supplier: 'Honda Kenya',
    supplierPhone: '+254 733 234 567'
  },
  {
    id: 19,
    name: 'Ford Transmission Filter',
    price: 1800,
    stock: 8,
    category: 'filters',
    supplier: 'Ford Kenya',
    supplierPhone: '+254 744 345 678'
  },
  
  // Fluids
  {
    id: 20,
    name: 'Valvoline 5W-30 Engine Oil',
    price: 1200,
    stock: 42,
    category: 'fluids',
    supplier: 'Lubricants Ltd',
    supplierPhone: '+254 755 456 789'
  },
  {
    id: 21,
    name: 'Castrol 10W-40 Engine Oil',
    price: 1350,
    stock: 38,
    category: 'fluids',
    supplier: 'Lubricants Ltd',
    supplierPhone: '+254 766 567 890'
  },
  {
    id: 22,
    name: 'Toyota Coolant',
    price: 850,
    stock: 25,
    category: 'fluids',
    supplier: 'Toyota Kenya',
    supplierPhone: '+254 777 678 901'
  },
  {
    id: 23,
    name: 'Nissan Power Steering Fluid',
    price: 650,
    stock: 31,
    category: 'fluids',
    supplier: 'Nissan East Africa',
    supplierPhone: '+254 788 789 012'
  },
  {
    id: 24,
    name: 'BMW Brake Fluid',
    price: 950,
    stock: 18,
    category: 'fluids',
    supplier: 'BMW Parts Kenya',
    supplierPhone: '+254 799 890 123'
  },
  {
    id: 25,
    name: 'Honda Transmission Fluid',
    price: 1450,
    stock: 14,
    category: 'fluids',
    supplier: 'Honda Kenya',
    supplierPhone: '+254 722 123 456'
  },
  
  // Electrical
  {
    id: 26,
    name: 'NGK Spark Plugs',
    price: 450,
    stock: 48,
    category: 'electrical',
    supplier: 'NGK Kenya',
    supplierPhone: '+254 733 234 567'
  },
  {
    id: 27,
    name: 'Toyota Alternator',
    price: 8500,
    stock: 4,
    category: 'electrical',
    supplier: 'Toyota Kenya',
    supplierPhone: '+254 744 345 678'
  },
  {
    id: 28,
    name: 'Nissan Starter Motor',
    price: 7200,
    stock: 3,
    category: 'electrical',
    supplier: 'Nissan East Africa',
    supplierPhone: '+254 755 456 789'
  },
  {
    id: 29,
    name: 'BMW Battery',
    price: 12500,
    stock: 6,
    category: 'electrical',
    supplier: 'BMW Parts Kenya',
    supplierPhone: '+254 766 567 890'
  },
  {
    id: 30,
    name: 'Honda Headlight Bulb',
    price: 350,
    stock: 56,
    category: 'electrical',
    supplier: 'Honda Kenya',
    supplierPhone: '+254 777 678 901'
  },
  {
    id: 31,
    name: 'Ford Spark Plug Wires',
    price: 850,
    stock: 12,
    category: 'electrical',
    supplier: 'Ford Kenya',
    supplierPhone: '+254 788 789 012'
  },
  {
    id: 32,
    name: 'Mercedes Oxygen Sensor',
    price: 3200,
    stock: 7,
    category: 'electrical',
    supplier: 'Mercedes Kenya',
    supplierPhone: '+254 799 890 123'
  }
];

export function getLowStockItems(inventory: InventoryItem[], threshold: number = 5): InventoryItem[] {
  return inventory.filter(item => item.stock <= threshold);
}

export function calculateTotalInventoryValue(inventory: InventoryItem[]): number {
  return inventory.reduce((total, item) => total + (item.price * item.stock), 0);
}

export function calculateTotalUnitsInStock(inventory: InventoryItem[]): number {
  return inventory.reduce((total, item) => total + item.stock, 0);
}
