'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { ChevronDown, Plus, Minus, Trash2, Smartphone, DollarSign, FileText, CheckCircle, Loader2 } from 'lucide-react';
import { useCart } from '@/contexts/CartContext';
import { useInventory } from '@/src/contexts/InventoryContext';
import { useCustomer } from '@/src/contexts/CustomerContext';
import { Customer } from '@/src/data/mockData';

export default function Checkout() {
  const { cart, updateQuantity, removeFromCart, getSubtotal, clearCart } = useCart();
  const { inventory, updateStock } = useInventory();
  const { customers, processCreditPurchase } = useCustomer();
  const router = useRouter();

  const [selectedCustomer, setSelectedCustomer] = useState<string>('');
  const [newCustomerName, setNewCustomerName] = useState<string>('');
  const [paymentMethod, setPaymentMethod] = useState<'mpesa' | 'cash' | 'credit'>('mpesa');
  const [phoneNumber, setPhoneNumber] = useState<string>('+254');
  const [creditReference, setCreditReference] = useState<string>('');
  const [successMessage, setSuccessMessage] = useState<string>('');
  const [isProcessing, setIsProcessing] = useState<boolean>(false);
  const [cashReceived, setCashReceived] = useState<string>('');
  
  // Payment flow states
  const [mpesaStage, setMpesaStage] = useState<'idle' | 'stk-sent' | 'pin-entry' | 'success'>('idle');
  const [creditStage, setCreditStage] = useState<'idle' | 'processing' | 'success'>('idle');
  const [transactionId, setTransactionId] = useState<string>('');
  const [paymentMessage, setPaymentMessage] = useState<string>('');
  const [isSendingPrompt, setIsSendingPrompt] = useState<boolean>(false);

  const handleCustomerChange = (value: string) => {
    if (value === 'add-new') {
      setSelectedCustomer('add-new');
      setNewCustomerName('');
    } else {
      setSelectedCustomer(value);
      setNewCustomerName('');
    }
  };

  // Calculate change for cash payments
  const getChange = () => {
    const total = getSubtotal() + (getSubtotal() * 0.16);
    const cash = parseFloat(cashReceived) || 0;
    return cash - total;
  };

  const getSelectedCustomerName = () => {
    // First check if there's a new customer name being entered
    if (newCustomerName && newCustomerName.trim()) return newCustomerName.trim();
    // If 'add-new' is selected but no name entered yet, return empty
    if (selectedCustomer === 'add-new') return '';
    // For existing customers, find the customer by ID
    if (selectedCustomer && selectedCustomer !== '') {
      const customer = customers.find(c => c.id.toString() === selectedCustomer);
      return customer?.name || '';
    }
    return '';
  };

  
  const processInventoryDeduction = () => {
    cart.forEach(cartItem => {
      const inventoryItem = inventory.find(item => item.id === cartItem.id);
      if (inventoryItem) {
        const newStock = Math.max(0, inventoryItem.stock - cartItem.quantity);
        updateStock(cartItem.id, newStock);
      }
    });
  };

  const generateTransactionId = () => {
    return 'TXN' + Math.random().toString(36).substr(2, 9).toUpperCase();
  };

  const handleMpesaPayment = async () => {
    // Stage 1: STK Push
    setIsSendingPrompt(true);
    setMpesaStage('stk-sent');
    setPaymentMessage(`STK Push Sent to ${phoneNumber}. Awaiting PIN entry.`);
    
    // Stage 2: PIN Entry simulation (3.5 seconds)
    setTimeout(() => {
      setMpesaStage('pin-entry');
      setPaymentMessage('Customer entering PIN...');
    }, 2500);
    
    // Stage 3: Transaction success
    setTimeout(() => {
      setMpesaStage('success');
      const transactionId = generateTransactionId();
      setTransactionId(transactionId);
      setPaymentMessage(`Payment successful! Transaction ID: ${transactionId}`);
      setIsSendingPrompt(false);
    }, 3500);
    
    // Corrected redirect logic
    setTimeout(() => {
      router.push('/operations');
    }, 6000); // 6 seconds total for processing + success feedback
  };

  const handleCreditPayment = async () => {
    setCreditStage('processing');
    setPaymentMessage('Authorizing credit purchase...');
    
    // Simulate credit authorization (2 seconds)
    setTimeout(() => {
      setCreditStage('success');
      const customerName = getSelectedCustomerName();
      const totalAmount = getTotal();
      
      // Process customer debt sync
      const customerId = parseInt(selectedCustomer);
      processCreditPurchase(customerId, totalAmount);
      
      // Process inventory deduction
      processInventoryDeduction();
      
      setPaymentMessage(`Credit Ledger Updated for ${customerName}`);
      
      // Redirect after 2 seconds
      setTimeout(() => {
        clearCart();
        router.push('/operations');
      }, 2000);
    }, 2000);
  };

  const handleCompleteOrder = async () => {
    if (cart.length === 0) return;
    
    try {
      setIsProcessing(true); // Start processing immediately for the overall flow
      
      if (paymentMethod === 'mpesa') {
        await handleMpesaPayment();
      } else if (paymentMethod === 'credit') {
        await handleCreditPayment();
      } else {
        // Cash payment logic
        processInventoryDeduction();
        setSuccessMessage(`Stock updated successfully. Order completed Ksh. ${getTotal().toLocaleString()}`);
        
        setTimeout(() => {
          clearCart();
          router.push('/operations');
        }, 2000);
      }
    } catch (error) {
      console.error('Checkout error:', error);
      setSuccessMessage('Error processing order. Please try again.');
    } finally {
      // Only set processing to false if it's not a success case (which handles its own redirect)
      if (paymentMethod === 'cash') {
        setIsProcessing(false);
      }
    }
  };

  const shouldShowCustomerConfirmation = () => {
    return paymentMethod === 'credit' && getSelectedCustomerName() !== '';
  };

  const shouldDisableCreditButton = () => {
    // Disable for credit if no customer selected
    if (paymentMethod === 'credit' && getSelectedCustomerName() === '') {
      return true;
    }
    // Disable for cash if insufficient amount received
    if (paymentMethod === 'cash' && (!cashReceived || parseFloat(cashReceived) < getSubtotal() + (getSubtotal() * 0.16))) {
      return true;
    }
    return false;
  };

  const handleCreditPurchase = () => {
    if (paymentMethod === 'credit' && getSelectedCustomerName()) {
      console.log('=== Credit Purchase Authorized ===');
      console.log('Customer Name:', getSelectedCustomerName());
      console.log('Credit Reference:', creditReference);
      console.log('===============================');
      // Here you would typically:
      // 1. Process the credit purchase
      // 2. Update business ledger
      // 3. Send confirmation to customer
      // 4. Redirect to success page
    }
  };

  const getButtonText = () => {
    if (paymentMethod === 'credit') return 'Authorize Credit Purchase';
    return 'Complete Order';
  };

  const getTax = () => getSubtotal() * 0.16; // 16% tax
  const getTotal = () => getSubtotal() + (getSubtotal() * 0.16);

  if (cart.length === 0) {
    return (
      <div className="min-h-screen bg-terracotta-gradient p-8">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-3xl font-bold font-montserrat mb-8 text-nutmeg">Checkout</h1>
          <div className="bg-white rounded-lg shadow-sm border border-nutmeg/20 p-8 text-center">
            <p className="text-lg font-montserrat text-nutmeg">Your cart is empty</p>
            <button 
              onClick={() => window.history.back()}
              className="mt-4 bg-nutmeg text-white px-6 py-2 rounded-lg font-montserrat hover:bg-nutmeg-800 transition-colors"
            >
              Back to Operations Hub
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-terracotta-gradient p-8">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-3xl font-bold font-montserrat mb-8 text-nutmeg">Checkout</h1>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Order Summary - Left Side */}
          <div className="bg-white rounded-lg shadow-sm border border-nutmeg/20 p-6">
            <h2 className="text-xl font-semibold font-montserrat mb-6 text-nutmeg">Order Summary</h2>
            
            {/* Customer Selection */}
            <div className="mb-6">
              <label className="block text-sm font-medium font-montserrat mb-2 text-nutmeg">Customer</label>
              <div className="relative">
                <select
                  value={selectedCustomer}
                  onChange={(e) => handleCustomerChange(e.target.value)}
                  className="w-full px-4 py-2 border border-nutmeg/20 rounded-lg font-montserrat appearance-none focus:outline-none focus:border-nutmeg/40 bg-white"
                >
                  <option value="">Select Customer</option>
                  <option value="add-new">Add New Member</option>
                  {customers.map(customer => (
                    <option key={customer.id} value={customer.id}>{customer.name}</option>
                  ))}
                </select>
                <ChevronDown className="absolute right-3 top-1/2 transform -translate-y-1/2 text-nutmeg/60 pointer-events-none" size={20} />
              </div>
              
              {/* Conditional New Customer Input */}
              {selectedCustomer === 'add-new' && (
                <input
                  type="text"
                  value={newCustomerName}
                  onChange={(e) => setNewCustomerName(e.target.value)}
                  placeholder="Enter new customer name"
                  className="w-full mt-3 px-4 py-2 border border-nutmeg/20 rounded-lg font-montserrat focus:outline-none focus:border-nutmeg/40"
                  autoFocus
                />
              )}
            </div>

            {/* Cart Items */}
            <div className="space-y-4 mb-6">
              {cart.map(item => (
                <div key={item.id} className="flex items-center justify-between p-4 border border-nutmeg/10 rounded-lg">
                  <div className="flex-1">
                    <h3 className="font-medium font-montserrat text-nutmeg">{item.name}</h3>
                    <p className="font-sora text-nutmeg">Ksh. {item.price}</p>
                  </div>
                  
                  <div className="flex items-center space-x-3">
                    {/* Quantity Controls */}
                    <div className="flex items-center space-x-2">
                      <button 
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        className="p-1 hover:bg-nutmeg/10 rounded transition-colors"
                        disabled={item.quantity <= 1}
                      >
                        <Minus size={16} className="text-nutmeg" />
                      </button>
                      <span className="font-sora text-nutmeg w-8 text-center">{item.quantity}</span>
                      <button 
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        className="p-1 hover:bg-nutmeg/10 rounded transition-colors"
                      >
                        <Plus size={16} className="text-nutmeg" />
                      </button>
                    </div>
                    
                    {/* Remove Button */}
                    <button 
                      onClick={() => removeFromCart(item.id)}
                      className="p-1 hover:bg-nutmeg/10 rounded transition-colors"
                    >
                      <Trash2 size={16} className="text-nutmeg" />
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* Order Totals */}
            <div className="border-t border-nutmeg/20 pt-4 space-y-2">
              <div className="flex justify-between">
                <span className="font-montserrat text-nutmeg">Subtotal</span>
                <span className="font-sora text-nutmeg">Ksh. {getSubtotal()}</span>
              </div>
              <div className="flex justify-between">
                <span className="font-montserrat text-nutmeg">Tax (16%)</span>
                <span className="font-sora text-nutmeg">Ksh. {getTax()}</span>
              </div>
              <div className="flex justify-between text-lg font-semibold border-t border-nutmeg/20 pt-2">
                <span className="font-montserrat text-nutmeg">Total</span>
                <span className="font-sora text-nutmeg">Ksh. {getTotal()}</span>
              </div>
            </div>
          </div>

          {/* Payment Section - Right Side */}
          <div className="bg-white rounded-lg shadow-sm border border-nutmeg/20 p-6">
            <h2 className="text-xl font-semibold font-montserrat mb-6 text-nutmeg">Payment</h2>
            
            {/* Payment Method Selection */}
            <div className="space-y-3 mb-6">
              <label className="flex items-center space-x-3 p-3 border border-nutmeg/20 rounded-lg cursor-pointer hover:bg-nutmeg/5">
                <input
                  type="radio"
                  value="mpesa"
                  checked={paymentMethod === 'mpesa'}
                  onChange={(e) => setPaymentMethod(e.target.value as 'mpesa' | 'cash' | 'credit')}
                  className="text-nutmeg focus:ring-nutmeg"
                />
                <Smartphone size={20} className="text-nutmeg" />
                <span className="font-montserrat text-nutmeg">M-Pesa</span>
              </label>
              
              <label className="flex items-center space-x-3 p-3 border border-nutmeg/20 rounded-lg cursor-pointer hover:bg-nutmeg/5">
                <input
                  type="radio"
                  value="cash"
                  checked={paymentMethod === 'cash'}
                  onChange={(e) => setPaymentMethod(e.target.value as 'mpesa' | 'cash' | 'credit')}
                  className="text-nutmeg focus:ring-nutmeg"
                />
                <DollarSign size={20} className="text-nutmeg" />
                <span className="font-montserrat text-nutmeg">Cash</span>
              </label>
              
              <label className="flex items-center space-x-3 p-3 border border-nutmeg/20 rounded-lg cursor-pointer hover:bg-nutmeg/5">
                <input
                  type="radio"
                  value="credit"
                  checked={paymentMethod === 'credit'}
                  onChange={(e) => setPaymentMethod(e.target.value as 'mpesa' | 'cash' | 'credit')}
                  className="text-nutmeg focus:ring-nutmeg"
                />
                <FileText size={20} className="text-nutmeg" />
                <span className="font-montserrat text-nutmeg">Credit</span>
              </label>
            </div>

            {/* Conditional Payment Fields */}
            <div className="mb-6">
              {paymentMethod === 'mpesa' && (
                <div>
                  <label className="block text-sm font-medium font-montserrat mb-2 text-nutmeg">Phone Number</label>
                  <input
                    type="text"
                    value={phoneNumber}
                    onChange={(e) => setPhoneNumber(e.target.value)}
                    placeholder="+254 XXX XXX XXX"
                    className="w-full px-4 py-2 border border-nutmeg/20 rounded-lg font-montserrat focus:outline-none focus:border-nutmeg/40"
                    disabled={mpesaStage !== 'idle'}
                    pattern="^(07\d{8}$|^254\d{9}$"
                  />
                  />
                  
                  {/* M-Pesa Payment Flow */}
                  {mpesaStage === 'idle' && (
                    <button 
                      onClick={handleMpesaPayment}
                      disabled={isSendingPrompt}
                      className="w-full mt-4 bg-nutmeg text-white px-4 py-3 rounded-lg font-montserrat hover:bg-nutmeg-800 transition-colors flex items-center justify-center space-x-2"
                    >
                      {isSendingPrompt ? (
                        <>
                          <Loader2 className="animate-spin" size={16} />
                          <span>Sending...</span>
                        </>
                      ) : (
                        <>
                          <FileText size={20} />
                          <span>Send Prompt to Phone</span>
                        </>
                      )}
                    </button>
                  )}
                  
                  {mpesaStage === 'stk-sent' && (
                    <div className="w-full mt-4 bg-nutmeg text-white px-4 py-3 rounded-lg font-montserrat flex items-center justify-center space-x-2">
                      <Loader2 className="animate-spin" size={16} />
                      <span>Please Wait...</span>
                    </div>
                  )}
                  
                  {mpesaStage === 'pin-entry' && (
                    <div className="w-full mt-4 bg-nutmeg text-white px-4 py-3 rounded-lg font-montserrat flex items-center justify-center space-x-2">
                      <Loader2 className="animate-spin" size={16} />
                      <span>Awaiting PIN Entry...</span>
                    </div>
                  )}
                  
                  {mpesaStage === 'success' && (
                    <div className="w-full mt-4 bg-green-600 text-white px-4 py-3 rounded-lg font-montserrat flex items-center justify-center space-x-2">
                      <CheckCircle size={16} />
                      <span>Transaction Successful</span>
                    </div>
                  )}
                  
                  {/* Payment Status Messages */}
                  {paymentMessage && paymentMethod === 'mpesa' && (
                    <div className="mt-4 p-3 bg-nutmeg/10 border border-nutmeg/20 rounded-lg">
                      <div className="font-montserrat text-nutmeg">
                        {paymentMessage}
                      </div>
                      {mpesaStage === 'stk-sent' && (
                        <div className="font-sora text-nutmeg/80 mt-1">
                          {phoneNumber}
                        </div>
                      )}
                      {mpesaStage === 'success' && transactionId && (
                        <div className="font-sora text-nutmeg/80 mt-1">
                          Transaction ID: {transactionId}
                        </div>
                      )}
                    </div>
                  )}
                </div>
              )}
              
              {paymentMethod === 'cash' && (
                <div>
                  <label className="block text-sm font-medium font-montserrat mb-2 text-nutmeg">Cash Received</label>
                  <input
                    type="number"
                    value={cashReceived}
                    onChange={(e) => setCashReceived(e.target.value)}
                    placeholder="Enter amount received"
                    className="w-full px-4 py-2 border border-nutmeg/20 rounded-lg font-montserrat focus:outline-none focus:border-nutmeg/40"
                  />
                  <div className="mt-2 text-sm font-montserrat text-nutmeg/80">
                    Change: Ksh. {getChange() >= 0 ? getChange().toLocaleString() : `-${Math.abs(getChange()).toLocaleString()}`}
                  </div>
                </div>
              )}
              
              {paymentMethod === 'credit' && (
                <div>
                  <label className="block text-sm font-medium font-montserrat mb-2 text-nutmeg">Credit Reference</label>
                  <input
                    type="text"
                    value={creditReference}
                    onChange={(e) => setCreditReference(e.target.value)}
                    placeholder="Enter credit account or reference number"
                    className="w-full px-4 py-2 border border-nutmeg/20 rounded-lg font-montserrat focus:outline-none focus:border-nutmeg/40"
                    disabled={creditStage !== 'idle'}
                  />
                  
                  {/* Customer Confirmation Line */}
                  {shouldShowCustomerConfirmation() && (
                    <div className="mt-4 p-3 bg-nutmeg/10 rounded-lg border border-nutmeg/20">
                      <span className="font-montserrat text-nutmeg">Customer: </span>
                      <span className="font-montserrat font-bold text-nutmeg">{getSelectedCustomerName()}</span>
                    </div>
                  )}
                  
                  {/* Credit Payment Flow */}
                  {creditStage === 'idle' && shouldShowCustomerConfirmation() && (
                    <button 
                      onClick={handleCreditPayment}
                      className="w-full mt-4 bg-nutmeg text-white px-4 py-3 rounded-lg font-montserrat hover:bg-nutmeg-800 transition-colors"
                    >
                      Authorize Credit Purchase
                    </button>
                  )}
                  
                  {creditStage === 'processing' && (
                    <div className="w-full mt-4 bg-nutmeg text-white px-4 py-3 rounded-lg font-montserrat flex items-center justify-center space-x-2">
                      <Loader2 className="animate-spin" size={16} />
                      <span>Please Wait...</span>
                    </div>
                  )}
                  
                  {creditStage === 'success' && (
                    <div className="w-full mt-4 bg-green-600 text-white px-4 py-3 rounded-lg font-montserrat flex items-center justify-center space-x-2">
                      <CheckCircle size={16} />
                      <span>Credit Authorized</span>
                    </div>
                  )}
                  
                  {/* Payment Status Messages */}
                  {paymentMessage && paymentMethod === 'credit' && (
                    <div className="mt-4 p-3 bg-nutmeg/10 border border-nutmeg/20 rounded-lg">
                      <div className="font-montserrat text-nutmeg">
                        {paymentMessage}
                      </div>
                    </div>
                  )}
                  
                  <div className="mt-3 text-sm font-montserrat text-nutmeg/80">
                    Reference will be used for credit account billing
                  </div>
                </div>
              )}
            </div>

            {/* Success Message */}
            {successMessage && (
              <div className="mb-4 p-4 bg-green-50 border border-green-200 rounded-lg flex items-center space-x-3">
                <CheckCircle className="text-green-600" size={20} />
                <span className="font-montserrat text-green-800">{successMessage}</span>
              </div>
            )}

            {/* Complete Order Button */}
            <div className="relative">
              {/* Show button only for cash payment or when payment methods are not in progress */}
              {(paymentMethod === 'cash' || (paymentMethod !== 'mpesa' && mpesaStage === 'idle' && creditStage === 'idle')) && (
                <button 
                  className={`w-full px-4 py-3 rounded-lg font-montserrat font-bold transition-colors ${
                    shouldDisableCreditButton() || isProcessing
                      ? 'bg-gray-300 text-gray-500 cursor-not-allowed' 
                      : 'bg-nutmeg text-white hover:bg-nutmeg-800'
                  }`}
                  onClick={handleCompleteOrder}
                  disabled={shouldDisableCreditButton() || isProcessing}
                  title={shouldDisableCreditButton() ? 'Please select a customer to authorize credit' : ''}
                >
                  {isProcessing ? 'Processing...' : getButtonText()}
                </button>
              )}
              
              {/* Tooltip for disabled button */}
              {shouldDisableCreditButton() && !isProcessing && paymentMethod !== 'mpesa' && mpesaStage === 'idle' && creditStage === 'idle' && (
                <div className="absolute -top-8 left-1/2 transform -translate-x-1/2 bg-gray-800 text-white text-xs px-2 py-1 rounded font-montserrat whitespace-nowrap z-10">
                  Please select a customer to authorize credit
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
