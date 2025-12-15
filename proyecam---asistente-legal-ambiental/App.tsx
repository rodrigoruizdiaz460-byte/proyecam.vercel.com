import React, { useState } from 'react';
import { Page, AppState } from './types';
import Sidebar from './components/Sidebar';
import DiagnosisWizard from './components/DiagnosisWizard';
import ComplianceDashboard from './components/ComplianceDashboard';
import AiConsultant from './components/AiConsultant';
import PaymentGateway from './components/PaymentGateway';
import AdminDashboard from './components/AdminDashboard'; // Import new component
import { Upload, Video } from 'lucide-react';

const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<Page>(Page.HOME);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  
  const [appState, setAppState] = useState<AppState>({
    profile: null,
    answers: {},
    isDiagnosisComplete: false,
    hasPaid: false 
  });

  const handleDiagnosisComplete = () => {
    setCurrentPage(Page.DASHBOARD);
  };

  const handlePaymentSuccess = () => {
    setAppState(prev => ({ ...prev, hasPaid: true }));
  };

  const renderContent = () => {
    switch (currentPage) {
      case Page.HOME:
        return (
          <div className="max-w-4xl mx-auto text-center pt-10">
            <h1 className="text-4xl md:text-5xl font-extrabold text-slate-800 mb-6">
              Domina tus <span className="text-emerald-600">Obligaciones Ambientales</span>
            </h1>
            <p className="text-lg text-slate-600 mb-10 max-w-2xl mx-auto leading-relaxed">
              Prepara a tu empresa para una auditoría en 30 días, sin morir en el intento legal. 
              Usa nuestro asistente <strong>PROYECAM</strong> para diagnosticar tu situación y generar tu plan de acción.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button 
                onClick={() => setCurrentPage(Page.DIAGNOSIS)}
                className="px-8 py-4 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl font-bold text-lg shadow-lg transition-all transform hover:-translate-y-1"
              >
                {appState.isDiagnosisComplete ? 'Ver Resultados' : 'Iniciar Diagnóstico Gratuito'}
              </button>
              <button 
                 onClick={() => setCurrentPage(Page.ASSISTANT)}
                 className="px-8 py-4 bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 rounded-xl font-bold text-lg shadow-sm transition-all"
              >
                Consultar IA
              </button>
            </div>

            <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8 text-left">
              <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center text-blue-600 mb-4">
                  <span className="font-bold text-xl">80%</span>
                </div>
                <h3 className="font-bold text-slate-800 mb-2">Automatizado</h3>
                <p className="text-sm text-slate-500">El sistema hace el trabajo pesado: cuestionarios inteligentes y detección de obligaciones.</p>
              </div>
              <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
                 <div className="w-12 h-12 bg-amber-100 rounded-lg flex items-center justify-center text-amber-600 mb-4">
                  <span className="font-bold text-xl">PAL</span>
                </div>
                <h3 className="font-bold text-slate-800 mb-2">Plan de Acción</h3>
                <p className="text-sm text-slate-500">Genera automáticamente tareas claras para cumplir con la normativa federal.</p>
              </div>
              <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
                 <div className="w-12 h-12 bg-emerald-100 rounded-lg flex items-center justify-center text-emerald-600 mb-4">
                  <Video size={24} />
                </div>
                <h3 className="font-bold text-slate-800 mb-2">Asesoría Humana</h3>
                <p className="text-sm text-slate-500">Valida tu diagnóstico con expertos a través de videollamadas integradas.</p>
              </div>
            </div>
          </div>
        );
      
      case Page.DIAGNOSIS:
        return <DiagnosisWizard appState={appState} setAppState={setAppState} onComplete={handleDiagnosisComplete} />;
      
      case Page.DASHBOARD:
        if (!appState.isDiagnosisComplete) {
          return (
             <div className="text-center py-20">
                <p className="text-slate-500 mb-4">No has completado el diagnóstico.</p>
                <button onClick={() => setCurrentPage(Page.DIAGNOSIS)} className="text-emerald-600 underline font-semibold">Ir al cuestionario</button>
             </div>
          )
        }
        
        // CHECK PAYMENT STATUS
        if (!appState.hasPaid) {
          return <PaymentGateway appState={appState} onPaymentSuccess={handlePaymentSuccess} />;
        }

        return <ComplianceDashboard appState={appState} />;
      
      case Page.ASSISTANT:
        return <AiConsultant appState={appState} />;
      
      case Page.DOCUMENTS:
        return (
          <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-8 text-center min-h-[400px] flex flex-col items-center justify-center">
            <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center text-slate-400 mb-4">
              <Upload size={32} />
            </div>
            <h2 className="text-2xl font-bold text-slate-800 mb-2">Gestión Documental</h2>
            <p className="text-slate-500 max-w-md mx-auto mb-6">
              Sube aquí tus permisos, licencias (LAU) y manifiestos. El sistema organizará tus carpetas para una auditoría rápida.
            </p>
            <button className="px-6 py-3 bg-emerald-600 text-white rounded-lg font-medium hover:bg-emerald-700 transition-colors">
              Subir Archivo
            </button>
          </div>
        );

      case Page.ADMIN:
        return <AdminDashboard appState={appState} />;
        
      default:
        return null;
    }
  };

  return (
    <div className="flex min-h-screen bg-slate-50 font-sans">
      <Sidebar 
        currentPage={currentPage} 
        onNavigate={setCurrentPage} 
        isMobileOpen={isMobileOpen}
        setIsMobileOpen={setIsMobileOpen}
      />
      
      <main className="flex-1 p-4 md:p-8 lg:p-10 transition-all duration-300 flex flex-col">
        <div className="max-w-6xl mx-auto flex-1 w-full">
          {renderContent()}
        </div>

        {/* Public Footer */}
        <footer className="mt-12 py-6 border-t border-slate-200 text-center text-slate-400 text-xs">
          <p className="mb-2">&copy; {new Date().getFullYear()} PROYECAM Consultoría Ambiental. Todos los derechos reservados.</p>
          <p className="max-w-2xl mx-auto opacity-70">
            Aviso Legal: Esta aplicación utiliza inteligencia artificial para fines informativos y de diagnóstico preliminar. 
            Los resultados no sustituyen el dictamen legal de un perito certificado ni constituyen una garantía ante autoridades (PROFEPA/ASEA/CONAGUA).
          </p>
        </footer>
      </main>
    </div>
  );
};

export default App;