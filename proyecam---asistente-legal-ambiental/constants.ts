import { Question } from './types';

// CONFIGURACIÓN DE PAGO (EDITAR CON TUS DATOS REALES)
export const PAYMENT_CONFIG = {
  spei: {
    banco: "NU Mexico (STP)",
    beneficiario: "Consultoría Legal Ambiental",
    clabe: "6381800001433975", 
    telefono: "4271598257",
    whatsappUrl: "https://wa.me/5214271598257", // Formato internacional para link directo
    // Este es el código que tú (admin) le enviarás al cliente para que desbloquee su reporte
    codigoLiberacion: "PROYECAM-2024" 
  }
};

// Based on PDF Page 5-8: Cuestionario de Autodiagnóstico Ambiental (Competencia Federal)
export const DIAGNOSIS_QUESTIONS: Question[] = [
  // Sección 1: Permisos y Autorizaciones
  {
    id: 'p1',
    category: 'permits',
    text: '¿La empresa cuenta con una Autorización de Impacto Ambiental (Resolutivo o Exención) emitida por la SEMARNAT?',
    criticality: 'high',
    legalReference: 'LGEEPA - Impacto Ambiental'
  },
  {
    id: 'p2',
    category: 'permits',
    text: '¿Se ha dado cumplimiento a todas y cada una de las condicionantes establecidas en dicha autorización?',
    criticality: 'high',
    legalReference: 'Resolutivo de Impacto Ambiental'
  },
  {
    id: 'p3',
    category: 'permits',
    text: '¿La empresa cuenta con la Licencia Ambiental Única (LAU) o ha realizado el trámite de Actualización (COA)?',
    criticality: 'medium',
    legalReference: 'Licencia Ambiental Única'
  },
  
  // Sección 2: Emisiones a la Atmósfera
  {
    id: 'a1',
    category: 'air',
    text: '¿Se realizan los monitoreos de emisiones a la atmósfera con la periodicidad que marca la ley?',
    criticality: 'high',
    legalReference: 'NOMs - Emisiones'
  },
  {
    id: 'a2',
    category: 'air',
    text: '¿Los resultados demuestran que las emisiones están dentro de los Límites Máximos Permisibles?',
    criticality: 'high',
    legalReference: 'NOMs Oficiales'
  },
  {
    id: 'a3',
    category: 'air',
    text: '¿Se presenta anualmente la Cédula de Operación Anual (COA) ante SEMARNAT?',
    criticality: 'medium',
    legalReference: 'Reglamento LGEEPA'
  },

  // Sección 3: Gestión de Residuos Peligrosos
  {
    id: 'r1',
    category: 'waste',
    text: '¿La empresa está registrada ante SEMARNAT como generadora de residuos peligrosos?',
    criticality: 'high',
    legalReference: 'LGPGIR'
  },
  {
    id: 'r2',
    category: 'waste',
    text: '¿El almacén temporal (ATRP) cumple con las condiciones de seguridad (señalización, diques, techo)?',
    criticality: 'high',
    legalReference: 'Reglamento LGPGIR'
  },
  {
    id: 'r3',
    category: 'waste',
    text: '¿Se cuenta con un Plan de Manejo de Residuos Peligrosos registrado ante la SEMARNAT?',
    criticality: 'medium',
    legalReference: 'NOM-052-SEMARNAT'
  },

  // Sección 4: Agua
  {
    id: 'w1',
    category: 'water',
    text: 'Si se utiliza agua de fuentes nacionales, ¿se cuenta con Título de Concesión vigente de CONAGUA?',
    criticality: 'high',
    legalReference: 'Ley de Aguas Nacionales'
  },
  {
    id: 'w2',
    category: 'water',
    text: '¿Cuenta con Permiso de Descarga vigente para aguas residuales en cuerpos federales?',
    criticality: 'high',
    legalReference: 'Ley de Aguas Nacionales'
  },

  // Sección 5: Alto Riesgo
  {
    id: 'h1',
    category: 'risk',
    text: 'Si maneja sustancias altamente riesgosas, ¿cuenta con el Estudio de Riesgo Ambiental aprobado?',
    criticality: 'high',
    legalReference: 'Art. 147 LGEEPA'
  }
];

export const SECTORS = [
  'Industria del petróleo y petroquímica',
  'Química',
  'Siderúrgica',
  'Papelera',
  'Automotriz',
  'Alimentos y Bebidas',
  'Construcción',
  'Otro'
];