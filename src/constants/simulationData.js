export const PRODUCTS = {
  TRADICIONAL: {
    id: 'tradicional',
    name: 'Galleta María Tradicional',
    targetThickness: 1.8,
    tolerance: 0.2,
    minNormal: 1.6,
    maxNormal: 2.0,
    criticalLimit: 2.0,
    unit: 'mm',
    colorHex: '#d97706', // golden warm biscuit
    glowHex: '#fbbf24',
    description: 'Espesor objetivo: 1.8 mm ± 0.2 mm | Límite crítico: > 2.0 mm',
    rollerSteps: 'Paso 1: 6mm ➔ Paso 2: 3.5mm ➔ Paso 3: 1.8mm',
  },
  PAE: {
    id: 'pae',
    name: 'Galleta Integral PAE (Escolar)',
    targetThickness: 2.2,
    tolerance: 0.2,
    minNormal: 2.0,
    maxNormal: 2.4,
    criticalLimit: 2.4,
    unit: 'mm',
    colorHex: '#92400e', // darker whole-grain biscuit
    glowHex: '#b45309',
    description: 'Espesor objetivo: 2.2 mm ± 0.2 mm | Límite crítico: > 2.4 mm',
    rollerSteps: 'Paso 1: 7mm ➔ Paso 2: 4mm ➔ Paso 3: 2.2mm',
  },
};

export const STATIONS = [
  { id: 'EQ-01', code: 'EQ-01', name: 'Sobadora Industrial', type: 'Mezclado y Sobado', icon: 'RotateCw' },
  { id: 'LAM-01', code: 'LAM-01', name: 'Máquina Laminadora', type: 'Formado y Espesor (Cuello de Botella)', icon: 'Sliders', hasThicknessSensor: true },
  { id: 'EST-01', code: 'EST-01', name: 'Máquina Estampadora', type: 'Corte y Troquelado', icon: 'Stamp' },
  { id: 'HOR-01', code: 'HOR-01', name: 'Horno Continuo', type: 'Cocción Industrial', icon: 'Flame', hasColorSensor: true },
  { id: 'ENF-01', code: 'ENF-01', name: 'Faja de Enfriamiento y Empaque', type: 'Post-Cocción y Despacho', icon: 'Box' },
];

export const ROOT_CAUSES = [
  'Desgaste de rodamiento',
  'Desalineación de rodillos',
  'Descalibración térmica del horno',
  'Ajuste manual sin POE / Masa fuera de norma',
  'Rotura de cadena / atasco mecánico',
];

export const QUICK_ACTIONS = {
  'Desgaste de rodamiento': 'Inspección de rodamientos sellados, calibración y engrase con grasa de grado alimentario según rutina TPM.',
  'Desalineación de rodillos': 'Calibración con vernier digital y escala acrílica milimetrada a 1.80 mm / 2.20 mm según cartilla POE.',
  'Descalibración térmica del horno': 'Reajuste preventivo de curva de temperatura y velocidad de faja antes de generar galletas quemadas.',
  'Ajuste manual sin POE / Masa fuera de norma': 'Verificación de parámetros de apertura por paso (Tabla 07) y chequeo de cartilla POE plastificada.',
  'Rotura de cadena / atasco mecánico': 'Reemplazo de eslabón y ajuste de tensión dinámica de cadena según checklist pre-turno.',
};

