import React, { useState } from 'react';
import AndonTower from './AndonTower';
import ProductionLine from './ProductionLine';
import ScenariosPanel from './ScenariosPanel';
import { Factory, ShieldAlert, Cpu, ArrowRight, CheckCircle2, AlertOctagon, TrendingDown, DollarSign } from 'lucide-react';
import { BASELINE_KPIS, ECONOMIC_IMPACT } from '../../constants/simulationData';

export default function AndonSimulator() {
  const [showComparativeModal, setShowComparativeModal] = useState(false);

  return (
    <div className="flex flex-col gap-4 h-full">
      {/* Module Title Header */}
      <div className="flex flex-wrap items-center justify-between bg-slate-900/90 px-4 py-2.5 rounded-xl border border-slate-800 shadow-md gap-3">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-blue-600/20 border border-blue-500/40 flex items-center justify-center text-blue-400">
            <Factory className="w-4 h-4" />
          </div>
          <div>
            <h2 className="text-xs font-bold tracking-tight text-white uppercase flex items-center gap-2">
              Módulo 1: Planta Industrial & Sistema Andon 4.0
              <span className="text-[10px] font-mono bg-emerald-950 text-emerald-300 border border-emerald-800 px-1.5 py-0.2 rounded font-normal normal-case">
                Control en la Fuente (Sensor Óptico + Relé)
              </span>
            </h2>
            <span className="text-[10px] text-slate-400">
              Fábrica de Galletas María E.I.R.L. (Línea Continua L-01, Huancayo)
            </span>
          </div>
        </div>

        {/* Action button to open visual Before/After summary */}
        <div className="flex items-center gap-2">
          <button
            onClick={() => setShowComparativeModal((prev) => !prev)}
            className="text-[11px] font-bold px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-cyan-300 border border-cyan-500/40 flex items-center gap-1.5 transition-all cursor-pointer shadow-sm"
          >
            <TrendingDown className="w-3.5 h-3.5 text-cyan-400" />
            {showComparativeModal ? 'Ocultar Comparativa Antes/Después' : 'Ver Comparativa Antes vs. Después'}
          </button>
        </div>
      </div>

      {/* Visual Before vs After Card (Deliverable 2: Canva/PPT Visual Mirror) */}
      {showComparativeModal && (
        <div className="bg-slate-950 border border-cyan-500/40 rounded-xl p-4 shadow-2xl animate-in fade-in duration-300">
          <div className="flex items-center justify-between pb-2 mb-3 border-b border-slate-800">
            <h3 className="text-xs font-bold text-white tracking-wide uppercase flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse"></span>
              Lámina Visual: Impacto de la Implementación del Sistema Andon
            </h3>
            <span className="text-[10px] font-mono bg-slate-800 text-slate-300 px-2 py-0.5 rounded border border-slate-700">
              Datos Oficiales del Informe (Pág. 31-33, 44, 48)
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Panel Izquierdo: EL PROBLEMA (Antes / Diagnóstico) */}
            <div className="bg-rose-950/30 border border-rose-500/40 rounded-lg p-3.5 space-y-2.5">
              <div className="flex items-center justify-between">
                <span className="text-xs font-black uppercase text-rose-400 flex items-center gap-1.5">
                  <AlertOctagon className="w-4 h-4 text-rose-500" /> ANTES: Control Reactivo en Empaque
                </span>
                <span className="text-[10px] font-mono bg-rose-900/50 text-rose-200 px-1.5 py-0.5 rounded border border-rose-700">
                  Sin Sensor Andon
                </span>
              </div>

              <p className="text-[11px] text-slate-300 leading-relaxed">
                La detección de fallas se realizaba tarde al final de la línea. Cuando el horno o laminado se descalibraban, la tanda seguía avanzando quemándose o rompiéndose hasta que el operario la descartaba en empaque.
              </p>

              <div className="grid grid-cols-2 gap-2 pt-1 font-mono text-xs">
                <div className="bg-slate-900/80 p-2 rounded border border-rose-900/50">
                  <span className="text-[10px] text-slate-400 block font-sans">Merma Galleta Horneada:</span>
                  <strong className="text-rose-400 text-base font-black">6.0 %</strong>
                  <span className="text-[9px] text-slate-500 block">1.81 kg de 30.2 kg tanda</span>
                </div>
                <div className="bg-slate-900/80 p-2 rounded border border-rose-900/50">
                  <span className="text-[10px] text-slate-400 block font-sans">Paradas por Atascos:</span>
                  <strong className="text-rose-400 text-base font-black">45 min / turno</strong>
                  <span className="text-[9px] text-slate-500 block">9.4% de jornada perdida</span>
                </div>
                <div className="bg-slate-900/80 p-2 rounded border border-rose-900/50">
                  <span className="text-[10px] text-slate-400 block font-sans">Pérdida Anual Merma:</span>
                  <strong className="text-rose-300 text-sm font-bold">90,000 kg / año</strong>
                  <span className="text-[9px] text-slate-500 block">Costo: S/ 315,000 / año</span>
                </div>
                <div className="bg-slate-900/80 p-2 rounded border border-rose-900/50">
                  <span className="text-[10px] text-slate-400 block font-sans">Tasa Defectos Masa:</span>
                  <strong className="text-rose-300 text-sm font-bold">8.0 %</strong>
                  <span className="text-[9px] text-slate-500 block">Re-laminado empírico</span>
                </div>
              </div>
            </div>

            {/* Panel Derecho: LA SOLUCIÓN (Después / Sistema Andon Implementado) */}
            <div className="bg-emerald-950/30 border border-emerald-500/40 rounded-lg p-3.5 space-y-2.5">
              <div className="flex items-center justify-between">
                <span className="text-xs font-black uppercase text-emerald-400 flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" /> DESPUÉS: Control en la Fuente Andon
                </span>
                <span className="text-[10px] font-mono bg-emerald-900/50 text-emerald-200 px-1.5 py-0.5 rounded border border-emerald-700">
                  Sensor Óptico + Relé
                </span>
              </div>

              <p className="text-[11px] text-slate-300 leading-relaxed">
                Sensor óptico y semáforo LED de 3 estados (Verde/Amarillo/Rojo) detienen la faja en 0 segundos si el espesor supera 2.0 mm (o 2.4 mm en PAE) o si se detecta tostado crítico, evitando hornear galletas defectuosas.
              </p>

              <div className="grid grid-cols-2 gap-2 pt-1 font-mono text-xs">
                <div className="bg-slate-900/80 p-2 rounded border border-emerald-900/50">
                  <span className="text-[10px] text-slate-400 block font-sans">Merma Galleta Horneada:</span>
                  <strong className="text-emerald-400 text-base font-black">3.44 %</strong>
                  <span className="text-[9px] text-emerald-400 font-sans block font-bold">-42.7% (Brecha: 85.3%)</span>
                </div>
                <div className="bg-slate-900/80 p-2 rounded border border-emerald-900/50">
                  <span className="text-[10px] text-slate-400 block font-sans">Paradas por Atascos:</span>
                  <strong className="text-emerald-400 text-base font-black">25 min / turno</strong>
                  <span className="text-[9px] text-emerald-400 font-sans block font-bold">-20 min (Brecha: 80.0%)</span>
                </div>
                <div className="bg-slate-900/80 p-2 rounded border border-emerald-900/50">
                  <span className="text-[10px] text-slate-400 block font-sans">Ahorro Anual Neto:</span>
                  <strong className="text-emerald-300 text-sm font-bold">S/ 134,400 / año</strong>
                  <span className="text-[9px] text-slate-300 block">38,400 kg galleta salvada</span>
                </div>
                <div className="bg-slate-900/80 p-2 rounded border border-emerald-900/50">
                  <span className="text-[10px] text-slate-400 block font-sans">Retorno de Inversión (S/ 4k):</span>
                  <strong className="text-purple-300 text-sm font-bold">ROI 3,260 %</strong>
                  <span className="text-[9px] text-purple-300 block">Recuperado en 11 días</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Andon Stack Tower */}
      <AndonTower />

      {/* Production Line & Animated Conveyor */}
      <ProductionLine />

      {/* Scenarios Trigger Panel */}
      <ScenariosPanel />
    </div>
  );
}
