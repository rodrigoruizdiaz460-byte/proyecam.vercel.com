import React, { useState } from 'react';
import { CompanyProfile, Answer, AppState } from '../types';
import { DIAGNOSIS_QUESTIONS, SECTORS } from '../constants';
import { ArrowRight, Check, AlertTriangle } from 'lucide-react';

interface DiagnosisWizardProps {
  appState: AppState;
  setAppState: React.Dispatch<React.SetStateAction<AppState>>;
  onComplete: () => void;
}

const DiagnosisWizard: React.FC<DiagnosisWizardProps> = ({ appState, setAppState, onComplete }) => {
  const [step, setStep] = useState<'profile' | 'questions'>('profile');
  const [localProfile, setLocalProfile] = useState<CompanyProfile>(appState.profile || {
    name: '',
    sector: SECTORS[0],
    location: '',
    size: 'small',
    highRiskActivities: false
  });

  const handleProfileSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setAppState(prev => ({ ...prev, profile: localProfile }));
    setStep('questions');
  };

  const handleAnswer = (questionId: string, value: Answer['value']) => {
    setAppState(prev => ({
      ...prev,
      answers: {
        ...prev.answers,
        [questionId]: value
      }
    }));
  };

  const isQuestionsComplete = () => {
    return DIAGNOSIS_QUESTIONS.every(q => appState.answers[q.id] !== undefined);
  };

  const finishDiagnosis = () => {
    setAppState(prev => ({ ...prev, isDiagnosisComplete: true }));
    onComplete();
  };

  if (step === 'profile') {
    return (
      <div className="max-w-2xl mx-auto bg-white rounded-2xl shadow-sm border border-slate-200 p-8">
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-slate-800 mb-2">1. Perfil de la Empresa</h2>
          <p className="text-slate-500">
            Para generar tu "Traje a la Medida" legal, necesitamos conocer los datos básicos de tu operación.
          </p>
        </div>

        <form onSubmit={handleProfileSubmit} className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Nombre de la Empresa</label>
            <input 
              required
              type="text" 
              className="w-full border border-slate-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-emerald-500 focus:outline-none"
              value={localProfile.name}
              onChange={e => setLocalProfile({...localProfile, name: e.target.value})}
              placeholder="Ej. Industrias del Norte S.A. de C.V."
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Sector Industrial</label>
              <select 
                className="w-full border border-slate-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-emerald-500 focus:outline-none"
                value={localProfile.sector}
                onChange={e => setLocalProfile({...localProfile, sector: e.target.value})}
              >
                {SECTORS.map(s => <option key={s} value={s}>{s}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Tamaño</label>
              <select 
                className="w-full border border-slate-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-emerald-500 focus:outline-none"
                value={localProfile.size}
                onChange={e => setLocalProfile({...localProfile, size: e.target.value as any})}
              >
                <option value="micro">Micro (0-10)</option>
                <option value="small">Pequeña (11-50)</option>
                <option value="medium">Mediana (51-250)</option>
                <option value="large">Grande (250+)</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Ubicación (Estado/Municipio)</label>
            <input 
              required
              type="text" 
              className="w-full border border-slate-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-emerald-500 focus:outline-none"
              value={localProfile.location}
              onChange={e => setLocalProfile({...localProfile, location: e.target.value})}
              placeholder="Ej. Monterrey, Nuevo León"
            />
          </div>

          <div className="flex items-center gap-3 p-4 bg-amber-50 rounded-lg border border-amber-100">
             <input 
                type="checkbox"
                id="highRisk"
                className="w-5 h-5 text-emerald-600 rounded focus:ring-emerald-500"
                checked={localProfile.highRiskActivities}
                onChange={e => setLocalProfile({...localProfile, highRiskActivities: e.target.checked})}
             />
             <label htmlFor="highRisk" className="text-sm text-amber-900 font-medium cursor-pointer">
               ¿Maneja residuos peligrosos o actividades altamente riesgosas?
             </label>
          </div>

          <button 
            type="submit"
            className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-semibold py-3 px-6 rounded-lg transition-colors flex items-center justify-center gap-2"
          >
            Continuar al Diagnóstico <ArrowRight size={20} />
          </button>
        </form>
      </div>
    );
  }

  // Question Step
  const answeredCount = Object.keys(appState.answers).length;
  const progress = (answeredCount / DIAGNOSIS_QUESTIONS.length) * 100;

  return (
    <div className="max-w-4xl mx-auto">
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-slate-800 mb-2">2. Autodiagnóstico de Cumplimiento</h2>
        <p className="text-slate-500">
          Responde con honestidad. Las respuestas "No" generarán automáticamente tu Plan de Acción (PAL).
        </p>
        
        {/* Progress Bar */}
        <div className="mt-6 w-full bg-slate-200 rounded-full h-2.5">
          <div className="bg-emerald-600 h-2.5 rounded-full transition-all duration-500" style={{ width: `${progress}%` }}></div>
        </div>
        <div className="text-right text-sm text-slate-500 mt-1">{Math.round(progress)}% completado</div>
      </div>

      <div className="space-y-6">
        {DIAGNOSIS_QUESTIONS.map((q, idx) => {
          const currentAnswer = appState.answers[q.id];
          return (
            <div key={q.id} className="bg-white p-6 rounded-xl shadow-sm border border-slate-100 transition-all hover:shadow-md">
              <div className="flex items-start justify-between gap-4 mb-4">
                <div className="flex gap-3">
                  <span className="flex-shrink-0 w-8 h-8 bg-emerald-100 text-emerald-800 rounded-full flex items-center justify-center font-bold text-sm">
                    {idx + 1}
                  </span>
                  <div>
                    <h3 className="text-lg font-medium text-slate-800">{q.text}</h3>
                    <p className="text-xs text-slate-400 mt-1 font-mono">{q.legalReference}</p>
                  </div>
                </div>
                {q.criticality === 'high' && (
                  <span className="bg-red-100 text-red-700 text-xs px-2 py-1 rounded-full font-semibold flex items-center gap-1">
                    <AlertTriangle size={12} /> Crítico
                  </span>
                )}
              </div>

              <div className="flex gap-3 pl-11">
                <button
                  onClick={() => handleAnswer(q.id, 'yes')}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors border ${
                    currentAnswer === 'yes' ? 'bg-emerald-600 text-white border-emerald-600' : 'bg-white text-slate-600 border-slate-200 hover:border-emerald-500'
                  }`}
                >
                  Sí, cumplo
                </button>
                <button
                  onClick={() => handleAnswer(q.id, 'no')}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors border ${
                    currentAnswer === 'no' ? 'bg-red-500 text-white border-red-500' : 'bg-white text-slate-600 border-slate-200 hover:border-red-400'
                  }`}
                >
                  No / No sé
                </button>
                <button
                  onClick={() => handleAnswer(q.id, 'na')}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors border ${
                    currentAnswer === 'na' ? 'bg-slate-500 text-white border-slate-500' : 'bg-white text-slate-600 border-slate-200 hover:border-slate-400'
                  }`}
                >
                  No Aplica
                </button>
              </div>
            </div>
          );
        })}
      </div>

      <div className="mt-10 flex justify-end pb-12">
        <button
          onClick={finishDiagnosis}
          disabled={!isQuestionsComplete()}
          className={`
            flex items-center gap-2 px-8 py-4 rounded-xl font-bold text-lg shadow-lg
            ${isQuestionsComplete() 
              ? 'bg-emerald-600 text-white hover:bg-emerald-700 transform hover:-translate-y-1 transition-all' 
              : 'bg-slate-200 text-slate-400 cursor-not-allowed'}
          `}
        >
          {isQuestionsComplete() ? 'Generar Resultados' : 'Responde todo para continuar'}
          {isQuestionsComplete() && <Check size={24} />}
        </button>
      </div>
    </div>
  );
};

export default DiagnosisWizard;