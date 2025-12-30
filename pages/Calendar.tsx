import React, { useMemo, useState } from 'react';
import { MOCK_EVENTS } from '../constants';
import {
  CalendarEvent,
  Chamber,
  EventChamber,
  EventStatus,
  EventType
} from '../types';
import {
  CalendarDays,
  ChevronLeft,
  ChevronRight,
  Filter,
  MapPin,
  Search,
  Users,
  Clock,
  CheckCircle2
} from 'lucide-react';

const WEEK_DAYS = ['Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb', 'Dom'];

const toDateKey = (date: Date) => {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
};

const parseDateKey = (dateKey: string) => new Date(`${dateKey}T00:00:00`);

const buildMonthDays = (monthDate: Date) => {
  const year = monthDate.getFullYear();
  const month = monthDate.getMonth();
  const firstDay = new Date(year, month, 1);
  const startOffset = (firstDay.getDay() + 6) % 7;
  const startDate = new Date(year, month, 1 - startOffset);

  return Array.from({ length: 42 }, (_, index) => {
    const date = new Date(startDate);
    date.setDate(startDate.getDate() + index);
    return {
      date,
      isCurrentMonth: date.getMonth() === month
    };
  });
};

const typeBadgeStyle = (type: EventType) =>
  type === EventType.SESSION
    ? 'bg-blue-50 text-blue-700 border border-blue-100'
    : 'bg-amber-50 text-amber-700 border border-amber-100';

const statusBadgeStyle = (status: EventStatus) => {
  switch (status) {
    case EventStatus.CONFIRMED:
      return 'bg-emerald-50 text-emerald-700 border border-emerald-100';
    case EventStatus.IN_PROGRESS:
      return 'bg-indigo-50 text-indigo-700 border border-indigo-100';
    case EventStatus.COMPLETED:
      return 'bg-slate-100 text-slate-600 border border-slate-200';
    case EventStatus.PREPARING:
      return 'bg-amber-50 text-amber-700 border border-amber-100';
    default:
      return 'bg-slate-50 text-slate-600 border border-slate-200';
  }
};

const typeDotStyle = (type: EventType) =>
  type === EventType.SESSION ? 'bg-blue-500' : 'bg-amber-500';

