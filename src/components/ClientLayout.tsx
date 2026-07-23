'use client'

import React, { useState } from 'react';
import { usePathname } from 'next/navigation';
import { LanguageProvider } from '@/context/LanguageContext';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import ContactPopover from '@/components/ContactPopover';
import WhatsAppButton from '@/components/WhatsAppButton';

export default function ClientLayout({ children }: { children: React.ReactNode }) {
  const [isContactOpen, setIsContactOpen] = useState(false);
  const pathname = usePathname();
  const isHome = pathname === '/';

  return (
    <LanguageProvider>
      <Header onOpenContact={() => setIsContactOpen(true)} />
      <main className="flex-grow">
        {children}
      </main>
      <Footer />
      <ContactPopover isOpen={isContactOpen} onClose={() => setIsContactOpen(false)} />
      <WhatsAppButton />
    </LanguageProvider>
  );
}
