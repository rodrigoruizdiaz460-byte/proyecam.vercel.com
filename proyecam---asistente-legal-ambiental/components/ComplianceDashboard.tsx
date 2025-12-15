import React from 'react';
import { AppState, ComplianceScore } from '../types';
import { DIAGNOSIS_QUESTIONS } from '../constants';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';
import { AlertCircle, CheckCircle2, FileText, ExternalLink, Calendar, Download } from 'lucide-react';

interface Props {
  appState: AppState;
}

const ComplianceDashboard: React.FC<Props> = ({ appState }) => {
  // Calculate Score
  const calculateScore = (): ComplianceScore => {
    let yes = 0;
    let no = 0;
    let na = 0;

    Object.values(appState.answers).forEach(val => {
      if (val === 'yes') yes++;
      if (val === 'no') no++;
      if (val === 'na') na++;
    });

    const totalApplicable = yes + no;
    const percentage = totalApplicable > 0 ? (yes / totalApplicable) * 100 : 0;
    
    let risk: 'low' | 'medium' | 'high' = 'low';
    if (percentage < 60) risk = 'high';
    else if (percentage < 90) risk = 'medium';

    return {
      totalQuestions: DIAGNOSIS_QUESTIONS.length,
      compliant: yes,
      nonCompliant: no,
      notApplicable: na,
      scorePercentage: Math.round(percentage),
      riskLevel: risk
    };
  };

  const score = calculateScore();

  // Traffic Light Color
  const getRiskColor = (level: string) => {
    switch (level) {
      case 'high': return 'bg-red-500';
      case 'medium': return 'bg-amber-400';
      default: return 'bg-emerald-500';
    }
  };

  const getRiskText = (level: string) => {
    switch (level) {
      case 'high': return 'Riesgo Alto de Clausura/Multa';
      case 'medium': return 'Riesgo Moderado - Requiere Atención';
      default: return 'Cumplimiento Adecuado';
    }
  };

  // Generate PAL (Plan de Acción Legal)
  const generatePAL = () => {
    return DIAGNOSIS_QUESTIONS.filter(q => appState.answers[q.id] === 'no').map(q => ({
      question: q,
      action: `Gestionar ${q.text.split('?')[0].replace('¿', '')}.`,
      priority: q.criticality === 'high' ? 'Alta' : 'Media',
      deadline: q.criticality === 'high' ? '30 días' : '90 días'
    }));
  };

  const pal = generatePAL();

  const chartData = [
    { name: 'Cumple', value: score.compliant, color: '#10b981' }, // emerald-500
    { name: 'No Cumple', value: score.nonCompliant, color: '#ef4444' }, // red-500
    { name: 'N/A', value: score.notApplicable, color: '#94a3b8' }, // slate-400
  ];

  const handleDownload = () => {
    alert("Iniciando descarga del reporte PDF...");
  };

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h2 className="text-3xl font-bold text-slate-800">Panel de Cumplimiento</h2>
          <p className="text-slate-500">Estado legal actual de {appState.profile?.name}</p>
        </div>
        <div className="flex items-center gap-3">
           <div className="bg-white px-4 py-2 rounded-lg shadow-sm border border-slate-200 flex items-center gap-2">
             <Calendar size={18} className="text-slate-400" />
             <span className="text-sm font-medium text-slate-600">Última actualización: Hoy</span>
           </div>
           <button 
             onClick={handleDownload}
             className="bg-emerald-600 text-white px-4 py-2 rounded-lg shadow-sm hover:bg-emerald-700 transition-colors flex items-center gap-2 font-medium"
           >
             <Download size={18} /> Descargar Reporte
           </button>
        </div>
      </div>

      {/* Traffic Light & Score Card */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6 flex flex-col items-center justify-center relative overflow-hidden">
          <div className={`absolute top-0 left-0 w-full h-2 ${getRiskColor(score.riskLevel)}`}></div>
          <h3 className="text-lg font-semibold text-slate-700 mb-4">Semáforo de Riesgo</h3>
          
          <div className="relative w-40 h-40 flex items-center justify-center">
             <div className={`w-32 h-32 rounded-full flex items-center justify-center text-4xl font-bold text-white shadow-lg ${getRiskColor(score.riskLevel)}`}>
               {score.scorePercentage}%
             </div>
             <div className="absolute inset-0 rounded-full border-4 border-slate-100 opacity-50 animate-pulse"></div>
          </div>
          
          <p className={`mt-4 font-bold ${
            score.riskLevel === 'high' ? 'text-red-600' : score.riskLevel === 'medium' ? 'text-amber-600' : 'text-emerald-600'
          }`}>
            {getRiskText(score.riskLevel)}
          </p>
        </div>

        <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6 md:col-span-2 flex flex-col md:flex-row items-center gap-8">
          <div className="w-full h-64 md:w-1/2">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={chartData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {chartData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="w-full md:w-1/2 space-y-4">
             <h4 className="font-semibold text-slate-700 border-b border-slate-100 pb-2">Resumen Ejecutivo</h4>
             <div className="flex justify-between items-center">
               <span className="flex items-center gap-2 text-sm text-slate-600"><CheckCircle2 size={16} className="text-emerald-500"/> Puntos Cumplidos</span>
               <span className="font-bold text-slate-800">{score.compliant}</span>
             </div>
             <div className="flex justify-between items-center">
               <span className="flex items-center gap-2 text-sm text-slate-600"><AlertCircle size={16} className="text-red-500"/> Incumplimientos</span>
               <span className="font-bold text-red-600">{score.nonCompliant}</span>
             </div>
             <div className="flex justify-between items-center">
               <span className="flex items-center gap-2 text-sm text-slate-600"><FileText size={16} className="text-slate-400"/> No Aplica</span>
               <span className="font-bold text-slate-500">{score.notApplicable}</span>
             </div>
          </div>
        </div>
      </div>

      {/* PAL (Plan de Acción Legal) */}
      <div className="bg-white rounded-2xl shadow-lg border border-slate-200 overflow-hidden">
        <div className="bg-slate-50 px-6 py-4 border-b border-slate-200 flex justify-between items-center">
          <h3 className="text-lg font-bold text-slate-800">Plan de Acción Legal (PAL)</h3>
          <span className="bg-blue-100 text-blue-800 text-xs font-semibold px-2.5 py-0.5 rounded">Automatizado</span>
        </div>
        
        {pal.length === 0 ? (
          <div className="p-12 text-center text-slate-500">
            <CheckCircle2 size={48} className="mx-auto text-emerald-400 mb-4" />
            <p className="text-lg font-medium">¡Felicidades! No se detectaron incumplimientos críticos.</p>
            <p className="text-sm">Mantén tus obligaciones actualizadas.</p>
          </div>
        ) : (
          <div className="divide-y divide-slate-100">
            {pal.map((item, idx) => (
              <div key={idx} className="p-6 hover:bg-slate-50 transition-colors flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <span className={`text-xs font-bold px-2 py-1 rounded uppercase ${
                      item.priority === 'Alta' ? 'bg-red-100 text-red-700' : 'bg-amber-100 text-amber-700'
                    }`}>
                      Prioridad {item.priority}
                    </span>
                    <span className="text-xs text-slate-500 font-mono">Ref: {item.question.legalReference}</span>
                  </div>
                  <h4 className="font-medium text-slate-900 mb-1">{item.action}</h4>
                  <p className="text-sm text-slate-500">{item.question.text}</p>
                </div>
                
                <div className="flex items-center gap-4">
                  <div className="text-right hidden md:block">
                    <p className="text-xs text-slate-400">Vencimiento sugerido</p>
                    <p className="text-sm font-bold text-slate-700">{item.deadline}</p>
                  </div>
                  <button className="px-4 py-2 bg-white border border-slate-300 text-slate-700 rounded-lg text-sm font-medium hover:bg-slate-50 transition-colors flex items-center gap-2">
                    Ver Detalles <ExternalLink size={14} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default ComplianceDashboard;