'use client';

import { usePathname } from 'next/navigation';
import Navbar from '@/components/Navbar/Navbar';

export default function ClientLayout({ children }) {
  const pathname = usePathname();
  const showNavbar = pathname !== '/';

  return (
    <>
      {showNavbar && <Navbar />}
      {children}
    </>
  );
}
