import React from 'react';
import { useSimulation } from '../../context/SimulationContext';
import {
  BarChart,
  Bar,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  ComposedChart,
  ReferenceLine,
} from 'recharts';
import {
  TrendingUp,
  Clock,
  Target,
  ArrowUpRight,
  ArrowDownRight,
  CheckCircle2,
  PieChart as PieIcon,
  Activity,
  Layers,
  Award,
  DollarSign,
  ShieldCheck,
  Zap,
} from 'lucide-react';
import { BASELINE_KPIS, ECONOMIC_IMPACT } from '../../constants/simulationData';

export default function DashboardKPIs() {
  const { dynamicKPIs, paretoData, workOrders } = useSimulation();

  const resolvedOrders = workOrders.filter((o) => o.stage === 'resuelto');

  // Comparative data for Bar Chart (Exact values from Table 16 of the report)
  const comparativeData = [
    {
      kpi: 'OEE (%)',
      Antes: BASELINE_KPIS.oee.baseline,
      Despues: BASELINE_KPIS.oee.proposed,
      Meta: BASELINE_KPIS.oee.target,
    },
    {
      kpi: 'Disponibilidad (%)',
      Antes: BASELINE_KPIS.availability.baseline,
      Despues: BASELINE_KPIS.availability.proposed,
      Meta: BASELINE_KPIS.availability.target,
    },
    {
      kpi: 'Merma Final (%)',
      Antes: BASELINE_KPIS.scrap.baseline,
      Despues: BASELINE_KPIS.scrap.proposed,
      Meta: BASELINE_KPIS.scrap.target,
    },
    {
      kpi: 'Paradas (min/turno)',
      Antes: BASELINE_KPIS.downtimePerShift.baseline,
      Despues: BASELINE_KPIS.downtimePerShift.proposed,
      Meta: BASELINE_KPIS.downtimePerShift.target,
    },
    {
      kpi: 'MTTR (horas)',
      Antes: BASELINE_KPIS.mttr.baseline,
      Despues: BASELINE_KPIS.mttr.proposed,
      Meta: BASELINE_KPIS.mttr.target,
    },
    {
      kpi: 'Defectos Masa (%)',
      Antes: BASELINE_KPIS.defectsLaminado.baseline,
      Despues: BASELINE_KPIS.defectsLaminado.proposed,
      Meta: BASELINE_KPIS.defectsLaminado.target,
    },
    {
      kpi: 'Productividad (kg/hh)',
      Antes: BASELINE_KPIS.productivityLaminado.baseline,
      Despues: BASELINE_KPIS.productivityLaminado.proposed,
      Meta: BASELINE_KPIS.productivityLaminado.target,
    },
  ];

  return (
    <div className="space-y-4">
      {/* Dashboard Top Header */}
      <div className="bg-slate-900 border border-slate-800 p-4 rounded-xl flex flex-wrap items-center justify-between gap-4 shadow-xl">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-emerald-500/20 border border-emerald-500/40 flex items-center justify-center text-emerald-400">
            <TrendingUp className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-base font-bold text-white tracking-tight flex items-center gap-2">
              Panel de Resultados de la Implementación (Andon + Odoo ERP)
              <span className="text-xs bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 px-2 py-0.5 rounded font-mono font-medium">
                Datos Exactos del Informe Oficial
              </span>
            </h2>
            <p className="text-xs text-slate-400">
              Fábrica de Galletas María E.I.R.L. (Huancayo) — Comparativa Diagnóstico Inicial vs. Piloto de 10 Turnos (288 h operadas)
            </p>
          </div>
        </div>

        {/* Top Impact Summary Badges */}
        <div className="flex items-center gap-2.5 text-xs">
          <div className="bg-slate-950 px-3 py-1.5 rounded-lg border border-emerald-500/30 text-slate-300 flex items-center gap-2">
            <DollarSign className="w-4 h-4 text-emerald-400" />
            <div>
              <span className="text-[10px] text-slate-400 block leading-none">Ahorro Anual Merma:</span>
              <strong className="text-emerald-400 font-mono text-xs font-black">S/ 134,400 / año</strong>
            </div>
          </div>
          <div className="bg-slate-950 px-3 py-1.5 rounded-lg border border-purple-500/30 text-slate-300 flex items-center gap-2">
            <Zap className="w-4 h-4 text-purple-400" />
            <div>
              <span className="text-[10px] text-slate-400 block leading-none">Retorno de Inversión (S/ 4,000):</span>
              <strong className="text-purple-300 font-mono text-xs font-black">ROI 3,260% (11 días)</strong>
            </div>
          </div>
          <div className="bg-slate-950 px-3 py-1.5 rounded-lg border border-slate-800 text-slate-300">
            <span className="text-[10px] text-slate-400 block leading-none">OTs en Odoo:</span>
            <strong className="text-cyan-400 font-mono text-xs font-black">{resolvedOrders.length} Resueltas</strong>
          </div>
        </div>
      </div>

      {/* KPI Cards Grid (6 Main Operational Indicators from Table 16) */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
        {/* Card 1: OEE Global */}
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-3.5 shadow-lg relative overflow-hidden">
          <div className="flex items-center justify-between mb-1">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">OEE Global</span>
            <span className="text-[9px] font-mono bg-emerald-950 text-emerald-300 border border-emerald-800 px-1 rounded">
              Brecha: 97.5%
            </span>
          </div>
          <div className="flex items-baseline gap-1.5">
            <span className="text-2xl font-black text-emerald-400 font-mono">
              {BASELINE_KPIS.oee.proposed}%
            </span>
          </div>
          <div className="flex items-center gap-1 text-[11px] text-emerald-400 font-semibold mt-1">
            <ArrowUpRight className="w-3.5 h-3.5" />
            <span>+5.1 puntos vs Inicial</span>
          </div>
          <div className="text-[10px] text-slate-500 mt-2 pt-2 border-t border-slate-800/80 flex justify-between">
            <span>Antes: 62.4%</span>
            <span className="text-cyan-400 font-bold">Meta: 67.6%</span>
          </div>
        </div>

        {/* Card 2: Disponibilidad */}
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-3.5 shadow-lg relative overflow-hidden">
          <div className="flex items-center justify-between mb-1">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Disponibilidad</span>
            <span className="text-[9px] font-mono bg-cyan-950 text-cyan-300 border border-cyan-800 px-1 rounded">
              Brecha: 111.0%
            </span>
          </div>
          <div className="flex items-baseline gap-1.5">
            <span className="text-2xl font-black text-cyan-400 font-mono">
              {BASELINE_KPIS.availability.proposed}%
            </span>
          </div>
          <div className="flex items-center gap-1 text-[11px] text-emerald-400 font-semibold mt-1">
            <ArrowUpRight className="w-3.5 h-3.5" />
            <span>+4.2 puntos (Superó meta)</span>
          </div>
          <div className="text-[10px] text-slate-500 mt-2 pt-2 border-t border-slate-800/80 flex justify-between">
            <span>Antes: 81.2%</span>
            <span className="text-cyan-400 font-bold">Meta: 85.0%</span>
          </div>
        </div>

        {/* Card 3: Merma Final de Galleta */}
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-3.5 shadow-lg relative overflow-hidden">
          <div className="flex items-center justify-between mb-1">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Merma Horneada</span>
            <span className="text-[9px] font-mono bg-emerald-950 text-emerald-300 border border-emerald-800 px-1 rounded">
              Brecha: 85.3%
            </span>
          </div>
          <div className="flex items-baseline gap-1.5">
            <span className="text-2xl font-black text-emerald-400 font-mono">
              {BASELINE_KPIS.scrap.proposed}%
            </span>
          </div>
          <div className="flex items-center gap-1 text-[11px] text-emerald-400 font-semibold mt-1">
            <ArrowDownRight className="w-3.5 h-3.5" />
            <span>-42.7% de merma final</span>
          </div>
          <div className="text-[10px] text-slate-500 mt-2 pt-2 border-t border-slate-800/80 flex justify-between">
            <span>Antes: 6.0%</span>
            <span className="text-cyan-400 font-bold">Meta: 3.0%</span>
          </div>
        </div>

        {/* Card 4: Paradas Atascos / Roturas */}
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-3.5 shadow-lg relative overflow-hidden">
          <div className="flex items-center justify-between mb-1">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Paradas / Turno</span>
            <span className="text-[9px] font-mono bg-amber-950 text-amber-300 border border-amber-800 px-1 rounded">
              Brecha: 80.0%
            </span>
          </div>
          <div className="flex items-baseline gap-1.5">
            <span className="text-2xl font-black text-amber-400 font-mono">
              {BASELINE_KPIS.downtimePerShift.proposed}
            </span>
            <span className="text-xs text-slate-400">min</span>
          </div>
          <div className="flex items-center gap-1 text-[11px] text-emerald-400 font-semibold mt-1">
            <ArrowDownRight className="w-3.5 h-3.5" />
            <span>-20 min / jornada</span>
          </div>
          <div className="text-[10px] text-slate-500 mt-2 pt-2 border-t border-slate-800/80 flex justify-between">
            <span>Antes: 45 min</span>
            <span className="text-cyan-400 font-bold">Meta: 20 min</span>
          </div>
        </div>

        {/* Card 5: MTBF (Entre Fallas) */}
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-3.5 shadow-lg relative overflow-hidden">
          <div className="flex items-center justify-between mb-1">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">MTBF (Confiab.)</span>
            <span className="text-[9px] font-mono bg-purple-950 text-purple-300 border border-purple-800 px-1 rounded">
              Brecha: 73.1%
            </span>
          </div>
          <div className="flex items-baseline gap-1.5">
            <span className="text-2xl font-black text-purple-400 font-mono">
              {BASELINE_KPIS.mtbf.proposed}
            </span>
            <span className="text-xs text-slate-400">h</span>
          </div>
          <div className="flex items-center gap-1 text-[11px] text-purple-400 font-semibold mt-1">
            <ArrowUpRight className="w-3.5 h-3.5" />
            <span>+80.0% (1 falla / 288 h)</span>
          </div>
          <div className="text-[10px] text-slate-500 mt-2 pt-2 border-t border-slate-800/80 flex justify-between">
            <span>Antes: 160 h</span>
            <span className="text-cyan-400 font-bold">Meta: 335 h</span>
          </div>
        </div>

        {/* Card 6: MTTR (Reparación) */}
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-3.5 shadow-lg relative overflow-hidden">
          <div className="flex items-center justify-between mb-1">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">MTTR (Reparac.)</span>
            <span className="text-[9px] font-mono bg-rose-950 text-rose-300 border border-rose-800 px-1 rounded">
              Brecha: 62.8%
            </span>
          </div>
          <div className="flex items-baseline gap-1.5">
            <span className="text-2xl font-black text-rose-400 font-mono">
              {dynamicKPIs.mttr.current || BASELINE_KPIS.mttr.proposed}
            </span>
            <span className="text-xs text-slate-400">h</span>
          </div>
          <div className="flex items-center gap-1 text-[11px] text-emerald-400 font-semibold mt-1">
            <ArrowDownRight className="w-3.5 h-3.5" />
            <span>-2.7 h por falla (-31.8%)</span>
          </div>
          <div className="text-[10px] text-slate-500 mt-2 pt-2 border-t border-slate-800/80 flex justify-between">
            <span>Antes: 8.5 h</span>
            <span className="text-cyan-400 font-bold">Meta: 4.2 h</span>
          </div>
        </div>
      </div>

      {/* Sub-strip with Laminating & Lean Tools Performance (5S + POE) */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        <div className="bg-slate-950/80 border border-slate-800 rounded-lg p-3 flex items-center justify-between">
          <div>
            <span className="text-[10px] text-slate-400 uppercase font-bold block">Defectos de Laminado (Masa):</span>
            <span className="text-sm font-bold text-white">8.0% ➔ <span className="text-emerald-400">3.6%</span></span>
            <span className="text-[10px] text-slate-400 block mt-0.5">1 kg re-laminado por cada 27.8 kg</span>
          </div>
          <span className="text-xs font-mono font-bold bg-emerald-950 text-emerald-300 border border-emerald-800 px-2 py-0.5 rounded">
            Brecha: 88.1%
          </span>
        </div>

        <div className="bg-slate-950/80 border border-slate-800 rounded-lg p-3 flex items-center justify-between">
          <div>
            <span className="text-[10px] text-slate-400 uppercase font-bold block">Productividad Parcial Laminado:</span>
            <span className="text-sm font-bold text-white">1.26 ➔ <span className="text-cyan-400">1.74 kg/h-h</span></span>
            <span className="text-[10px] text-slate-400 block mt-0.5">Operado con 2 operarios (+37.9%)</span>
          </div>
          <span className="text-xs font-mono font-bold bg-cyan-950 text-cyan-300 border border-cyan-800 px-2 py-0.5 rounded">
            Brecha: 88.4%
          </span>
        </div>

        <div className="bg-slate-950/80 border border-slate-800 rounded-lg p-3 flex items-center justify-between">
          <div>
            <span className="text-[10px] text-slate-400 uppercase font-bold block">Masa y Galleta Rescatada:</span>
            <span className="text-sm font-bold text-white"><span className="text-emerald-400">38,400 kg / año</span> salvados</span>
            <span className="text-[10px] text-slate-400 block mt-0.5">25.6 kg evitados por cada 1,000 kg</span>
          </div>
          <span className="text-xs font-mono font-bold bg-purple-950 text-purple-300 border border-purple-800 px-2 py-0.5 rounded">
            Meta Ahorro: 85.3%
          </span>
        </div>
      </div>

      {/* Charts Section: 2 Columns */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Chart 1: Comparative Before vs Target vs After (Report Table 16) */}
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 shadow-xl">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-sm font-bold text-white tracking-tight flex items-center gap-2">
                Comparativo Oficial de KPIs (Tabla 16 del Informe)
              </h3>
              <p className="text-[11px] text-slate-400">
                Línea Base Inicial vs. Meta Estratégica vs. Resultado Obtenido en Piloto
              </p>
            </div>
            <span className="text-[10px] font-mono bg-emerald-950 text-emerald-300 border border-emerald-800 px-2 py-0.5 rounded">
              6 de 8 superaron el 80%
            </span>
          </div>

          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={comparativeData} margin={{ top: 20, right: 20, left: -10, bottom: 25 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#334155" vertical={false} />
                <XAxis
                  dataKey="kpi"
                  stroke="#94a3b8"
                  fontSize={10}
                  interval={0}
                  angle={-15}
                  textAnchor="end"
                />
                <YAxis stroke="#94a3b8" fontSize={10} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#0f172a',
                    borderColor: '#334155',
                    borderRadius: '8px',
                    fontSize: '11px',
                    color: '#f8fafc',
                  }}
                />
                <Legend wrapperStyle={{ fontSize: '11px', paddingTop: '10px' }} />
                <Bar dataKey="Antes" fill="#94a3b8" radius={[4, 4, 0, 0]} name="Línea Base (Antes)" />
                <Bar dataKey="Meta" fill="#0284c7" radius={[4, 4, 0, 0]} name="Meta Estratégica" />
                <Bar dataKey="Despues" fill="#10b981" radius={[4, 4, 0, 0]} name="Resultado Piloto (Después)" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Chart 2: Dynamic Pareto Chart */}
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 shadow-xl">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-sm font-bold text-white tracking-tight flex items-center gap-2">
                Diagrama de Pareto Dinámico de Causas Raíz
              </h3>
              <p className="text-[11px] text-slate-400">
                Frecuencia de fallas y curva acumulada 80-20 (Principio de Pareto)
              </p>
            </div>
            <span className="text-[10px] font-mono bg-rose-950 text-rose-300 border border-rose-800 px-2 py-0.5 rounded">
              Regla 80 / 20
            </span>
          </div>

          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <ComposedChart data={paretoData} margin={{ top: 20, right: 20, left: -10, bottom: 25 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#334155" vertical={false} />
                <XAxis
                  dataKey="causa"
                  stroke="#94a3b8"
                  fontSize={9}
                  interval={0}
                  angle={-20}
                  textAnchor="end"
                />
                <YAxis yAxisId="left" stroke="#94a3b8" fontSize={10} label={{ value: 'Frecuencia', angle: -90, position: 'insideLeft', fontSize: 10, fill: '#94a3b8' }} />
                <YAxis yAxisId="right" orientation="right" stroke="#f59e0b" fontSize={10} domain={[0, 100]} unit="%" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#0f172a',
                    borderColor: '#334155',
                    borderRadius: '8px',
                    fontSize: '11px',
                    color: '#f8fafc',
                  }}
                />
                <Legend wrapperStyle={{ fontSize: '11px', paddingTop: '10px' }} />
                <ReferenceLine yAxisId="right" y={80} stroke="#ef4444" strokeDasharray="3 3" label={{ value: '80% Crítico', position: 'insideTopRight', fill: '#ef4444', fontSize: 10 }} />
                <Bar yAxisId="left" dataKey="frecuencia" fill="#6366f1" radius={[4, 4, 0, 0]} name="Ocurrencias" />
                <Line yAxisId="right" type="monotone" dataKey="porcentajeAcumulado" stroke="#f59e0b" strokeWidth={2.5} name="% Acumulado" dot={{ fill: '#f59e0b', r: 3 }} />
              </ComposedChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Engineering Technical Explanation Cards for Academic Defense */}
      <div className="bg-slate-900/90 border border-slate-800 rounded-xl p-4 shadow-xl text-xs space-y-2">
        <h4 className="font-bold text-slate-200 flex items-center gap-2">
          <Award className="w-4 h-4 text-amber-400" />
          Fundamentación Técnica y Brecha Cerrada por Herramienta Lean (Fábrica de Galletas María E.I.R.L.)
        </h4>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-slate-300">
          <div className="bg-slate-950 p-3 rounded-lg border border-slate-800">
            <div className="flex items-center justify-between mb-1">
              <span className="font-bold text-cyan-400">1. TPM + Odoo ERP</span>
              <span className="text-[10px] font-mono text-cyan-300 bg-cyan-950 px-1 rounded">Brecha: 82.3%</span>
            </div>
            <p className="text-[11px] text-slate-400 leading-relaxed">
              La rutina autónoma de 10 min pre-turno y el plan preventivo mensual en Odoo elevaron la disponibilidad de <strong>81.2% a 85.4%</strong> (superó meta de 85%). El MTBF subió a <strong>288 h</strong> (+80%) y el MTTR descendió de <strong>8.5 h a 5.8 h</strong> (-31.8%), impulsando el OEE a <strong>67.5%</strong>.
            </p>
          </div>

          <div className="bg-slate-950 p-3 rounded-lg border border-slate-800">
            <div className="flex items-center justify-between mb-1">
              <span className="font-bold text-emerald-400">2. Control en Fuente Andon</span>
              <span className="text-[10px] font-mono text-emerald-300 bg-emerald-950 px-1 rounded">Brecha: 82.7%</span>
            </div>
            <p className="text-[11px] text-slate-400 leading-relaxed">
              El sensor óptico con semáforo LED de 3 estados detecta desviaciones (&gt;2.0 mm / tono) antes del horneado en vez de esperar al empaque. La merma final de galleta horneada bajó del <strong>6.0% al 3.44%</strong> (-42.7%) y las paradas por atascos de <strong>45 a 25 min/turno</strong> (-44.4%).
            </p>
          </div>

          <div className="bg-slate-950 p-3 rounded-lg border border-slate-800">
            <div className="flex items-center justify-between mb-1">
              <span className="font-bold text-purple-400">3. Retorno y Sostenibilidad</span>
              <span className="text-[10px] font-mono text-purple-300 bg-purple-950 px-1 rounded">ROI: 3,260%</span>
            </div>
            <p className="text-[11px] text-slate-400 leading-relaxed">
              Al evitar el desperdicio de <strong>38,400 kg anuales</strong> de galleta a S/ 3.50/kg, se genera un ahorro de <strong>S/ 134,400 / año</strong>. Con un presupuesto total de <strong>S/ 4,000</strong>, la inversión se recuperó en apenas <strong>11 días</strong> (relación beneficio/costo de 33.6).
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