export const INITIAL_ORDERS = [
  {
    id: 'OT-001',
    code: 'ALT-04',
    title: 'Intervención Correctiva Piloto: Rodamiento en Laminadora (LAM-01)',
    equipment: 'Máquina Laminadora Industrial (LAM-01)',
    equipmentId: 'LAM-01',
    stage: 'resuelto', // 'nueva' | 'progreso' | 'resuelto'
    priority: 3,
    type: 'Correctivo (Mecánico/Eléctrico)',
    subModule: 'mantenimiento',
    source: 'Andon Automático (Sensor Relé)',
    createdAt: '2026-11-20 08:30:00',
    startedAt: '2026-11-20 08:35:00',
    resolvedAt: '2026-11-20 14:23:00',
    downtimeMinutes: 348, // 5.8 hours = MTTR exacto del informe
    downtimeFormatted: '5.8 h',
    rootCause: 'Desgaste de rodamiento',
    actionExecuted: 'Revisión y calibración de rodamiento sellado lateral con grasa alimentaria según protocolo TPM Odoo.',
    scrapKg: 1.0, // 1 kg de descarte de masa en prueba piloto (tasa 3.6%)
    operator: 'Nayeli Tapahuasco (Mantenimiento) & Técnico Externo',
    notes: 'Única falla registrada durante las 288 horas de operación en los 10 turnos del piloto (MTBF = 288 h, MTTR = 5.8 h).',
  },
  {
    id: 'OT-002',
    code: 'RUT-10',
    title: 'Rutina de Mantenimiento Pre-turno de 10 min (Sobadora y Laminadora)',
    equipment: 'Sobadora Industrial (EQ-01) y Laminadora (LAM-01)',
    equipmentId: 'LAM-01',
    stage: 'resuelto',
    priority: 1,
    type: 'Mantenimiento Autónomo (TPM)',
    subModule: 'mantenimiento',
    source: 'Programación Periódica Odoo',
    createdAt: '2026-11-20 07:00:00',
    startedAt: '2026-11-20 07:00:00',
    resolvedAt: '2026-11-20 07:10:00',
    downtimeMinutes: 10,
    downtimeFormatted: '10 min',
    rootCause: 'Desgaste de rodamiento',
    actionExecuted: 'Limpieza de restos de masa, lubricación de cadenas, verificación de escala milimetrada y tensión de fajas (Tabla 10).',
    scrapKg: 0.0,
    operator: 'Operario de Turno (Validado por Nayeli Tapahuasco)',
    notes: 'Ejecución 100% conforme de la rutina autónoma pre-turno de 10 minutos.',
  },
];

// Exact metrics strictly extracted from "LEAN INFORME_Grupo 02.pdf" (Tables 04, 15, 16, 17 and Section 5)
export const BASELINE_KPIS = {
  oee: {
    baseline: 62.4,
    target: 67.6,
    proposed: 67.5, // Pág. 34 y 44: OEE = 85.4% x 82% x 96.3% = 67.5%
    variation: '+5.1 puntos',
    brechaCerrada: 97.5,
    unit: '%',
    label: 'OEE (Efectividad Global)',
    description: 'Disponibilidad (85.4%) × Rendimiento (82.0%) × Calidad (96.3%)',
  },
  availability: {
    baseline: 81.2,
    target: 85.0,
    proposed: 85.4, // Pág. 34: A = (480 - 25 - 45) / 480 * 100 = 85.4%
    variation: '+4.2 puntos',
    brechaCerrada: 111.0,
    unit: '%',
    label: 'Disponibilidad de Línea',
    description: 'Superó la meta estratégica (brecha cerrada: 111%)',
  },
  scrap: {
    baseline: 6.0,
    target: 3.0,
    proposed: 3.44, // Pág. 32 y 44: osciló 2.8% a 3.8%, promedio ponderado 3.44%
    variation: '-42.7%',
    brechaCerrada: 85.3,
    unit: '%',
    label: 'Merma de Galleta Horneada',
    description: 'Detección preventiva en la fuente antes del empaque',
  },
  downtimePerShift: {
    baseline: 45.0,
    target: 20.0,
    proposed: 25.0, // Pág. 32 y 44: bajó de 45 min a 25 min/turno
    variation: '-44.4%',
    brechaCerrada: 80.0,
    unit: 'min/turno',
    label: 'Paradas por Atascos / Roturas',
    description: 'Ahorro neto de 20 min de parada por cada turno de 8h',
  },
  mtbf: {
    baseline: 160.0,
    target: 335.0,
    proposed: 288.0, // Pág. 34 y 44: 288 h operadas / 1 falla = 288 h
    variation: '+80.0%',
    brechaCerrada: 73.1,
    unit: 'h',
    label: 'MTBF (Tiempo Medio Entre Fallas)',
    description: '1 falla registrada en 288 horas durante 10 turnos piloto',
  },
  mttr: {
    baseline: 8.5,
    target: 4.2,
    proposed: 5.8, // Pág. 34 y 44: 5.8 h de reparación / 1 falla = 5.8 h
    variation: '-31.8%',
    brechaCerrada: 62.8,
    unit: 'h',
    label: 'MTTR (Tiempo Medio Reparación)',
    description: 'Única intervención correctiva registrada tomó 5.8 h (-2.7 h)',
  },
  defectsLaminado: {
    baseline: 8.0,
    target: 3.0,
    proposed: 3.6, // Pág. 30 y 44: 1 kg re-laminado de 27.8 kg procesados = 3.6%
    variation: '-55.0%',
    brechaCerrada: 88.1,
    unit: '%',
    label: 'Defectos del Laminado',
    description: 'Re-laminado de masa reducido al fijar cartilla POE y vernier',
  },
  productivityLaminado: {
    baseline: 1.26,
    target: 1.80,
    proposed: 1.74, // Pág. 30 y 44: 27.8 kg / (2 operarios x 8h) = 1.74 kg/h-h
    variation: '+37.9%',
    brechaCerrada: 88.4,
    unit: 'kg/h-h',
    label: 'Productividad Laminado',
    description: 'Mejora con 2 operarios tras estandarización 5S',
  },
};

