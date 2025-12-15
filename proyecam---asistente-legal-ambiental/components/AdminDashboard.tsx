import React, { useState } from 'react';
import { AppState } from '../types';
import { DIAGNOSIS_QUESTIONS } from '../constants';
import { Users, Search, FileText, AlertTriangle, CheckCircle, Clock, Lock } from 'lucide-react';

interface Props {
  appState: AppState;
}

const AdminDashboard: React.FC<Props> = ({ appState }) => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [password, setPassword] = useState('');

  // Simulación de "Otros clientes" (Datos Mock para visualización)
  const MOCK_CLIENTS = [
    { name: 'Constructora del Valle', sector: 'Construcción', score: 45, status: 'paid', date: 'Hace 2 horas' },
    { name: 'Químicos del Norte', sector: 'Química', score: 82, status: 'pending', date: 'Ayer' },
    { name: 'Automotriz Express', sector: 'Automotriz', score: 60, status: 'paid', date: 'Hace 3 días' }
  ];

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === 'admin123') { // Contraseña simple para demo
      setIsAuthenticated(true);
    } else {
      alert('Contraseña incorrecta');
    }
  };

  const calculateFailures = () => {
    return DIAGNOSIS_QUESTIONS.filter(q => appState.answers[q.id] === 'no');
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center animate-fade-in">
        <div className="bg-white p-8 rounded-2xl shadow-lg border border-slate-200 max-w-md w-full text-center">
          <div className="w-16 h-16 bg-slate-900 rounded-full flex items-center justify-center text-white mx-auto mb-4">
            <Lock size={32} />
          </div>
          <h2 className="text-2xl font-bold text-slate-800 mb-2">Acceso Administrativo</h2>
          <p className="text-slate-500 mb-6 text-sm">Ingresa tus credenciales para ver reportes de clientes.</p>
          <form onSubmit={handleLogin} className="space-y-4">
            <input 
              type="password" 
              placeholder="Contraseña (admin123)" 
              className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:outline-none"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
            <button type="submit" className="w-full bg-slate-900 hover:bg-slate-800 text-white font-bold py-2 rounded-lg transition-colors">
              Ingresar
            </button>
          </form>
        </div>
      </div>
    );
  }

  const failures = calculateFailures();

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-3xl font-bold text-slate-800">Panel de Consultor</h2>
          <p className="text-slate-500">Gestión de diagnósticos y clientes</p>
        </div>
        <div className="bg-emerald-100 text-emerald-800 px-4 py-2 rounded-lg font-medium text-sm flex items-center gap-2">
           <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></div>
           Sistema Activo
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
          <div className="flex items-center gap-3 mb-2">
            <Users className="text-blue-500" size={20} />
            <span className="text-sm font-medium text-slate-500">Clientes Totales</span>
          </div>
          <p className="text-2xl font-bold text-slate-800">{MOCK_CLIENTS.length + 1}</p>
        </div>
        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
          <div className="flex items-center gap-3 mb-2">
            <AlertTriangle className="text-red-500" size={20} />
            <span className="text-sm font-medium text-slate-500">Riesgo Alto</span>
          </div>
          <p className="text-2xl font-bold text-slate-800">2</p>
        </div>
        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
           <div className="flex items-center gap-3 mb-2">
            <FileText className="text-amber-500" size={20} />
            <span className="text-sm font-medium text-slate-500">Reportes Generados</span>
          </div>
          <p className="text-2xl font-bold text-slate-800">14</p>
        </div>
        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
           <div className="flex items-center gap-3 mb-2">
            <CheckCircle className="text-emerald-500" size={20} />
            <span className="text-sm font-medium text-slate-500">Ingresos (Mes)</span>
          </div>
          <p className="text-2xl font-bold text-slate-800">$4,200 USD</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Client List (Left Column) */}
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden lg:col-span-2">
          <div className="p-6 border-b border-slate-100 flex justify-between items-center">
             <h3 className="font-bold text-slate-800">Clientes Recientes</h3>
             <div className="relative">
               <input type="text" placeholder="Buscar..." className="pl-8 pr-4 py-1 text-sm border border-slate-200 rounded-lg focus:outline-none" />
               <Search size={14} className="absolute left-2.5 top-2 text-slate-400" />
             </div>
          </div>
          
          <table className="w-full text-sm text-left">
            <thead className="bg-slate-50 text-slate-500 font-medium">
              <tr>
                <th className="px-6 py-3">Empresa</th>
                <th className="px-6 py-3">Sector</th>
                <th className="px-6 py-3">Score</th>
                <th className="px-6 py-3">Estado</th>
                <th className="px-6 py-3"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {/* CURRENT LIVE USER */}
              <tr className="bg-emerald-50/50">
                <td className="px-6 py-4 font-medium text-slate-900">
                  {appState.profile?.name || 'Cliente Actual (Sin Datos)'} 
                  <span className="ml-2 px-1.5 py-0.5 bg-blue-100 text-blue-700 text-[10px] rounded uppercase font-bold">Live</span>
                </td>
                <td className="px-6 py-4 text-slate-600">{appState.profile?.sector || '-'}</td>
                <td className="px-6 py-4">
                  {appState.isDiagnosisComplete ? (
                    <span className="font-bold text-red-500">{failures.length} fallas</span>
                  ) : (
                    <span className="text-slate-400">Incompleto</span>
                  )}
                </td>
                <td className="px-6 py-4">
                  {appState.hasPaid ? (
                    <span className="inline-flex items-center gap-1 text-emerald-600 font-medium">
                      <CheckCircle size={14} /> Pagado
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1 text-amber-600 font-medium">
                      <Clock size={14} /> Pendiente
                    </span>
                  )}
                </td>
                <td className="px-6 py-4">
                  <button className="text-emerald-600 font-medium hover:underline">Ver Detalle</button>
                </td>
              </tr>

              {/* MOCK CLIENTS */}
              {MOCK_CLIENTS.map((client, idx) => (
                <tr key={idx} className="hover:bg-slate-50">
                  <td className="px-6 py-4 font-medium text-slate-900">{client.name}</td>
                  <td className="px-6 py-4 text-slate-600">{client.sector}</td>
                  <td className="px-6 py-4">
                    <span className={`font-bold ${client.score < 60 ? 'text-red-500' : 'text-emerald-500'}`}>{client.score}%</span>
                  </td>
                  <td className="px-6 py-4">
                    {client.status === 'paid' ? (
                       <span className="inline-flex items-center gap-1 text-slate-500">
                        <CheckCircle size={14} className="text-slate-400" /> Pagado
                      </span>
                    ) : (
                       <span className="inline-flex items-center gap-1 text-slate-400">
                        <Clock size={14} /> Pendiente
                      </span>
                    )}
                  </td>
                  <td className="px-6 py-4">
                    <button className="text-slate-400 hover:text-slate-600">Ver Detalle</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Detail Panel (Right Column - Shows details of "Live" User) */}
        <div className="bg-slate-900 text-white rounded-2xl p-6 shadow-xl h-fit">
          <h3 className="text-lg font-bold text-white mb-1">Auditoría Técnica</h3>
          <p className="text-slate-400 text-xs mb-6">Detalle del cliente actual ({appState.profile?.name || 'N/A'})</p>

          {!appState.isDiagnosisComplete ? (
             <div className="text-center py-10 text-slate-500 text-sm">
               No hay datos de diagnóstico completados.
             </div>
          ) : (
            <div className="space-y-4 max-h-[500px] overflow-y-auto pr-2 custom-scrollbar">
               {failures.length === 0 ? (
                 <div className="p-4 bg-emerald-500/20 rounded-lg border border-emerald-500/50">
                   <p className="text-emerald-300 font-bold flex items-center gap-2"><CheckCircle size={18}/> Cumplimiento Total</p>
                 </div>
               ) : (
                 failures.map((f, i) => (
                   <div key={i} className="p-3 bg-white/5 rounded-lg border border-white/10 hover:border-red-500/50 transition-colors">
                     <div className="flex justify-between items-start mb-1">
                        <span className="text-[10px] text-red-400 font-bold uppercase tracking-wider">Incumplimiento Crítico</span>
                        <span className="text-[10px] text-slate-500">{f.id.toUpperCase()}</span>
                     </div>
                     <p className="text-sm text-slate-200 mb-2 leading-snug">{f.text}</p>
                     <p className="text-[10px] text-slate-400 font-mono bg-black/30 px-2 py-1 rounded inline-block">
                        Ref: {f.legalReference}
                     </p>
                   </div>
                 ))
               )}
            </div>
          )}

          <div className="mt-6 pt-4 border-t border-slate-700">
            <button className="w-full bg-emerald-600 hover:bg-emerald-700 text-white py-2 rounded-lg font-medium text-sm transition-colors">
              Generar Propuesta Comercial
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;