import React, { useState } from 'react';
import { Room } from '../types';
import {
  CheckCircle2,
  AlertTriangle,
  DoorOpen,
  User,
  Phone,
  DollarSign,
  Filter,
  CreditCard,
  Building,
  Info,
  ExternalLink,
  UserPlus,
  UserX,
  X,
} from 'lucide-react';

// Las 7 habitaciones de Residencia 19 de Abril - 100% Desocupadas y Disponibles
export const INITIAL_ROOMS: Room[] = [
  {
    id: 'room-1',
    number: 1,
    name: 'Habitación 1',
    type: 'Individual con Baño Privado',
    monthlyRent: 120,
    status: 'AVAILABLE',
    balanceDue: 0,
  },
  {
    id: 'room-2',
    number: 2,
    name: 'Habitación 2',
    type: 'Individual con Baño Compartido',
    monthlyRent: 130,
    status: 'AVAILABLE',
    balanceDue: 0,
  },
  {
    id: 'room-3',
    number: 3,
    name: 'Habitación 3',
    type: 'Individual Estándar',
    monthlyRent: 110,
    status: 'AVAILABLE',
    balanceDue: 0,
  },
  {
    id: 'room-4',
    number: 4,
    name: 'Habitación 4',
    type: 'Individual con Balcón',
    monthlyRent: 120,
    status: 'AVAILABLE',
    balanceDue: 0,
  },
  {
    id: 'room-5',
    number: 5,
    name: 'Habitación 5',
    type: 'Individual Premium',
    monthlyRent: 140,
    status: 'AVAILABLE',
    balanceDue: 0,
  },
  {
    id: 'room-6',
    number: 6,
    name: 'Habitación 6',
    type: 'Individual Estándar',
    monthlyRent: 125,
    status: 'AVAILABLE',
    balanceDue: 0,
  },
  {
    id: 'room-7',
    number: 7,
    name: 'Habitación 7',
    type: 'Individual con Baño Privado',
    monthlyRent: 115,
    status: 'AVAILABLE',
    balanceDue: 0,
  },
];

interface RoomMapProps {
  onSelectPayment: (room: Room) => void;
}

