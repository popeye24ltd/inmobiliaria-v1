import { useState } from 'react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { PaymentModal } from './features/payments/components/PaymentModal';
import { RoomMap } from './features/rooms/components/RoomMap';
import { Room } from './features/rooms/types';
import {
  Building2,
  Wallet,
  Receipt,
  UserCheck,
  Plus,
  ShieldCheck,
  Calendar,
} from 'lucide-react';

const queryClient = new QueryClient();

export function ResidenciaDashboard() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedRoomForPayment, setSelectedRoomForPayment] = useState<Room | null>(null);

  const handleOpenPaymentModal = (room?: Room) => {
    if (room) {
      setSelectedRoomForPayment(room);
    } else {
      setSelectedRoomForPayment(null);
    }
    setIsModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 pb-16">
      {/* Navigation Header */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-30 shadow-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center text-white font-bold shadow-md shadow-indigo-200">
              <Building2 className="w-6 h-6" />
            </div>
            <div>
              <span className="text-lg font-bold bg-gradient-to-r from-indigo-600 to-indigo-800 bg-clip-text text-transparent">
                Control de Pagos
              </span>
              <span className="block text-xs text-slate-500 font-semibold">Residencia 19 de Abril</span>
            </div>
          </div>

          <div className="flex items-center space-x-3">
            <span className="hidden sm:inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold bg-emerald-100 text-emerald-700">
              <ShieldCheck className="w-3.5 h-3.5 mr-1" /> Monorepo PNPM
            </span>
            <button
              onClick={() => handleOpenPaymentModal()}
              className="inline-flex items-center space-x-1.5 px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-sm font-semibold shadow-sm transition-all"
            >
              <Plus className="w-4 h-4" />
              <span>Registrar Pago</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        {/* Banner de bienvenida y fecha */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-2 border-b border-slate-200">
          <div>
            <h1 className="text-2xl font-black text-slate-900 tracking-tight">
              Mapa de Habitaciones e Inquilinos
            </h1>
            <p className="text-sm text-slate-500">
              Monitoreo en tiempo real del estado de solvencia y ocupación de las 7 habitaciones.
            </p>
          </div>
          <div className="flex items-center space-x-2 text-xs font-semibold text-slate-600 bg-white px-3 py-1.5 rounded-xl border border-slate-200 shadow-xs">
            <Calendar className="w-4 h-4 text-indigo-600" />
            <span>Septiembre 2026</span>
          </div>
        </div>

        {/* Global Financial KPI Cards */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex items-center justify-between">
            <div>
              <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Habitaciones Disponibles</p>
              <h3 className="text-2xl font-bold text-sky-600 mt-1">7 de 7</h3>
              <p className="text-xs text-slate-500 font-medium mt-1">100% listas para nuevos ingresos</p>
            </div>
            <div className="w-12 h-12 bg-sky-50 text-sky-600 rounded-xl flex items-center justify-center">
              <Wallet className="w-6 h-6" />
            </div>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex items-center justify-between">
            <div>
              <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Deuda Acumulada</p>
              <h3 className="text-2xl font-bold text-slate-800 mt-1">$0.00</h3>
              <p className="text-xs text-emerald-600 font-medium mt-1">Sin saldos pendientes</p>
            </div>
            <div className="w-12 h-12 bg-emerald-50 text-emerald-600 rounded-xl flex items-center justify-center">
              <Receipt className="w-6 h-6" />
            </div>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex items-center justify-between">
            <div>
              <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Tasa de Ocupación</p>
              <h3 className="text-2xl font-bold text-slate-800 mt-1">0.0%</h3>
              <p className="text-xs text-slate-500 font-medium mt-1">Ninguna habitación ocupada</p>
            </div>
            <div className="w-12 h-12 bg-indigo-50 text-indigo-600 rounded-xl flex items-center justify-center">
              <UserCheck className="w-6 h-6" />
            </div>
          </div>
        </section>

        {/* MAPA INTERACTIVO DE LAS 7 HABITACIONES */}
        <section>
          <RoomMap onSelectPayment={(room) => handleOpenPaymentModal(room)} />
        </section>
      </main>

      {/* Transactional Payment Modal */}
      <PaymentModal
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false);
          setSelectedRoomForPayment(null);
        }}
        contractId={selectedRoomForPayment?.contractId || 'cnt-general-001'}
        defaultChargeId={selectedRoomForPayment?.chargeId || 'chg-general-001'}
        maxPendingAmount={selectedRoomForPayment?.balanceDue || 120}
        roomName={selectedRoomForPayment ? `${selectedRoomForPayment.name} (#${selectedRoomForPayment.number})` : undefined}
        tenantName={selectedRoomForPayment?.tenant?.fullName}
      />
    </div>
  );
}

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <ResidenciaDashboard />
    </QueryClientProvider>
  );
}
