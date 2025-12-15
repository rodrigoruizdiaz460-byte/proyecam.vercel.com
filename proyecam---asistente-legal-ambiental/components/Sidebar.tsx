import React from 'react';
import { Page } from '../types';
import { 
  LayoutDashboard, 
  ClipboardCheck, 
  Bot, 
  FileText, 
  ShieldCheck,
  Menu,
  X,
  Lock
} from 'lucide-react';

interface SidebarProps {
  currentPage: Page;
  onNavigate: (page: Page) => void;
  isMobileOpen: boolean;
  setIsMobileOpen: (isOpen: boolean) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ currentPage, onNavigate, isMobileOpen, setIsMobileOpen }) => {
  
  const navItems = [
    { page: Page.HOME, label: 'Inicio', icon: ShieldCheck },
    { page: Page.DIAGNOSIS, label: 'Diagnóstico Legal', icon: ClipboardCheck },
    { page: Page.DASHBOARD, label: 'Panel de Cumplimiento', icon: LayoutDashboard },
    { page: Page.ASSISTANT, label: 'Asistente IA', icon: Bot },
    { page: Page.DOCUMENTS, label: 'Documentos', icon: FileText },
  ];

  const handleNav = (page: Page) => {
    onNavigate(page);
    setIsMobileOpen(false);
  };

  return (
    <>
      {/* Mobile Toggle Button */}
      <button 
        onClick={() => setIsMobileOpen(!isMobileOpen)}
        className="lg:hidden fixed top-4 left-4 z-50 p-2 bg-emerald-700 text-white rounded-md shadow-lg"
      >
        {isMobileOpen ? <X size={24} /> : <Menu size={24} />}
      </button>

      {/* Sidebar Container */}
      <div className={`
        fixed lg:static inset-y-0 left-0 z-40 w-64 bg-slate-900 text-slate-100 transform transition-transform duration-300 ease-in-out
        ${isMobileOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
        flex flex-col h-full shadow-xl
      `}>
        <div className="p-6 border-b border-slate-700 flex flex-col items-center justify-center gap-2">
          {/* LOGO DE PROYECAM */}
          <div className="w-full flex justify-center">
             <img src="/logo.png" alt="PROYECAM" className="h-20 w-auto object-contain" />
          </div>
          <p className="text-[10px] text-slate-400 tracking-widest uppercase">Consultoría Ambiental</p>
        </div>

        <nav className="flex-1 p-4 space-y-2">
          {navItems.map((item) => (
            <button
              key={item.page}
              onClick={() => handleNav(item.page)}
              className={`
                w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors
                ${currentPage === item.page 
                  ? 'bg-emerald-600 text-white shadow-md' 
                  : 'text-slate-300 hover:bg-slate-800 hover:text-white'}
              `}
            >
              <item.icon size={20} />
              <span className="font-medium">{item.label}</span>
            </button>
          ))}
        </nav>

        <div className="p-4 bg-slate-800 m-4 rounded-xl">
          <p className="text-xs text-slate-400 uppercase font-semibold mb-2">Plan Actual</p>
          <div className="flex justify-between items-center">
            <span className="font-bold text-emerald-400">Pro (Asesorado)</span>
            <span className="text-xs bg-emerald-900 text-emerald-300 px-2 py-1 rounded">Activo</span>
          </div>
          <p className="text-xs text-slate-400 mt-2">Próxima auditoría: 30 días</p>
        </div>

        {/* Admin Link at Bottom */}
        <div className="p-4 border-t border-slate-800">
           <button 
             onClick={() => handleNav(Page.ADMIN)}
             className={`w-full flex items-center gap-3 px-4 py-2 rounded-lg text-xs transition-colors ${
                currentPage === Page.ADMIN ? 'text-emerald-400 bg-slate-800' : 'text-slate-500 hover:text-slate-300'
             }`}
           >
             <Lock size={14} />
             <span>Acceso Consultores</span>
           </button>
        </div>
      </div>
      
      {/* Overlay for mobile */}
      {isMobileOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-30 lg:hidden"
          onClick={() => setIsMobileOpen(false)}
        />
      )}
    </>
  );
};

export default Sidebar;