// /app/super-admin/layout.jsx
'use client'

import ClientLayout from "@/components/Clientlayout"; // This includes Navbar/Sidebar etc.

export default function SuperAdminLayout({ children }) {
  return <ClientLayout>{children}</ClientLayout>;
}
