import type { Metadata } from 'next';
import './globals.css';
import Sidebar from '@/components/ui/sidebar';
import { CartProvider } from '@/contexts/CartContext';
import { InventoryProvider } from '@/src/contexts/InventoryContext';
import { CustomerProvider } from '@/src/contexts/CustomerContext';
import { SettingsProvider } from '@/src/contexts/SettingsContext';
import { AuthProvider } from '@/src/contexts/AuthContext';
import AppProviders from '@/components/ui/AppProviders';

export const metadata: Metadata = {
  title: 'Melange POS',
  description: 'Point of Sale System for Melange',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </head>
      <body className="font-montserrat">
        <AppProviders>
          <AuthProvider>
            <SettingsProvider>
              <CartProvider>
                <InventoryProvider>
                  <CustomerProvider>
                    <div className="flex h-screen">
                      <Sidebar />
                      <main className="flex-1 ml-64 bg-terracotta-gradient">
                        {children}
                      </main>
                    </div>
                  </CustomerProvider>
                </InventoryProvider>
              </CartProvider>
            </SettingsProvider>
          </AuthProvider>
        </AppProviders>
      </body>
    </html>
  );
}
