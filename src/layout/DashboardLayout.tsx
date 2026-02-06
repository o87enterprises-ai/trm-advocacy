import React from 'react';
import { LayoutDashboard, MessageSquare, FileText, Calendar, CreditCard, Settings, LogOut } from 'lucide-react';

export const DashboardLayout = ({ children }: { children: React.ReactNode }) => {
  const menuItems = [
    { icon: <LayoutDashboard size={20}/>, label: 'Overview', active: true },
    { icon: <MessageSquare size={20}/>, label: 'Messages' },
    { icon: <FileText size={20}/>, label: 'Documents' },
    { icon: <Calendar size={20}/>, label: 'Meetings' },
    { icon: <CreditCard size={20}/>, label: 'Billing' },
  ];

  return (
    <div className="flex h-screen bg-trm-background">
      {/* Sidebar */}
      <aside className="w-64 bg-trm-primary text-white flex flex-col">
        <div className="p-6 border-b border-white/10">
          <span className="font-serif font-bold text-xl uppercase tracking-widest">TRM Portal</span>
        </div>
        <nav className="flex-1 p-4 space-y-2">
          {menuItems.map((item) => (
            <div key={item.label} className={`flex items-center gap-3 p-3 rounded-trm cursor-pointer trm-transition ${item.active ? 'bg-trm-accent text-trm-primary' : 'hover:bg-white/10'}`}>
              {item.icon}
              <span className="text-sm font-medium">{item.label}</span>
            </div>
          ))}
        </nav>
        <div className="p-4 border-t border-white/10">
          <div className="flex items-center gap-3 p-3 text-white/70 hover:text-white cursor-pointer">
            <LogOut size={20}/>
            <span className="text-sm">Sign Out</span>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto">
        <header className="h-16 bg-white border-b border-trm-border/20 flex items-center justify-between px-8">
          <h2 className="text-lg font-semibold text-trm-primary">Welcome back, Sarah</h2>
          <div className="flex items-center gap-4">
             <div className="w-8 h-8 rounded-full bg-trm-secondary/20 flex items-center justify-center text-trm-primary font-bold">S</div>
          </div>
        </header>
        <div className="p-8">
          {children}
        </div>
      </main>
    </div>
  );
};