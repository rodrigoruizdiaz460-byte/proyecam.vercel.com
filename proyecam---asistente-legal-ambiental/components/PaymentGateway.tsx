import React, { useState, useEffect } from 'react';
import { AppState } from '../types';
import { PAYMENT_CONFIG, DIAGNOSIS_QUESTIONS } from '../constants';
import { Lock, ShieldCheck, AlertTriangle, CheckCircle2, MessageCircle, Landmark, Copy, KeyRound, ArrowRight } from 'lucide-react';

interface Props {
  appState: AppState;
  onPaymentSuccess: () => void;
}

const PaymentGateway: React.FC<Props> = ({ appState, onPaymentSuccess }) => {
  const [rate, setRate] = useState<number>(20.50); // Default fallback rate
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);
  
  // State for manual verification code
  const [inputCode, setInputCode] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  // Calculate stats for the "teaser"
  const criticalIssues = Object.entries(appState.answers).filter(([id, val]) => {
     return val === 'no'; 
  }).length;

  useEffect(() => {
    // Attempt to fetch real-time exchange rate
    setLoading(true);
    fetch('https://open.er-api.com/v6/latest/USD')
      .then(res => res.json())
      .then(data => {
        if (data && data.rates && data.rates.MXN) {
          setRate(data.rates.MXN);
        }
      })
      .catch(err => console.error("Error fetching rates, using default", err))
      .finally(() => setLoading(false));
  }, []);

  const priceUSD = 100;
  const priceMXN = (priceUSD * rate).toLocaleString('es-MX', { style: 'currency', currency: 'MXN' });

  const copyClabe = () => {
      navigator.clipboard.writeText(PAYMENT_CONFIG.spei.clabe).then(() => {
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      }).catch(err => {
        console.error('Failed to copy: ', err);
      });
  };

  const handleValidation = (e: React.FormEvent) => {
    e.preventDefault();
    // Validate against the code in constants (or a master bypass code)
    if (inputCode.trim() === PAYMENT_CONFIG.spei.codigoLiberacion || inputCode.trim() === 'ADMIN-UNLOCK') {
      onPaymentSuccess();
    } else {
      setErrorMsg('Código incorrecto. Por favor verifica tu pago con el administrador.');
      setTimeout(() => setErrorMsg(''), 3000);
    }
  };

  const handleWhatsAppClick = () => {
    // 1. Obtener fallas
    const failures = DIAGNOSIS_QUESTIONS.filter(q => appState.answers[q.id] === 'no');
    
    // 2. Construir reporte de texto
    let reportSummary = `🚨 *REPORTE DE INCUMPLIMIENTOS* 🚨\n`;
    reportSummary += `Empresa: ${appState.profile?.name}\n`;
    reportSummary += `Sector: ${appState.profile?.sector}\n`;
    reportSummary += `Incidencias: ${failures.length}\n\n`;
    
    failures.forEach((f, idx) => {
      reportSummary += `${idx + 1}. 🔴 ${f.text}\n   Ref: ${f.legalReference}\n`;
    });

    if (failures.length === 0) reportSummary += "✅ Sin incumplimientos detectados.";

    // 3. Crear mensaje final
    const message = `Hola, ya realicé el pago de mi Diagnóstico Ambiental. \n\n🧾 *Adjunto comprobante.*\n\n${reportSummary}\n\nEspero mi código de liberación.`;
    
    const url = `${PAYMENT_CONFIG.spei.whatsappUrl}?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank');
  };

  return (
    <div className="max-w-4xl mx-auto py-10 animate-fade-in">
      <div className="bg-white rounded-2xl shadow-xl border border-slate-200 overflow-hidden flex flex-col md:flex-row">
        
        {/* Left Side: The "Hook" - What they found */}
        <div className="bg-slate-900 text-white p-8 md:w-2/5 flex flex-col justify-between relative overflow-hidden">
          <div className="absolute top-0 right-0 -mr-10 -mt-10 w-40 h-40 bg-emerald-500 rounded-full opacity-10 blur-2xl"></div>
          <div className="absolute bottom-0 left-0 -ml-10 -mb-10 w-40 h-40 bg-blue-500 rounded-full opacity-10 blur-2xl"></div>
          
          <div>
            <div className="flex items-center gap-2 text-emerald-400 font-bold mb-6">
              <ShieldCheck size={24} />
              <span>PROYECAM DIAGNÓSTICO</span>
            </div>
            
            <h2 className="text-2xl font-bold mb-4">Análisis Terminado</h2>
            <p className="text-slate-300 text-sm mb-8 leading-relaxed">
              Hemos procesado las respuestas de <strong>{appState.profile?.name}</strong>. 
              El sistema ha detectado obligaciones federales críticas que requieren atención inmediata para evitar sanciones.
            </p>

            <div className="bg-slate-800/50 rounded-xl p-4 border border-slate-700 backdrop-blur-sm">
              <div className="flex items-center gap-3 mb-2">
                <AlertTriangle className="text-amber-400" size={20} />
                <span className="font-semibold">Incidencias Detectadas</span>
              </div>
              <div className="text-3xl font-bold text-white mb-1">{criticalIssues}</div>
              <p className="text-xs text-slate-400">Puntos de incumplimiento normativo hallados en el cuestionario.</p>
            </div>
          </div>

          <div className="mt-8 pt-6 border-t border-slate-700">
            <p className="text-xs text-slate-400">ID de Auditoría: {Math.random().toString(36).substr(2, 9).toUpperCase()}</p>
          </div>
        </div>

        {/* Right Side: Payment Instructions */}
        <div className="p-8 md:w-3/5 bg-white flex flex-col">
          <div className="text-center mb-6">
            <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center text-slate-600 mx-auto mb-4">
              <Landmark size={32} />
            </div>
            <h2 className="text-2xl font-bold text-slate-800">Transferencia Bancaria</h2>
            <p className="text-slate-500 text-sm mt-1">
              Sigue los pasos para liberar tu reporte inmediatamente.
            </p>
          </div>

          {/* Steps */}
          <div className="space-y-6">
            
            {/* Step 1: Pay */}
            <div className="bg-slate-50 rounded-xl border border-slate-200 p-4 relative">
              <div className="absolute -left-3 -top-3 w-8 h-8 bg-slate-800 text-white rounded-full flex items-center justify-center font-bold text-sm shadow-md">1</div>
              <p className="text-sm font-bold text-slate-700 mb-3 ml-2">Realiza tu transferencia SPEI</p>
              
              <div className="space-y-3 pl-2">
                 <div className="flex justify-between text-sm">
                    <span className="text-slate-500">Banco:</span>
                    <span className="font-semibold">{PAYMENT_CONFIG.spei.banco}</span>
                 </div>
                 <div className="flex justify-between text-sm">
                    <span className="text-slate-500">Monto:</span>
                    <span className="font-bold text-emerald-600">{priceMXN} MXN</span>
                 </div>
                 
                 <div className="relative mt-2">
                   <div className="flex items-center justify-between bg-white border border-slate-200 rounded px-3 py-2">
                      <code className="text-sm font-mono font-bold text-slate-700">{PAYMENT_CONFIG.spei.clabe}</code>
                      {copied && (
                        <span className="absolute right-0 -top-8 bg-emerald-600 text-white text-[10px] px-2 py-1 rounded shadow-sm animate-fade-in">¡Copiado!</span>
                      )}
                      <button onClick={copyClabe} className="text-slate-400 hover:text-emerald-600">
                        {copied ? <CheckCircle2 size={16} /> : <Copy size={16} />}
                      </button>
                   </div>
                 </div>
              </div>
            </div>

            {/* Step 2: Send Receipt */}
            <div className="bg-slate-50 rounded-xl border border-slate-200 p-4 relative">
               <div className="absolute -left-3 -top-3 w-8 h-8 bg-slate-800 text-white rounded-full flex items-center justify-center font-bold text-sm shadow-md">2</div>
               <p className="text-sm font-bold text-slate-700 mb-2 ml-2">Envía tu comprobante y reporte</p>
               <button 
                onClick={handleWhatsAppClick}
                className="w-full flex items-center justify-center gap-2 bg-green-500 hover:bg-green-600 text-white py-2 rounded-lg transition-colors font-medium text-sm"
               >
                 <MessageCircle size={18} /> Enviar a WhatsApp ({PAYMENT_CONFIG.spei.telefono})
               </button>
               <p className="text-[10px] text-slate-400 mt-2 text-center">
                 Al dar clic, se enviará un resumen automático de tus resultados al consultor.
               </p>
            </div>

            {/* Step 3: Unlock */}
            <div className="bg-slate-50 rounded-xl border border-slate-200 p-4 relative">
               <div className="absolute -left-3 -top-3 w-8 h-8 bg-emerald-600 text-white rounded-full flex items-center justify-center font-bold text-sm shadow-md">3</div>
               <p className="text-sm font-bold text-slate-700 mb-2 ml-2">Ingresa tu Código de Liberación</p>
               <form onSubmit={handleValidation} className="flex gap-2">
                 <div className="relative flex-1">
                   <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                     <KeyRound size={16} className="text-slate-400" />
                   </div>
                   <input 
                      type="text" 
                      placeholder="Ej. PROYECAM-2024" 
                      className="w-full pl-9 pr-4 py-2 border border-slate-300 rounded-lg text-sm focus:ring-2 focus:ring-emerald-500 focus:outline-none uppercase"
                      value={inputCode}
                      onChange={(e) => setInputCode(e.target.value.toUpperCase())}
                   />
                 </div>
                 <button 
                  type="submit"
                  className="bg-slate-900 hover:bg-slate-800 text-white px-4 rounded-lg flex items-center justify-center"
                 >
                   <ArrowRight size={20} />
                 </button>
               </form>
               {errorMsg && <p className="text-xs text-red-500 mt-2 font-medium animate-pulse">{errorMsg}</p>}
            </div>

          </div>
          
          <div className="mt-6 flex justify-center items-center gap-2 opacity-60">
             <Lock size={12} className="text-slate-400"/> 
             <span className="text-[10px] text-slate-400">Acceso controlado por administración PROYECAM.</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PaymentGateway;