const Calendar: React.FC = () => {
  const todayKey = toDateKey(new Date());
  const [currentMonth, setCurrentMonth] = useState(new Date());
  const [selectedDateKey, setSelectedDateKey] = useState(todayKey);
  const [typeFilter, setTypeFilter] = useState<EventType | 'ALL'>('ALL');
  const [chamberFilter, setChamberFilter] = useState<EventChamber | 'ALL'>('ALL');
  const [searchTerm, setSearchTerm] = useState('');

  const filteredEvents = useMemo(() => {
    return MOCK_EVENTS.filter((event) => {
      const matchesType = typeFilter === 'ALL' || event.type === typeFilter;
      const matchesChamber = chamberFilter === 'ALL' || event.chamber === chamberFilter;
      const haystack = `${event.title} ${event.description} ${event.location} ${event.committee ?? ''}`
        .toLowerCase()
        .includes(searchTerm.toLowerCase());
      return matchesType && matchesChamber && haystack;
    });
  }, [typeFilter, chamberFilter, searchTerm]);

  const eventsByDate = useMemo(() => {
    return filteredEvents.reduce<Record<string, CalendarEvent[]>>((acc, event) => {
      if (!acc[event.date]) acc[event.date] = [];
      acc[event.date].push(event);
      return acc;
    }, {});
  }, [filteredEvents]);

  const monthDays = useMemo(() => buildMonthDays(currentMonth), [currentMonth]);
  const selectedEvents = eventsByDate[selectedDateKey] ?? [];

  const monthLabel = currentMonth.toLocaleDateString('es-ES', {
    month: 'long',
    year: 'numeric'
  });

  const monthEventCount = filteredEvents.filter((event) => {
    const date = parseDateKey(event.date);
    return (
      date.getFullYear() === currentMonth.getFullYear() &&
      date.getMonth() === currentMonth.getMonth()
    );
  }).length;

  const monthSessionCount = filteredEvents.filter((event) => {
    const date = parseDateKey(event.date);
    return (
      event.type === EventType.SESSION &&
      date.getFullYear() === currentMonth.getFullYear() &&
      date.getMonth() === currentMonth.getMonth()
    );
  }).length;

  const upcomingEvents = filteredEvents
    .filter((event) => event.date >= todayKey)
    .sort((a, b) => a.date.localeCompare(b.date))
    .slice(0, 6);

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 tracking-tight">
            Calendario de Eventos y Sesiones
          </h1>
          <p className="text-slate-500">
            Planificación oficial de plenarios, comisiones y eventos institucionales.
          </p>
        </div>
        <button className="bg-emerald-600 text-white px-6 py-3 rounded-2xl flex items-center gap-2 hover:bg-emerald-700 transition-all shadow-lg shadow-emerald-600/20 active:scale-95 font-semibold">
          <CalendarDays size={20} />
          Programar Evento
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white rounded-2xl p-5 border border-slate-100 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs uppercase tracking-wide text-slate-400 font-semibold">
                Eventos del mes
              </p>
              <p className="text-2xl font-bold text-slate-900 mt-1">{monthEventCount}</p>
            </div>
            <div className="w-11 h-11 rounded-xl flex items-center justify-center bg-emerald-600">
              <CalendarDays size={20} className="text-white" />
            </div>
          </div>
        </div>
        <div className="bg-white rounded-2xl p-5 border border-slate-100 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs uppercase tracking-wide text-slate-400 font-semibold">
                Sesiones del mes
              </p>
              <p className="text-2xl font-bold text-slate-900 mt-1">{monthSessionCount}</p>
            </div>
            <div className="w-11 h-11 rounded-xl flex items-center justify-center bg-blue-600">
              <Users size={20} className="text-white" />
            </div>
          </div>
        </div>
        <div className="bg-white rounded-2xl p-5 border border-slate-100 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs uppercase tracking-wide text-slate-400 font-semibold">
                Próximos eventos
              </p>
              <p className="text-2xl font-bold text-slate-900 mt-1">{upcomingEvents.length}</p>
            </div>
            <div className="w-11 h-11 rounded-xl flex items-center justify-center bg-amber-500">
              <CheckCircle2 size={20} className="text-white" />
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white p-4 rounded-3xl shadow-sm border border-slate-100 flex flex-wrap items-center gap-6">
        <div className="flex items-center gap-3 bg-slate-50 px-4 py-2.5 rounded-2xl border border-slate-200 min-w-[200px]">
          <Filter size={18} className="text-slate-400" />
          <select
            className="bg-transparent border-none outline-none text-sm font-semibold cursor-pointer text-slate-700 w-full"
            value={typeFilter}
            onChange={(event) => setTypeFilter(event.target.value as EventType | 'ALL')}
          >
            <option value="ALL">Todos los tipos</option>
            <option value={EventType.SESSION}>Sesiones</option>
            <option value={EventType.EVENT}>Eventos</option>
          </select>
        </div>

        <div className="flex items-center gap-3 bg-slate-50 px-4 py-2.5 rounded-2xl border border-slate-200 min-w-[220px]">
          <Filter size={18} className="text-slate-400" />
          <select
            className="bg-transparent border-none outline-none text-sm font-semibold cursor-pointer text-slate-700 w-full"
            value={chamberFilter}
            onChange={(event) => setChamberFilter(event.target.value as EventChamber | 'ALL')}
          >
            <option value="ALL">Todas las cámaras</option>
            <option value={Chamber.HOUSE}>Cámara de Diputados</option>
            <option value={Chamber.SENATE}>Senado</option>
            <option value="Ambas Cámaras">Ambas Cámaras</option>
          </select>
        </div>

        <div className="flex-1 min-w-[260px] relative">
          <div className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">
            <Search size={18} />
          </div>
          <input
            type="text"
            placeholder="Buscar por tema, comisión o ubicación..."
            className="w-full bg-slate-50 border border-slate-200 rounded-2xl pl-11 pr-4 py-2.5 text-sm focus:ring-2 focus:ring-emerald-500 focus:bg-white outline-none transition-all placeholder:text-slate-400 font-medium"
            value={searchTerm}
            onChange={(event) => setSearchTerm(event.target.value)}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-[2fr_1fr] gap-6">
        <div className="bg-white rounded-3xl border border-slate-100 shadow-sm">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 px-6 py-5 border-b border-slate-100">
            <div className="flex items-center gap-4">
              <button
                onClick={() =>
                  setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() - 1, 1))
                }
                className="w-10 h-10 rounded-xl border border-slate-200 flex items-center justify-center text-slate-500 hover:text-emerald-600 hover:border-emerald-200 transition-colors"
              >
                <ChevronLeft size={18} />
              </button>
              <div>
                <h2 className="text-lg font-bold text-slate-900 capitalize">{monthLabel}</h2>
                <p className="text-xs text-slate-400">
                  {filteredEvents.length} actividades registradas
                </p>
              </div>
              <button
                onClick={() =>
                  setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1, 1))
                }
                className="w-10 h-10 rounded-xl border border-slate-200 flex items-center justify-center text-slate-500 hover:text-emerald-600 hover:border-emerald-200 transition-colors"
              >
                <ChevronRight size={18} />
              </button>
            </div>
            <button
              onClick={() => {
                const today = new Date();
                setCurrentMonth(new Date(today.getFullYear(), today.getMonth(), 1));
                setSelectedDateKey(toDateKey(today));
              }}
              className="text-sm font-semibold text-emerald-700 bg-emerald-50 px-4 py-2 rounded-xl border border-emerald-100"
            >
              Ir a hoy
            </button>
          </div>

          <div className="grid grid-cols-7 text-xs text-slate-400 px-6 pt-5 pb-3">
            {WEEK_DAYS.map((day) => (
              <div key={day} className="text-center font-semibold uppercase tracking-wider">
                {day}
              </div>
            ))}
          </div>

          <div className="grid grid-cols-7 gap-2 px-6 pb-6">
            {monthDays.map(({ date, isCurrentMonth }) => {
              const dateKey = toDateKey(date);
              const dayEvents = eventsByDate[dateKey] ?? [];
              const isSelected = dateKey === selectedDateKey;
              const isToday = dateKey === todayKey;
              return (
                <button
                  key={dateKey}
                  onClick={() => setSelectedDateKey(dateKey)}
                  className={`rounded-2xl p-2 border text-left transition-all ${
                    isSelected
                      ? 'bg-emerald-50 border-emerald-200'
                      : 'border-transparent hover:border-slate-200 hover:bg-slate-50'
                  }`}
                >
                  <div className="flex items-center justify-between text-xs font-semibold">
                    <span
                      className={`${
                        isCurrentMonth ? 'text-slate-700' : 'text-slate-300'
                      }`}
                    >
                      {date.getDate()}
                    </span>
                    {isToday && <span className="text-[10px] text-emerald-600">Hoy</span>}
                  </div>
                  {dayEvents.length > 0 && (
                    <div className="mt-2 flex items-center gap-1 flex-wrap">
                      {dayEvents.slice(0, 3).map((event) => (
                        <span
                          key={event.id}
                          className={`w-2 h-2 rounded-full ${typeDotStyle(event.type)}`}
                        ></span>
                      ))}
                      {dayEvents.length > 3 && (
                        <span className="text-[10px] text-slate-400">
                          +{dayEvents.length - 3}
                        </span>
                      )}
                    </div>
                  )}
                </button>
              );
            })}
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-white rounded-3xl border border-slate-100 shadow-sm p-6">
            <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
              <Clock size={20} className="text-emerald-600" />
              Agenda del día
            </h3>
            <p className="text-xs text-slate-400 mt-1">
              {parseDateKey(selectedDateKey).toLocaleDateString('es-ES', {
                weekday: 'long',
                day: 'numeric',
                month: 'long'
              })}
            </p>
            <div className="mt-4 space-y-4">
              {selectedEvents.length > 0 ? (
                selectedEvents.map((event) => (
                  <div
                    key={event.id}
                    className="p-4 rounded-2xl border border-slate-100 bg-slate-50"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <p className="text-sm font-bold text-slate-900">{event.title}</p>
                        <p className="text-xs text-slate-500 mt-1">{event.description}</p>
                      </div>
                      <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${typeBadgeStyle(event.type)}`}>
                        {event.type}
                      </span>
                    </div>
                    <div className="mt-3 flex flex-wrap items-center gap-3 text-xs text-slate-500">
                      <span className="flex items-center gap-1">
                        <Clock size={12} className="text-slate-400" />
                        {event.time}
                      </span>
                      <span className="flex items-center gap-1">
                        <MapPin size={12} className="text-slate-400" />
                        {event.location}
                      </span>
                      <span className="flex items-center gap-1">
                        <Users size={12} className="text-slate-400" />
                        {event.chamber}
                      </span>
                      <span className={`px-2 py-0.5 rounded-full text-[10px] font-semibold ${statusBadgeStyle(event.status)}`}>
                        {event.status}
                      </span>
                    </div>
                  </div>
                ))
              ) : (
                <div className="text-sm text-slate-500 mt-4">
                  No hay actividades registradas para este día.
                </div>
              )}
            </div>
          </div>

          <div className="bg-white rounded-3xl border border-slate-100 shadow-sm p-6">
            <h3 className="text-lg font-bold text-slate-900">Próximos eventos</h3>
            <div className="mt-4 space-y-3">
              {upcomingEvents.length > 0 ? (
                upcomingEvents.map((event) => (
                  <div key={event.id} className="flex items-center justify-between gap-3">
                    <div>
                      <p className="text-sm font-semibold text-slate-800">{event.title}</p>
                      <p className="text-xs text-slate-500">
                        {parseDateKey(event.date).toLocaleDateString('es-ES', {
                          day: 'numeric',
                          month: 'short'
                        })}{' '}
                        • {event.time}
                      </p>
                    </div>
                    <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full ${typeBadgeStyle(event.type)}`}>
                      {event.type}
                    </span>
                  </div>
                ))
              ) : (
                <div className="text-sm text-slate-500">No hay eventos próximos.</div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Calendar;
