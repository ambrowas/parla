
import React, { useState } from 'react';
import { 
  Users, 
  LayoutDashboard, 
  Building2, 
  Briefcase,
  Calendar,
  BookOpen,
  Settings, 
  Bell, 
  Menu, 
  X, 
  ChevronRight
} from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';

interface LayoutProps {
  children: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const location = useLocation();

  const navItems = [
    { name: 'Inicio', path: '/', icon: LayoutDashboard },
    { name: 'Parlamentarios', path: '/members', icon: Users },
    { name: 'Comisiones', path: '/committees', icon: Building2 },
    { name: 'Calendario', path: '/calendar', icon: Calendar },
    { name: 'Administración', path: '/administration', icon: Briefcase },
    { name: 'Legislación', path: '/legislation', icon: BookOpen },
  ];

  return (
    <div className="flex h-screen bg-slate-50 overflow-hidden">
      {/* Sidebar */}
      <aside className={`${isSidebarOpen ? 'w-64' : 'w-20'} bg-emerald-900 text-white transition-all duration-300 flex flex-col shadow-2xl`}>
        <div className="p-6 flex items-center justify-between">
          <div className="flex items-center gap-3 overflow-hidden">
            <div className="bg-white p-2 rounded-lg shrink-0">
              <img src="/eg-emblem.svg" className="w-8 h-8 object-contain" alt="Logo EG" />
            </div>
            {isSidebarOpen && <span className="font-bold text-xl tracking-tight">PARLA</span>}
          </div>
          <button onClick={() => setIsSidebarOpen(!isSidebarOpen)} className="md:hidden">
            <X size={24} />
          </button>
        </div>

        <nav className="flex-1 px-4 mt-4 space-y-2">
          {navItems.map((item) => {
            const isActive = location.pathname === item.path;
            const Icon = item.icon;
            return (
              <Link
                key={item.path}
                to={item.path}
                className={`flex items-center gap-4 p-3 rounded-xl transition-all duration-200 group ${
                  isActive 
                  ? 'bg-white/10 text-white' 
                  : 'text-emerald-100 hover:bg-white/5 hover:text-white'
                }`}
              >
                <Icon size={22} className={`${isActive ? 'text-blue-400' : 'text-emerald-300'}`} />
                {isSidebarOpen && <span className="font-medium">{item.name}</span>}
                {!isSidebarOpen && (
                   <div className="absolute left-full ml-2 px-2 py-1 bg-gray-800 text-white text-xs rounded opacity-0 group-hover:opacity-100 transition-opacity z-50 whitespace-nowrap">
                     {item.name}
                   </div>
                )}
              </Link>
            );
          })}
        </nav>

        <div className="p-4 border-t border-emerald-800">
           <div className={`flex items-center gap-3 p-2 rounded-lg ${isSidebarOpen ? '' : 'justify-center'}`}>
              <div className="w-10 h-10 rounded-full bg-blue-500 flex items-center justify-center font-bold text-lg">A</div>
              {isSidebarOpen && (
                <div>
                  <p className="text-sm font-semibold truncate">Admin Usuario</p>
                  <p className="text-xs text-emerald-300">Sede Malabo</p>
                </div>
              )}
           </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-8 shrink-0">
          <div></div>
          
          <div className="flex items-center gap-6">
            <button className="relative text-slate-500 hover:text-emerald-600 transition-colors">
              <Bell size={20} />
              <span className="absolute -top-1 -right-1 w-2 h-2 bg-red-500 rounded-full"></span>
            </button>
            <button className="text-slate-500 hover:text-emerald-600 transition-colors">
              <Settings size={20} />
            </button>
          </div>
        </header>

        {/* Viewport */}
        <div className="flex-1 overflow-y-auto p-8">
          {children}
        </div>
      </main>
    </div>
  );
};

export default Layout;