// Economic & Sustainability Impact Data strictly from Section 5.3 (Pág. 47-49)
export const ECONOMIC_IMPACT = {
  annualProductionKg: 1500000,
  costPerKgMasa: 3.50,
  baselineScrapKg: 90000,
  baselineCostScrap: 315000,
  postScrapKg: 51600,
  postCostScrap: 180600,
  savedScrapKgYear: 38400, // 38.4 toneladas evitadas al año
  annualSavingsSoles: 134400, // S/ 134,400 al año
  projectBudget: 4000, // Inversión total S/ 4,000
  roiPercent: 3260, // 3,260% en el año 1
  paybackDays: 11, // 0.4 meses (aprox. 11 días)
  benefitCostRatio: 33.6,
  brechasCerradas: [
    { tool: '5S + POE (Estandarización)', brecha: 88.2, kpis: 'Defectos laminado (3.6%) y Productividad (1.74 kg/h-h)' },
    { tool: 'Sistema Andon (Sensor óptico)', brecha: 82.7, kpis: 'Merma final (3.44%) y Paradas atascos (25 min)' },
    { tool: 'TPM + Odoo ERP (Mantenimiento)', brecha: 82.3, kpis: 'Disponibilidad (85.4%), MTBF (288h), MTTR (5.8h)' },
  ],
};