export const RoomMap: React.FC<RoomMapProps> = ({ onSelectPayment }) => {
  const [rooms, setRooms] = useState<Room[]>(INITIAL_ROOMS);
  const [filter, setFilter] = useState<'ALL' | 'PAID' | 'OVERDUE' | 'AVAILABLE'>('ALL');
  const [selectedRoom, setSelectedRoom] = useState<Room | null>(null);
  const [roomToAssign, setRoomToAssign] = useState<Room | null>(null);

  // Formulario para Asignar Inquilino
  const [tenantForm, setTenantForm] = useState({
    fullName: '',
    documentId: '',
    phone: '',
    email: '',
    monthlyRent: 120,
    initialStatus: 'PAID' as 'PAID' | 'OVERDUE',
  });

  // Estadísticas calculadas en tiempo real
  const totalRooms = rooms.length;
  const occupiedRooms = rooms.filter((r) => r.status !== 'AVAILABLE').length;
  const paidRooms = rooms.filter((r) => r.status === 'PAID').length;
  const overdueRooms = rooms.filter((r) => r.status === 'OVERDUE');
  const availableRooms = rooms.filter((r) => r.status === 'AVAILABLE').length;
  const totalDebt = overdueRooms.reduce((acc, r) => acc + r.balanceDue, 0);

  const filteredRooms = rooms.filter((room) => {
    if (filter === 'ALL') return true;
    return room.status === filter;
  });

  // Función para desocupar habitación
  const handleVacateRoom = (roomId: string) => {
    setRooms((prev) =>
      prev.map((r) =>
        r.id === roomId
          ? {
              ...r,
              status: 'AVAILABLE',
              tenant: undefined,
              contractId: undefined,
              chargeId: undefined,
              balanceDue: 0,
              dueDate: undefined,
              lastPaymentDate: undefined,
            }
          : r
      )
    );
    setSelectedRoom(null);
  };

  // Función para asignar inquilino
  const handleAssignTenant = (e: React.FormEvent) => {
    e.preventDefault();
    if (!roomToAssign) return;

    const isPaid = tenantForm.initialStatus === 'PAID';

    setRooms((prev) =>
      prev.map((r) =>
        r.id === roomToAssign.id
          ? {
              ...r,
              status: isPaid ? 'PAID' : 'OVERDUE',
              monthlyRent: Number(tenantForm.monthlyRent),
              balanceDue: isPaid ? 0 : Number(tenantForm.monthlyRent),
              dueDate: isPaid ? undefined : new Date(Date.now() + 5 * 86400000).toLocaleDateString('es-ES'),
              lastPaymentDate: isPaid ? new Date().toLocaleDateString('es-ES') : undefined,
              contractId: `cnt-${r.number}-${Date.now().toString().slice(-4)}`,
              chargeId: `chg-${r.number}-${Date.now().toString().slice(-4)}`,
              tenant: {
                id: `tenant-${r.number}`,
                fullName: tenantForm.fullName,
                documentId: tenantForm.documentId,
                phone: tenantForm.phone,
                email: tenantForm.email || `${tenantForm.fullName.toLowerCase().replace(/\s+/g, '')}@correo.com`,
                startDate: new Date().toISOString().split('T')[0],
              },
            }
          : r
      )
    );

    setRoomToAssign(null);
    setTenantForm({
      fullName: '',
      documentId: '',
      phone: '',
      email: '',
      monthlyRent: 120,
      initialStatus: 'PAID',
    });
  };

  return (
    <div className="space-y-6">
      {/* Resumen Superior de Estados */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {/* Total Ocupación */}
        <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Ocupación</span>
            <Building className="w-4 h-4 text-indigo-500" />
          </div>
          <div className="mt-2 flex items-baseline space-x-2">
            <span className="text-2xl font-bold text-slate-800">{occupiedRooms}/{totalRooms}</span>
            <span className="text-xs font-medium text-slate-500">
              ({Math.round((occupiedRooms / totalRooms) * 100)}%)
            </span>
          </div>
          <p className="text-xs text-slate-400 mt-1">
            {occupiedRooms === 0 ? 'Ninguna habitación ocupada' : `${occupiedRooms} ocupadas`}
          </p>
        </div>

        {/* Al Día */}
        <div
          onClick={() => setFilter('PAID')}
          className={`cursor-pointer transition-all p-4 rounded-2xl border ${
            filter === 'PAID' ? 'ring-2 ring-emerald-500 bg-emerald-50/50' : 'bg-white hover:border-emerald-300'
          } border-slate-200 shadow-sm`}
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-emerald-700 uppercase tracking-wider">Al Día</span>
            <CheckCircle2 className="w-4 h-4 text-emerald-600" />
          </div>
          <div className="mt-2 flex items-baseline space-x-2">
            <span className="text-2xl font-bold text-emerald-600">{paidRooms}</span>
            <span className="text-xs font-medium text-emerald-600">Habitaciones</span>
          </div>
          <p className="text-xs text-emerald-600/80 mt-1">Sin deuda pendiente</p>
        </div>

        {/* Con Deuda / Pendiente */}
        <div
          onClick={() => setFilter('OVERDUE')}
          className={`cursor-pointer transition-all p-4 rounded-2xl border ${
            filter === 'OVERDUE' ? 'ring-2 ring-rose-500 bg-rose-50/50' : 'bg-white hover:border-rose-300'
          } border-slate-200 shadow-sm`}
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-rose-700 uppercase tracking-wider">Pendientes</span>
            <AlertTriangle className="w-4 h-4 text-rose-600" />
          </div>
          <div className="mt-2 flex items-baseline space-x-2">
            <span className="text-2xl font-bold text-rose-600">{overdueRooms.length}</span>
            <span className="text-xs font-semibold text-rose-500">(${totalDebt}.00)</span>
          </div>
          <p className="text-xs text-rose-600/80 mt-1">
            {overdueRooms.length === 0 ? 'Sin deudas registradas' : 'Requiere cobranza'}
          </p>
        </div>

        {/* Disponibles */}
        <div
          onClick={() => setFilter('AVAILABLE')}
          className={`cursor-pointer transition-all p-4 rounded-2xl border ${
            filter === 'AVAILABLE' ? 'ring-2 ring-sky-500 bg-sky-50/50' : 'bg-white hover:border-sky-300'
          } border-slate-200 shadow-sm`}
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-sky-700 uppercase tracking-wider">Disponibles</span>
            <DoorOpen className="w-4 h-4 text-sky-600" />
          </div>
          <div className="mt-2 flex items-baseline space-x-2">
            <span className="text-2xl font-bold text-sky-600">{availableRooms}</span>
            <span className="text-xs font-medium text-sky-600">Vacantes</span>
          </div>
          <p className="text-xs text-sky-600/80 mt-1">
            {availableRooms === 7 ? '100% Disponibles (7/7)' : 'Listas para alquilar'}
          </p>
        </div>
      </div>

      {/* Barra de Filtros y Leyenda */}
      <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-center space-x-2">
          <Filter className="w-4 h-4 text-slate-400" />
          <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Filtrar Mapa:</span>
          <div className="flex flex-wrap gap-1.5">
            <button
              onClick={() => setFilter('ALL')}
              className={`px-3 py-1 rounded-lg text-xs font-medium transition-colors ${
                filter === 'ALL'
                  ? 'bg-slate-900 text-white'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              Todas (7)
            </button>
            <button
              onClick={() => setFilter('AVAILABLE')}
              className={`px-3 py-1 rounded-lg text-xs font-medium transition-colors ${
                filter === 'AVAILABLE'
                  ? 'bg-sky-600 text-white'
                  : 'bg-sky-50 text-sky-700 hover:bg-sky-100'
              }`}
            >
              Disponibles ({availableRooms})
            </button>
            <button
              onClick={() => setFilter('PAID')}
              className={`px-3 py-1 rounded-lg text-xs font-medium transition-colors ${
                filter === 'PAID'
                  ? 'bg-emerald-600 text-white'
                  : 'bg-emerald-50 text-emerald-700 hover:bg-emerald-100'
              }`}
            >
              Al Día ({paidRooms})
            </button>
            <button
              onClick={() => setFilter('OVERDUE')}
              className={`px-3 py-1 rounded-lg text-xs font-medium transition-colors ${
                filter === 'OVERDUE'
                  ? 'bg-rose-600 text-white'
                  : 'bg-rose-50 text-rose-700 hover:bg-rose-100'
              }`}
            >
              Con Deuda ({overdueRooms.length})
            </button>
          </div>
        </div>

        {/* Leyenda visual rápida */}
        <div className="flex items-center space-x-4 text-xs text-slate-500">
          <span className="inline-flex items-center">
            <span className="w-2.5 h-2.5 rounded-full bg-sky-500 mr-1.5"></span>
            Disponible (Vacante)
          </span>
          <span className="inline-flex items-center">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 mr-1.5"></span>
            Al día
          </span>
          <span className="inline-flex items-center">
            <span className="w-2.5 h-2.5 rounded-full bg-rose-500 mr-1.5 animate-pulse"></span>
            Con Deuda
          </span>
        </div>
      </div>

      {/* MAPA DE LAS 7 HABITACIONES (Floor Plan Grid) */}
      <div className="bg-slate-900/5 p-6 rounded-3xl border border-slate-200">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
          <div>
            <h3 className="text-base font-bold text-slate-800 flex items-center space-x-2">
              <DoorOpen className="w-5 h-5 text-indigo-600" />
              <span>Plano de Distribución: Residencia 19 de Abril</span>
            </h3>
            <p className="text-xs text-slate-500">
              Todas las habitaciones están listas. Haz clic en "Asignar Inquilino" para ocupar una habitación cuando lo desees.
            </p>
          </div>
          <span className="text-xs font-semibold px-3 py-1 bg-white border border-slate-200 rounded-full text-slate-600 shadow-sm self-start sm:self-auto">
            7 Habitaciones (Ninguna Ocupada)
          </span>
        </div>

        {/* Cuadrícula Arquitectónica */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {filteredRooms.map((room) => {
            const isPaid = room.status === 'PAID';
            const isOverdue = room.status === 'OVERDUE';
            const isAvailable = room.status === 'AVAILABLE';

            return (
              <div
                key={room.id}
                className={`relative group bg-white rounded-2xl border-2 transition-all duration-200 shadow-sm hover:shadow-md flex flex-col justify-between overflow-hidden ${
                  isPaid
                    ? 'border-emerald-400/80 hover:border-emerald-500'
                    : isOverdue
                    ? 'border-rose-400 hover:border-rose-500 ring-2 ring-rose-100'
                    : 'border-dashed border-sky-300/80 hover:border-sky-500 bg-sky-50/20'
                }`}
              >
                {/* Cabecera de la Habitación */}
                <div
                  className={`px-4 py-3 border-b flex items-center justify-between ${
                    isPaid
                      ? 'bg-emerald-50/70 border-emerald-100'
                      : isOverdue
                      ? 'bg-rose-50/80 border-rose-100'
                      : 'bg-sky-50/60 border-sky-100'
                  }`}
                >
                  <div className="flex items-center space-x-2">
                    <span
                      className={`w-8 h-8 rounded-xl flex items-center justify-center font-extrabold text-sm shadow-sm ${
                        isPaid
                          ? 'bg-emerald-600 text-white'
                          : isOverdue
                          ? 'bg-rose-600 text-white'
                          : 'bg-sky-600 text-white'
                      }`}
                    >
                      #{room.number}
                    </span>
                    <div>
                      <h4 className="font-bold text-sm text-slate-800 leading-none">{room.name}</h4>
                      <span className="text-[11px] text-slate-500 font-medium">{room.type}</span>
                    </div>
                  </div>

                  {/* Badge de Estado */}
                  <span
                    className={`inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-bold ${
                      isPaid
                        ? 'bg-emerald-100 text-emerald-800'
                        : isOverdue
                        ? 'bg-rose-100 text-rose-800'
                        : 'bg-sky-100 text-sky-800'
                    }`}
                  >
                    {isPaid && <CheckCircle2 className="w-3 h-3 mr-1" />}
                    {isOverdue && <AlertTriangle className="w-3 h-3 mr-1" />}
                    {isAvailable && <DoorOpen className="w-3 h-3 mr-1" />}
                    {isPaid ? 'Al Día' : isOverdue ? 'Deuda' : 'Disponible'}
                  </span>
                </div>

                {/* Cuerpo con Información */}
                <div className="p-4 space-y-3 flex-1 flex flex-col justify-between">
                  {room.tenant ? (
                    <div className="space-y-2">
                      <div className="flex items-start space-x-2.5">
                        <div className="w-8 h-8 rounded-full bg-slate-100 text-slate-600 flex items-center justify-center font-semibold text-xs flex-shrink-0 mt-0.5">
                          <User className="w-4 h-4" />
                        </div>
                        <div className="overflow-hidden">
                          <p className="text-sm font-bold text-slate-900 truncate">{room.tenant.fullName}</p>
                          <p className="text-xs text-slate-400">{room.tenant.documentId}</p>
                        </div>
                      </div>

                      <div className="space-y-1 text-xs text-slate-600 bg-slate-50 p-2.5 rounded-xl border border-slate-100">
                        <div className="flex items-center justify-between">
                          <span className="text-slate-400 flex items-center">
                            <Phone className="w-3 h-3 mr-1" /> Teléfono:
                          </span>
                          <span className="font-medium text-slate-700">{room.tenant.phone}</span>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-slate-400 flex items-center">
                            <DollarSign className="w-3 h-3 mr-1" /> Canon:
                          </span>
                          <span className="font-bold text-slate-800">${room.monthlyRent}/mes</span>
                        </div>
                      </div>
                    </div>
                  ) : (
                    /* Habitación Disponible (Vacante) */
                    <div className="py-5 text-center space-y-2">
                      <div className="w-12 h-12 bg-sky-100 text-sky-600 rounded-2xl flex items-center justify-center mx-auto shadow-xs">
                        <DoorOpen className="w-6 h-6" />
                      </div>
                      <div>
                        <p className="text-sm font-bold text-slate-700">Habitación Desocupada</p>
                        <p className="text-xs text-slate-400 mt-0.5">Canon base: ${room.monthlyRent}.00/mes</p>
                      </div>
                      <span className="inline-block text-[11px] font-semibold text-sky-700 bg-sky-50 px-2.5 py-1 rounded-full border border-sky-100">
                        Lista para nuevo contrato
                      </span>
                    </div>
                  )}

                  {/* Estado de Deuda / Saldo Financiero */}
                  <div className="pt-2 border-t border-slate-100">
                    {isAvailable && (
                      <div className="flex items-center justify-between text-xs text-slate-500">
                        <span className="text-sky-700 font-semibold flex items-center">
                          <DoorOpen className="w-3.5 h-3.5 mr-1 text-sky-500" /> Sin deuda
                        </span>
                        <span className="text-slate-400 font-medium">Saldo: $0.00</span>
                      </div>
                    )}

                    {isPaid && (
                      <div className="flex items-center justify-between text-xs">
                        <span className="text-emerald-700 font-semibold flex items-center">
                          <CheckCircle2 className="w-3.5 h-3.5 mr-1" /> Solvente
                        </span>
                        <span className="text-slate-400 font-medium">Saldo: $0.00</span>
                      </div>
                    )}

                    {isOverdue && (
                      <div className="bg-rose-50/70 p-2 rounded-xl border border-rose-200 text-xs space-y-1">
                        <div className="flex items-center justify-between">
                          <span className="text-rose-700 font-bold">Saldo Pendiente:</span>
                          <span className="text-rose-700 font-extrabold text-sm">${room.balanceDue}.00</span>
                        </div>
                      </div>
                    )}
                  </div>
                </div>

                {/* Acciones de la Habitación */}
                <div className="p-3 bg-slate-50 border-t border-slate-100 flex items-center space-x-2">
                  {isAvailable ? (
                    <button
                      onClick={() => {
                        setTenantForm((prev) => ({
                          ...prev,
                          monthlyRent: room.monthlyRent,
                        }));
                        setRoomToAssign(room);
                      }}
                      className="w-full py-2 px-3 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-semibold transition-colors flex items-center justify-center space-x-1.5 shadow-sm"
                    >
                      <UserPlus className="w-4 h-4" />
                      <span>Asignar Inquilino</span>
                    </button>
                  ) : (
                    <>
                      <button
                        onClick={() => setSelectedRoom(room)}
                        className="flex-1 py-1.5 px-2 bg-white hover:bg-slate-100 text-slate-700 border border-slate-200 rounded-lg text-xs font-semibold transition-colors flex items-center justify-center space-x-1"
                      >
                        <Info className="w-3.5 h-3.5" />
                        <span>Ficha</span>
                      </button>
                      <button
                        onClick={() => onSelectPayment(room)}
                        className={`flex-1 py-1.5 px-2 rounded-lg text-xs font-semibold transition-colors flex items-center justify-center space-x-1 shadow-sm ${
                          isOverdue
                            ? 'bg-rose-600 hover:bg-rose-700 text-white'
                            : 'bg-indigo-600 hover:bg-indigo-700 text-white'
                        }`}
                      >
                        <CreditCard className="w-3.5 h-3.5" />
                        <span>{isOverdue ? 'Cobrar' : 'Abonar'}</span>
                      </button>
                    </>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Modal: Asignar Nuevo Inquilino */}
      {roomToAssign && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4 animate-in fade-in duration-150">
          <div className="w-full max-w-md bg-white rounded-3xl shadow-2xl overflow-hidden animate-in zoom-in-95 duration-200 border border-slate-200">
            <div className="px-6 py-4 bg-gradient-to-r from-indigo-600 to-indigo-800 text-white flex items-center justify-between">
              <div className="flex items-center space-x-2.5">
                <UserPlus className="w-5 h-5" />
                <div>
                  <h3 className="text-base font-bold">Asignar Inquilino</h3>
                  <p className="text-xs text-indigo-100">{roomToAssign.name} (#{roomToAssign.number})</p>
                </div>
              </div>
              <button
                onClick={() => setRoomToAssign(null)}
                className="text-white/80 hover:text-white p-1 rounded-lg hover:bg-white/10"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleAssignTenant} className="p-6 space-y-4">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1">
                  Nombre Completo
                </label>
                <input
                  type="text"
                  required
                  placeholder="Ej. Juan Pérez"
                  value={tenantForm.fullName}
                  onChange={(e) => setTenantForm({ ...tenantForm, fullName: e.target.value })}
                  className="w-full px-3 py-2 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:outline-none text-slate-800 text-sm font-medium"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1">
                    Cédula / Documento
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Ej. V-20.123.456"
                    value={tenantForm.documentId}
                    onChange={(e) => setTenantForm({ ...tenantForm, documentId: e.target.value })}
                    className="w-full px-3 py-2 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:outline-none text-slate-800 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1">
                    Teléfono (WhatsApp)
                  </label>
                  <input
                    type="tel"
                    required
                    placeholder="+58 412-1234567"
                    value={tenantForm.phone}
                    onChange={(e) => setTenantForm({ ...tenantForm, phone: e.target.value })}
                    className="w-full px-3 py-2 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:outline-none text-slate-800 text-sm"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1">
                    Canon Mensual ($)
                  </label>
                  <input
                    type="number"
                    required
                    min="1"
                    value={tenantForm.monthlyRent}
                    onChange={(e) => setTenantForm({ ...tenantForm, monthlyRent: Number(e.target.value) })}
                    className="w-full px-3 py-2 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:outline-none text-slate-800 text-sm font-bold"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1">
                    Estado Inicial
                  </label>
                  <select
                    value={tenantForm.initialStatus}
                    onChange={(e) => setTenantForm({ ...tenantForm, initialStatus: e.target.value as 'PAID' | 'OVERDUE' })}
                    className="w-full px-3 py-2 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:outline-none text-slate-800 text-sm font-medium"
                  >
                    <option value="PAID">Al Día (Sin deuda)</option>
                    <option value="OVERDUE">Con Deuda Inicial</option>
                  </select>
                </div>
              </div>

              <div className="pt-3 flex items-center space-x-3">
                <button
                  type="button"
                  onClick={() => setRoomToAssign(null)}
                  className="flex-1 py-2.5 border border-slate-200 text-slate-600 rounded-xl text-sm font-medium hover:bg-slate-50"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="flex-1 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-sm font-semibold shadow-sm transition-colors"
                >
                  Guardar Ocupación
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Modal Drawer: Ficha Detallada de la Habitación con Opción a Desocupar */}
      {selectedRoom && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4 animate-in fade-in duration-150">
          <div className="w-full max-w-lg bg-white rounded-3xl shadow-2xl overflow-hidden animate-in zoom-in-95 duration-200 border border-slate-200">
            <div className="px-6 py-5 bg-gradient-to-r from-slate-900 to-indigo-950 text-white flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <span className="w-10 h-10 rounded-2xl bg-white/10 flex items-center justify-center font-extrabold text-lg text-white">
                  #{selectedRoom.number}
                </span>
                <div>
                  <h3 className="text-lg font-bold">{selectedRoom.name}</h3>
                  <p className="text-xs text-indigo-200">{selectedRoom.type}</p>
                </div>
              </div>
              <button
                onClick={() => setSelectedRoom(null)}
                className="text-white/70 hover:text-white p-1 rounded-lg hover:bg-white/10"
              >
                ✕
              </button>
            </div>

            <div className="p-6 space-y-5">
              {/* Estado General */}
              <div className="flex items-center justify-between p-3 bg-slate-50 rounded-2xl border border-slate-100">
                <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Estado Financiero</span>
                <span
                  className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-bold ${
                    selectedRoom.status === 'PAID'
                      ? 'bg-emerald-100 text-emerald-800'
                      : selectedRoom.status === 'OVERDUE'
                      ? 'bg-rose-100 text-rose-800'
                      : 'bg-sky-100 text-sky-800'
                  }`}
                >
                  {selectedRoom.status === 'PAID' ? 'Solvente / Al Día' : selectedRoom.status === 'OVERDUE' ? 'Con Pago Pendiente' : 'Disponible'}
                </span>
              </div>

              {/* Datos del Inquilino */}
              {selectedRoom.tenant && (
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">Datos del Inquilino</h4>
                    <button
                      onClick={() => handleVacateRoom(selectedRoom.id)}
                      className="text-xs font-semibold text-rose-600 hover:text-rose-700 flex items-center space-x-1 hover:underline"
                    >
                      <UserX className="w-3.5 h-3.5" />
                      <span>Desocupar Habitación</span>
                    </button>
                  </div>
                  <div className="bg-slate-50 p-4 rounded-2xl space-y-2 border border-slate-100 text-sm">
                    <div className="flex justify-between">
                      <span className="text-slate-500">Nombre Completo:</span>
                      <span className="font-bold text-slate-800">{selectedRoom.tenant.fullName}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-500">Cédula / Documento:</span>
                      <span className="font-medium text-slate-700">{selectedRoom.tenant.documentId}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-slate-500">Teléfono:</span>
                      <a
                        href={`https://wa.me/${selectedRoom.tenant.phone.replace(/[^0-9]/g, '')}`}
                        target="_blank"
                        rel="noreferrer"
                        className="font-semibold text-emerald-600 hover:text-emerald-700 flex items-center"
                      >
                        {selectedRoom.tenant.phone}
                        <ExternalLink className="w-3 h-3 ml-1" />
                      </a>
                    </div>
                  </div>
                </div>
              )}

              {/* Condiciones de Alquiler */}
              <div className="grid grid-cols-2 gap-3 text-sm">
                <div className="p-3 bg-slate-50 rounded-2xl border border-slate-100">
                  <span className="text-xs text-slate-400 block">Canon Mensual</span>
                  <span className="text-lg font-bold text-slate-800">${selectedRoom.monthlyRent}.00</span>
                </div>
                <div className={`p-3 rounded-2xl border ${selectedRoom.balanceDue > 0 ? 'bg-rose-50 border-rose-200' : 'bg-slate-50 border-slate-100'}`}>
                  <span className="text-xs text-slate-400 block">Saldo Pendiente</span>
                  <span className={`text-lg font-bold ${selectedRoom.balanceDue > 0 ? 'text-rose-600' : 'text-emerald-600'}`}>
                    ${selectedRoom.balanceDue}.00
                  </span>
                </div>
              </div>
            </div>

            <div className="px-6 py-4 bg-slate-50 border-t border-slate-100 flex items-center justify-end space-x-3">
              <button
                onClick={() => setSelectedRoom(null)}
                className="px-4 py-2 text-sm font-medium text-slate-600 hover:text-slate-800"
              >
                Cerrar
              </button>
              {selectedRoom.tenant && (
                <button
                  onClick={() => {
                    const r = selectedRoom;
                    setSelectedRoom(null);
                    onSelectPayment(r);
                  }}
                  className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-sm font-semibold transition-colors flex items-center space-x-1.5"
                >
                  <CreditCard className="w-4 h-4" />
                  <span>Registrar Pago #{selectedRoom.number}</span>
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
