import React from 'react';
import { useSimulation } from '../../context/SimulationContext';
import WorkOrderKanban from './WorkOrderKanban';
import WorkOrderModal from './WorkOrderModal';
import {
  Wrench,
  ShieldCheck,
  Search,
  SlidersHorizontal,
  Plus,
  RefreshCw,
  Layers,
  Settings,
  Bell,
  CheckCircle,
  Activity,
  Clock,
  CheckSquare,
} from 'lucide-react';
import { BASELINE_KPIS } from '../../constants/simulationData';

export default function OdooView() {
  const {
    odooSubModule,
    setOdooSubModule,
    workOrders,
    selectedOrderId,
    setSelectedOrderId,
    dynamicKPIs,
  } = useSimulation();

  const selectedOrder = workOrders.find((o) => o.id === selectedOrderId);

  const pendingCount = workOrders.filter((o) => o.stage === 'nueva').length;
  const inProgressCount = workOrders.filter((o) => o.stage === 'progreso').length;
  const resolvedCount = workOrders.filter((o) => o.stage === 'resuelto').length;

  return (
    <div className="bg-[#F0F2F5] rounded-xl border border-slate-300 shadow-xl overflow-hidden flex flex-col h-full min-h-[620px]">
      {/* Odoo Top Purple Corporate Header */}
      <div className="bg-[#714B67] text-white px-4 py-2 flex flex-wrap items-center justify-between gap-3 shadow-md">
        {/* Brand & App Switcher */}
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2">
            <span className="font-extrabold text-base tracking-tight">odoo</span>
            <span className="text-[10px] bg-purple-900/60 px-1.5 py-0.5 rounded text-purple-200 font-mono">
              v17 Community / Enterprise
            </span>
          </div>

          <div className="h-4 w-px bg-purple-400/40"></div>

          {/* Sub-module Selector Switcher */}
          <div className="flex items-center bg-purple-900/50 p-0.5 rounded-lg border border-purple-400/30">
            <button
              onClick={() => setOdooSubModule('mantenimiento')}
              className={`px-3 py-1 rounded text-xs font-semibold flex items-center gap-1.5 transition-all cursor-pointer ${
                odooSubModule === 'mantenimiento'
                  ? 'bg-white text-[#714B67] font-bold shadow-xs'
                  : 'text-purple-200 hover:text-white'
              }`}
            >
              <Wrench className="w-3.5 h-3.5" />
              Mantenimiento (GMAO / TPM)
            </button>
            <button
              onClick={() => setOdooSubModule('calidad')}
              className={`px-3 py-1 rounded text-xs font-semibold flex items-center gap-1.5 transition-all cursor-pointer ${
                odooSubModule === 'calidad'
                  ? 'bg-white text-[#714B67] font-bold shadow-xs'
                  : 'text-purple-200 hover:text-white'
              }`}
            >
              <ShieldCheck className="w-3.5 h-3.5" />
              Control de Calidad (Andon)
            </button>
          </div>
        </div>

        {/* User profile & Plant Notification */}
        <div className="flex items-center gap-3 text-xs">
          <div className="flex items-center gap-1.5 text-purple-200">
            <span className="w-2 h-2 rounded-full bg-emerald-400"></span>
            <span>Nayeli Tapahuasco (Mantenimiento)</span>
          </div>

          {pendingCount > 0 && (
            <span className="bg-rose-500 text-white font-bold px-2 py-0.5 rounded-full text-[10px] flex items-center gap-1 animate-pulse">
              <Bell className="w-3 h-3" />
              {pendingCount} Pendiente{pendingCount > 1 ? 's' : ''}
            </span>
          )}

          <div className="w-7 h-7 rounded-full bg-purple-800 border border-purple-400/50 flex items-center justify-center font-bold text-xs text-white">
            NT
          </div>
        </div>
      </div>

      {/* Odoo Control Panel / Breadcrumb & Search Bar */}
      <div className="bg-white border-b border-slate-200 px-4 py-2 flex flex-wrap items-center justify-between gap-3 shadow-xs">
        <div className="flex items-center gap-3">
          <h2 className="text-sm font-bold text-slate-800 tracking-tight">
            Tablero de Órdenes de Trabajo (Línea Continua L-01)
          </h2>
          <span className="text-xs text-slate-400">|</span>
          <span className="text-xs font-medium text-slate-500">
            {odooSubModule === 'calidad' ? 'Inspección de Masa y Horno' : 'TPM: Rutinas y Correctivos'}
          </span>
        </div>

        {/* Search / Filter mockup */}
        <div className="flex items-center gap-2">
          <div className="relative">
            <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Buscar OT o máquina..."
              readOnly
              className="bg-slate-100 border border-slate-300 rounded-md pl-8 pr-3 py-1 text-xs text-slate-700 w-48 focus:outline-none"
            />
          </div>

          <div className="flex items-center gap-1 bg-slate-100 p-1 rounded border border-slate-200 text-slate-600 text-xs">
            <SlidersHorizontal className="w-3.5 h-3.5" />
            <span className="text-[11px] font-medium hidden sm:inline">Filtros</span>
          </div>
        </div>
      </div>

      {/* Official Odoo TPM / GMAO Metrics Bar from Final Report (Pág. 33-35, 44) */}
      <div className="bg-slate-100 border-b border-slate-300 px-4 py-2 grid grid-cols-2 md:grid-cols-4 gap-2 text-xs">
        <div className="bg-white p-2 rounded border border-slate-200 flex items-center justify-between shadow-2xs">
          <div>
            <span className="text-[10px] text-slate-500 uppercase font-bold block">MTBF Calculado:</span>
            <span className="text-sm font-black text-purple-700 font-mono">{BASELINE_KPIS.mtbf.proposed} h</span>
          </div>
          <span className="text-[10px] text-purple-700 bg-purple-50 px-1.5 py-0.5 rounded font-bold border border-purple-200">
            1 falla / 288 h
          </span>
        </div>

        <div className="bg-white p-2 rounded border border-slate-200 flex items-center justify-between shadow-2xs">
          <div>
            <span className="text-[10px] text-slate-500 uppercase font-bold block">MTTR Promedio:</span>
            <span className="text-sm font-black text-rose-700 font-mono">
              {dynamicKPIs.mttr.current || BASELINE_KPIS.mttr.proposed} h
            </span>
          </div>
          <span className="text-[10px] text-emerald-700 bg-emerald-50 px-1.5 py-0.5 rounded font-bold border border-emerald-200">
            -31.8% (-2.7 h)
          </span>
        </div>

        <div className="bg-white p-2 rounded border border-slate-200 flex items-center justify-between shadow-2xs">
          <div>
            <span className="text-[10px] text-slate-500 uppercase font-bold block">Disponibilidad (A):</span>
            <span className="text-sm font-black text-cyan-700 font-mono">{BASELINE_KPIS.availability.proposed}%</span>
          </div>
          <span className="text-[10px] text-cyan-700 bg-cyan-50 px-1.5 py-0.5 rounded font-bold border border-cyan-200">
            Superó meta (111%)
          </span>
        </div>

        <div className="bg-white p-2 rounded border border-slate-200 flex items-center justify-between shadow-2xs">
          <div>
            <span className="text-[10px] text-slate-500 uppercase font-bold block">Rutina Pre-turno:</span>
            <span className="text-sm font-black text-emerald-700 font-mono">10 min Diaria</span>
          </div>
          <span className="text-[10px] text-emerald-700 bg-emerald-50 px-1.5 py-0.5 rounded font-bold border border-emerald-200 flex items-center gap-1">
            <CheckCircle className="w-3 h-3" /> Conforme
          </span>
        </div>
      </div>

      {/* Kanban Board */}
      <WorkOrderKanban onSelectOrder={(id) => setSelectedOrderId(id)} />

      {/* Detail / Edit Modal */}
      {selectedOrder && (
        <WorkOrderModal
          order={selectedOrder}
          onClose={() => setSelectedOrderId(null)}
        />
      )}
    </div>
  );
}