export const SCENARIOS = [
  {
    id: 'normal',
    color: 'VERDE',
    buttonLabel: '[Verde] Operación Normal (Dentro de Tolerancia)',
    shortTitle: 'Línea Estable (Verde)',
    description: 'Galleta con espesor y color dentro de rango (1.8 ± 0.2 mm). El sensor óptico no se activa. Operación continua con inspección visual aleatoria (Tabla 09).',
    equipmentId: 'ALL',
    equipmentName: 'Línea Continua L-01',
    stopLine: false,
    alarm: false,
    odooTrigger: false,
    badgeColor: 'bg-emerald-600',
  },
  {
    id: 'alerta_horno',
    color: 'AMARILLO',
    buttonLabel: '[Amarillo] Alerta Preventiva: Tono cerca del límite de tostado',
    shortTitle: 'Alerta Preventiva de Tostado (Amarillo)',
    description: 'El tono de la galleta se acerca al límite de tostado. El operario revisa parámetros del horno y reajusta antes de que se queme el producto (Tabla 09).',
    equipmentId: 'HOR-01',
    equipmentName: 'Horno Continuo (HOR-01)',
    stopLine: false,
    alarm: false,
    odooTrigger: false,
    badgeColor: 'bg-amber-500',
  },
  {
    id: 'falla_espesor',
    color: 'ROJO',
    buttonLabel: '[Rojo] Falla Calidad: Lámina fuera de espesor crítico (>2.0 mm)',
    shortTitle: 'Lámina Fuera de Tolerancia (>2.0 mm)',
    description: 'Sensor óptico en Laminadora LAM-01 detecta desviación crítica > 2.0 mm (o > 2.4 mm en PAE). Relé detiene la faja instantáneamente y suena alarma sonora (Tabla 09).',
    equipmentId: 'LAM-01',
    equipmentName: 'Máquina Laminadora (LAM-01)',
    code: 'ALT-01',
    type: 'Calidad (Laminado)',
    subModule: 'calidad',
    stopLine: true,
    alarm: true,
    odooTrigger: true,
    suggestedRootCause: 'Desalineación de rodillos',
    defectType: 'espesor',
    badgeColor: 'bg-rose-600',
  },
  {
    id: 'falla_quemada',
    color: 'ROJO',
    buttonLabel: '[Rojo] Falla Calidad: Sensor detecta galleta quemada',
    shortTitle: 'Galleta Quemada en Salida de Horno',
    description: 'Sensor óptico detecta galleta quemada: la faja se detiene automáticamente y suena la alarma. Operario retira galletas, corrige parámetros, presiona rearme y reanuda (Tabla 09).',
    equipmentId: 'HOR-01',
    equipmentName: 'Horno Continuo (HOR-01)',
    code: 'ALT-03',
    type: 'Calidad (Horneado)',
    subModule: 'calidad',
    stopLine: true,
    alarm: true,
    odooTrigger: true,
    suggestedRootCause: 'Descalibración térmica del horno',
    defectType: 'quemado',
    badgeColor: 'bg-rose-600',
  },
  {
    id: 'falla_laminadora_mecanica',
    color: 'ROJO',
    buttonLabel: '[Rojo] Falla Mecánica: Atasco / Desgaste de Rodamiento en Laminadora',
    shortTitle: 'Atasco / Desgaste en Laminadora LAM-01',
    description: 'Parada por anomalía mecánica en rodamientos o cadenas. Genera orden de trabajo correctiva en Odoo Mantenimiento para registro de MTBF/MTTR.',
    equipmentId: 'LAM-01',
    equipmentName: 'Máquina Laminadora (LAM-01)',
    code: 'ALT-04',
    type: 'Correctivo (Mecánico/Eléctrico)',
    subModule: 'mantenimiento',
    stopLine: true,
    alarm: true,
    odooTrigger: true,
    suggestedRootCause: 'Desgaste de rodamiento',
    defectType: 'atasco',
    badgeColor: 'bg-red-700',
  },
  {
    id: 'falla_sobadora_vibracion',
    color: 'ROJO',
    buttonLabel: '[Rojo] Falla Mecánica: Vibración / Desgaste en Sobadora EQ-01',
    shortTitle: 'Vibración Anormal en Sobadora EQ-01',
    description: 'Detección de calentamiento y vibración incipiente en rodamientos sellados de la sobadora industrial EQ-01 (Tabla 11).',
    equipmentId: 'EQ-01',
    equipmentName: 'Sobadora Industrial (EQ-01)',
    code: 'ALT-04',
    type: 'Correctivo (Mecánico/Eléctrico)',
    subModule: 'mantenimiento',
    stopLine: true,
    alarm: true,
    odooTrigger: true,
    suggestedRootCause: 'Desgaste de rodamiento',
    defectType: 'vibracion',
    badgeColor: 'bg-red-700',
  },
];
