'use client';

import { useState } from 'react';
import { Search, Plus, ChevronRight, X, Loader2 } from 'lucide-react';
import { useCustomer } from '@/src/contexts/CustomerContext';
import { MOCK_PURCHASES } from '@/src/data/mockData';
import { Customer } from '@/src/data/mockData';

interface Purchase {
  id: number;
  date: string;
  items: string[];
  total: number;
}

export default function CustomerManagement() {
  const { customers, updateCustomer, settleDebt } = useCustomer();
  const [purchases] = useState(MOCK_PURCHASES);

  const [newCustomer, setNewCustomer] = useState({
    fullName: '',
    mpesaNumber: '',
    idNumber: ''
  });

  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCustomer, setSelectedCustomer] = useState<Customer | null>(null);
  const [showPurchaseHistory, setShowPurchaseHistory] = useState(false);
  const [showNewCustomerModal, setShowNewCustomerModal] = useState(false);
  const [showCreditOnly, setShowCreditOnly] = useState(false);
  const [showSettleDebtModal, setShowSettleDebtModal] = useState(false);
  const [amountPaid, setAmountPaid] = useState('');
  const [successMessage, setSuccessMessage] = useState('');
  const [isProcessingPayment, setIsProcessingPayment] = useState(false);

  const filteredCustomers = customers.filter(customer => {
    const matchesSearch = customer.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          customer.phone.includes(searchTerm);
    const matchesCredit = !showCreditOnly || customer.balance > 0;
    return matchesSearch && matchesCredit;
  });

  const customersWithCredit = customers.filter(customer => customer.balance > 0);

  const handleViewAllCredit = () => {
    setShowCreditOnly(true);
  };

  const handleClearFilter = () => {
    setShowCreditOnly(false);
  };

  const handleSettleDebt = () => {
    setShowSettleDebtModal(true);
    setAmountPaid('');
    setSuccessMessage('');
  };

  const handleConfirmPayment = async () => {
    if (!selectedCustomer || !amountPaid || parseFloat(amountPaid) <= 0) {
      return;
    }

    const paymentAmount = parseFloat(amountPaid);
    setIsProcessingPayment(true);

    // 6-Second Simulation: 2.5 seconds processing + 1.5 seconds reading time
    setTimeout(() => {
      // Use global settleDebt function
      settleDebt(selectedCustomer.id, paymentAmount);

      // Create ledger transaction entry (simulated)
      const ledgerEntry = {
        id: `TXN${Date.now()}`,
        customerId: selectedCustomer.id,
        customerName: selectedCustomer.name,
        date: new Date().toISOString(),
        description: `Debt Settlement: ${selectedCustomer.name}`,
        paymentMethod: 'cash' as const,
        amount: paymentAmount
      };

      // Show success message with proper typography
      setSuccessMessage(`Payment of <span class="font-sora">Ksh. ${paymentAmount.toLocaleString()}</span> confirmed. Ledger updated.`);
      
      setIsProcessingPayment(false);

      // Auto-close modal 1.5 seconds after success message
      setTimeout(() => {
        setShowSettleDebtModal(false);
        setAmountPaid('');
        setSuccessMessage('');
      }, 1500);

    }, 2500); // 2.5 seconds processing time
  };

  
  const getCreditBalanceColor = (balance: number) => {
    if (balance > 0) return 'text-yellow-600'; // Gold (#D4AF37) equivalent
    if (balance < 0) return 'text-red-600';
    return 'text-nutmeg';
  };

  return (
    <div className="min-h-screen bg-terracotta-gradient p-8">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-3xl font-bold font-montserrat mb-8 text-nutmeg">Customer Management</h1>
        
        {/* Search Bar */}
        <div className="mb-6">
          <div className="relative max-w-md">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-nutmeg/60" size={20} />
            <input
              type="text"
              placeholder="Search by name or phone..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-nutmeg/20 rounded-lg font-montserrat focus:outline-none focus:border-nutmeg/40"
            />
          </div>
        </div>

        {/* Add New Customer Button */}
        <div className="mb-6">
          <button
            onClick={() => setShowNewCustomerModal(true)}
            className="bg-nutmeg text-white px-4 py-2 rounded-lg font-montserrat hover:bg-nutmeg-800 transition-colors flex items-center space-x-2"
          >
            <Plus size={16} />
            <span>Add New Customer</span>
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Customer Directory - Main View (2 columns) */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-lg shadow-sm border border-nutmeg/20 p-6">
              <h2 className="text-xl font-semibold font-montserrat mb-6 text-nutmeg">Customer Directory</h2>
              
              {/* Table Headers */}
              <div className="grid grid-cols-4 gap-4 pb-3 border-b border-nutmeg/20 mb-4">
                <div className="font-semibold font-montserrat text-nutmeg">Name</div>
                <div className="font-semibold font-montserrat text-nutmeg">Phone (M-Pesa)</div>
                <div className="font-semibold font-montserrat text-nutmeg">Total Spent (Ksh.)</div>
                <div className="font-semibold font-montserrat text-nutmeg">Credit Balance (Ksh.)</div>
              </div>

              {/* Customer Rows */}
              <div className="space-y-2">
                {filteredCustomers.map((customer) => (
                  <div
                    key={customer.id}
                    onClick={() => setSelectedCustomer(customer)}
                    className="grid grid-cols-4 gap-4 p-3 border border-nutmeg/10 rounded-lg hover:bg-nutmeg/5 cursor-pointer transition-colors"
                  >
                    <div className="font-medium font-montserrat text-nutmeg">{customer.name}</div>
                    <div className="font-sora text-nutmeg">{customer.phone}</div>
                    <div className="font-sora text-nutmeg">Ksh. {customer.totalPurchases.toLocaleString()}</div>
                    <div className={`font-sora font-semibold ${getCreditBalanceColor(customer.balance)}`}>
                      Ksh. {customer.balance.toLocaleString()}
                    </div>
                  </div>
                ))}
              </div>
              
              {/* Filter Indicator */}
              {showCreditOnly && (
                <div className="mt-4 p-3 bg-nutmeg/10 rounded-lg border border-nutmeg/20 flex items-center justify-between">
                  <span className="font-montserrat text-nutmeg">Showing only customers with outstanding credit</span>
                  <button
                    onClick={handleClearFilter}
                    className="text-nutmeg hover:text-nutmeg-800 font-montserrat text-sm underline"
                  >
                    Clear filter
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Purchase History Side Panel */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg shadow-sm border border-nutmeg/20 p-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-xl font-semibold font-montserrat text-nutmeg">Purchase History</h2>
                {selectedCustomer && (
                  <button
                    onClick={() => setShowPurchaseHistory(!showPurchaseHistory)}
                    className="text-nutmeg hover:text-nutmeg-800 transition-colors"
                  >
                    <ChevronRight
                      size={20}
                      className={`transform transition-transform ${showPurchaseHistory ? 'rotate-90' : ''}`}
                    />
                  </button>
                )}
              </div>

              {/* Success Message */}
              {successMessage && (
                <div className="mb-4 p-3 bg-green-50 border border-green-200 rounded-lg">
                  <p className="font-montserrat text-green-800 text-sm">{successMessage}</p>
                </div>
              )}

              {/* Selected Customer Info */}
              {selectedCustomer && (
                <div className="mb-6 p-4 bg-nutmeg/10 rounded-lg border border-nutmeg/20">
                  <h3 className="font-semibold font-montserrat text-nutmeg mb-2">{selectedCustomer.name}</h3>
                  <div className="space-y-1 text-sm">
                    <div className="font-montserrat text-nutmeg">Phone: <span className="font-sora">{selectedCustomer.phone}</span></div>
                    <div className="font-montserrat text-nutmeg">Credit Balance: <span className={`font-sora font-semibold ${getCreditBalanceColor(selectedCustomer.balance)}`}>Ksh. {selectedCustomer.balance.toLocaleString()}</span></div>
                  </div>
                  
                  {/* Settle Debt Button */}
                  {selectedCustomer.balance > 0 && (
                    <button
                      onClick={handleSettleDebt}
                      className="w-full mt-4 bg-nutmeg text-white px-4 py-2 rounded-lg font-montserrat hover:bg-nutmeg-800 transition-colors"
                    >
                      Settle Debt
                    </button>
                  )}
                </div>
              )}

              {/* Purchase History Content */}
              {selectedCustomer && showPurchaseHistory && (
                <div className="space-y-3">
                  <h4 className="font-medium font-montserrat text-nutmeg mb-3">Last 3 Purchases</h4>
                  {purchases.slice(0, 3).map((purchase) => (
                    <div key={purchase.id} className="p-3 border border-nutmeg/10 rounded-lg">
                      <div className="font-montserrat text-nutmeg text-sm mb-1">{purchase.date}</div>
                      <div className="space-y-1">
                        {purchase.items.map((item, index) => (
                          <div key={index} className="font-montserrat text-nutmeg/80 text-sm">{item}</div>
                        ))}
                      </div>
                      <div className="mt-2 pt-2 border-t border-nutmeg/10">
                        <div className="flex justify-between">
                          <span className="font-montserrat text-nutmeg">Total:</span>
                          <span className="font-sora font-semibold text-nutmeg">Ksh. {purchase.total}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Credit Analytics Card */}
            <div className="bg-white rounded-lg shadow-sm border border-nutmeg/20 p-6 mt-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold font-montserrat text-nutmeg">Customers with Credit</h3>
              </div>
              <div className="text-center mb-4">
                <div className="text-3xl font-bold font-sora text-nutmeg mb-2">{customersWithCredit.length}</div>
                <div className="text-sm font-montserrat text-nutmeg/80">outstanding credit accounts</div>
              </div>
              <button
                onClick={handleViewAllCredit}
                className="w-full bg-nutmeg text-white px-4 py-2 rounded-lg font-montserrat hover:bg-nutmeg-800 transition-colors flex items-center justify-center space-x-2"
              >
                <span>View All</span>
              </button>
            </div>
          </div>
        </div>

        {/* New Customer Modal */}
        {showNewCustomerModal && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
            <div className="bg-white rounded-lg shadow-xl border border-nutmeg/20 p-6 w-full max-w-md mx-4">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-xl font-semibold font-montserrat text-nutmeg">Add New Customer</h2>
                <button
                  onClick={() => setShowNewCustomerModal(false)}
                  className="text-nutmeg hover:text-nutmeg-800 transition-colors"
                >
                  <X size={20} />
                </button>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium font-montserrat mb-2 text-nutmeg">Full Name</label>
                  <input
                    type="text"
                    value={newCustomer.fullName}
                    onChange={(e) => setNewCustomer({...newCustomer, fullName: e.target.value})}
                    placeholder="Enter full name"
                    className="w-full px-4 py-2 border border-nutmeg/20 rounded-lg font-montserrat focus:outline-none focus:border-nutmeg/40"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium font-montserrat mb-2 text-nutmeg">M-Pesa Number</label>
                  <input
                    type="tel"
                    value={newCustomer.mpesaNumber}
                    onChange={(e) => setNewCustomer({...newCustomer, mpesaNumber: e.target.value})}
                    placeholder="+254 XXX XXX XXX"
                    className="w-full px-4 py-2 border border-nutmeg/20 rounded-lg font-montserrat focus:outline-none focus:border-nutmeg/40"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium font-montserrat mb-2 text-nutmeg">ID/Registration Number</label>
                  <input
                    type="text"
                    value={newCustomer.idNumber}
                    onChange={(e) => setNewCustomer({...newCustomer, idNumber: e.target.value})}
                    placeholder="Enter ID or registration number"
                    className="w-full px-4 py-2 border border-nutmeg/20 rounded-lg font-montserrat focus:outline-none focus:border-nutmeg/40"
                  />
                  </div>
              </div>

              <div className="flex justify-end space-x-3 mt-6">
                <button
                  onClick={() => setShowNewCustomerModal(false)}
                  className="px-4 py-2 border border-nutmeg/20 rounded-lg font-montserrat text-nutmeg hover:bg-nutmeg/10 transition-colors"
                >
                  Cancel
                </button>
                <button
                  className="bg-nutmeg text-white px-4 py-2 rounded-lg font-montserrat hover:bg-nutmeg-800 transition-colors"
                >
                  Add Customer
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Debt Settlement Modal */}
        {showSettleDebtModal && selectedCustomer && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
            <div className="bg-white rounded-lg shadow-xl border border-nutmeg/20 p-6 w-full max-w-md mx-4">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-xl font-semibold font-montserrat text-nutmeg">Settle Debt</h2>
                <button
                  onClick={() => setShowSettleDebtModal(false)}
                  className="text-nutmeg hover:text-nutmeg-800 transition-colors"
                >
                  <X size={20} />
                </button>
              </div>

              <div className="mb-4">
                <div className="font-montserrat text-nutmeg mb-2">
                  Customer: <span className="font-semibold">{selectedCustomer.name}</span>
                </div>
                <div className="font-montserrat text-nutmeg">
                  Outstanding Balance: <span className="font-sora font-semibold text-gold">Ksh. {selectedCustomer.balance.toLocaleString()}</span>
                </div>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium font-montserrat mb-2 text-nutmeg">Amount Paid</label>
                  <input
                    type="number"
                    value={amountPaid}
                    onChange={(e) => setAmountPaid(e.target.value)}
                    placeholder="Enter amount paid"
                    min="0"
                    max={Math.abs(selectedCustomer.balance)}
                    className="w-full px-4 py-2 border border-nutmeg/20 rounded-lg font-montserrat focus:outline-none focus:border-nutmeg/40"
                  />
                </div>
              </div>

              {/* Success Message Banner */}
              {successMessage && (
                <div className="mt-4 p-3 bg-green-50 border border-green-200 rounded-lg">
                  <div className="font-montserrat text-green-800" dangerouslySetInnerHTML={{ __html: successMessage }} />
                </div>
              )}

              <div className="flex justify-end space-x-3 mt-6">
                <button
                  onClick={() => setShowSettleDebtModal(false)}
                  className="px-4 py-2 border border-nutmeg/20 rounded-lg font-montserrat text-nutmeg hover:bg-nutmeg/10 transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={handleConfirmPayment}
                  disabled={isProcessingPayment}
                  className={`px-4 py-2 rounded-lg font-montserrat transition-colors ${
                    isProcessingPayment
                      ? 'bg-nutmeg/50 text-white cursor-not-allowed'
                      : 'bg-nutmeg text-white hover:bg-nutmeg-800'
                  }`}
                >
                  {isProcessingPayment ? (
                    <>
                      <Loader2 className="animate-spin mr-2" size={16} />
                      Verifying Payment...
                    </>
                  ) : (
                    'Confirm Payment'
                  )}
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
