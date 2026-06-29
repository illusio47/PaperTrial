import React, { useState } from 'react';
import AdminSidebar from './AdminSidebar';
import AdminNavbar from './AdminNavbar';

export default function AdminLayout({ children }) {
  // Mobile responsive layout context controller
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-800 antialiased flex">
      
      {/* Structural Admin Navigation Layout Drawer Shell */}
      <AdminSidebar isOpen={sidebarOpen} setIsOpen={setSidebarOpen} />

      {/* Primary Dashboard Container (Offsets layout width dynamically to account for Fixed Sidebar bounds) */}
      <div className="flex flex-1 flex-col lg:pl-64 min-w-0 transition-all duration-300">
        
        {/* Embedded Dynamic Top Toolbar Context */}
        <AdminNavbar setIsOpen={setSidebarOpen} />

        {/* Dynamic Page Routing Insertion Vector Container Viewport */}
        <main className="flex-1 p-4 sm:p-6 lg:p-8 overflow-y-auto">
          <div className="max-w-7xl mx-auto animate-fadeIn">
            {children}
          </div>
        </main>
      </div>

    </div>
  );
}