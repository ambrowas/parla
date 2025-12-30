import React, { useMemo, useState } from 'react';
import { MOCK_COMMITTEES, MOCK_MEMBERS } from '../constants';
import { Chamber, Committee, Parliamentarian } from '../types';
import {
  ArrowLeft,
  Building2,
  ChevronRight,
  Filter,
  Search,
  Users,
  User as UserIcon
} from 'lucide-react';

const StatCard = ({
  label,
  value,
  icon: Icon,
  color
}: {
  label: string;
  value: string | number;
  icon: React.FC<{ size?: number; className?: string }>;
  color: string;
}) => (
  <div className="bg-white rounded-2xl p-5 border border-slate-100 shadow-sm">
    <div className="flex items-center justify-between">
      <div>
        <p className="text-xs uppercase tracking-wide text-slate-400 font-semibold">{label}</p>
        <p className="text-2xl font-bold text-slate-900 mt-1">{value}</p>
      </div>
      <div className={`w-11 h-11 rounded-xl flex items-center justify-center ${color}`}>
        <Icon size={20} className="text-white" />
      </div>
    </div>
  </div>
);

const CommitteeProfile: React.FC<{
  committee: Committee;
  onBack: () => void;
}> = ({ committee, onBack }) => {
  const committeeMembers = useMemo(
    () => MOCK_MEMBERS.filter((member) => member.committees.includes(committee.name)),
    [committee.name]
  );

  const president =
    MOCK_MEMBERS.find((member) => member.id === committee.presidentId) || committeeMembers[0];

  return (
    <div className="animate-in slide-in-from-right duration-300">
      <button
        onClick={onBack}
        className="flex items-center gap-2 text-slate-500 hover:text-emerald-600 mb-6 transition-colors font-medium"
      >
        <ArrowLeft size={20} />
        Volver a Comisiones
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-1 space-y-6">
          <div className="bg-white rounded-3xl p-6 shadow-sm border border-slate-100">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-2xl bg-emerald-600/10 flex items-center justify-center">
                <Building2 className="text-emerald-600" size={24} />
              </div>
              <div>
                <p className="text-xs uppercase tracking-wide text-slate-400 font-semibold">
                  {committee.chamber}
                </p>
                <h2 className="text-xl font-bold text-slate-900 leading-tight">{committee.name}</h2>
              </div>
            </div>
            <p className="text-sm text-slate-500 mt-4">{committee.description}</p>
          </div>

          <div className="bg-white rounded-3xl p-6 shadow-sm border border-slate-100 space-y-4">
            <div className="flex items-center justify-between text-sm text-slate-500">
              <span className="font-medium">Miembros activos</span>
              <span className="font-bold text-slate-900">{committeeMembers.length}</span>
            </div>
            <div className="flex items-center justify-between text-sm text-slate-500">
              <span className="font-medium">Presidencia</span>
              <span className="font-bold text-slate-900">
                {president ? `${president.firstName} ${president.lastName}` : 'Por asignar'}
              </span>
            </div>
            <div className="flex items-center justify-between text-sm text-slate-500">
              <span className="font-medium">Sesiones programadas</span>
              <span className="font-bold text-slate-900">4</span>
            </div>
          </div>
        </div>

        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white rounded-3xl p-8 shadow-sm border border-slate-100">
            <h3 className="text-xl font-bold text-slate-900 mb-6 flex items-center gap-2">
              <Users className="text-emerald-600" size={22} />
              Miembros de la Comisión
            </h3>
            {committeeMembers.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {committeeMembers.map((member) => (
                  <div
                    key={member.id}
                    className="flex items-center gap-4 p-4 rounded-2xl border border-slate-100 bg-slate-50 hover:bg-white hover:border-emerald-200 transition-all"
                  >
                    <img
                      src={member.photoUrl}
                      alt={`${member.firstName} ${member.lastName}`}
                      className="w-14 h-14 rounded-xl object-cover shadow-sm border border-white"
                    />
                    <div>
                      <p className="text-sm font-bold text-slate-900">
                        {member.firstName} {member.lastName}
                      </p>
                      <p className="text-xs text-slate-500">{member.position}</p>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-sm text-slate-500">No hay miembros asignados.</div>
            )}
          </div>

          <div className="bg-white rounded-3xl p-8 shadow-sm border border-slate-100">
            <h3 className="text-xl font-bold text-slate-900 mb-4 flex items-center gap-2">
              <UserIcon className="text-emerald-600" size={22} />
              Funciones y Mandato
            </h3>
            <p className="text-slate-600 leading-relaxed">
              La {committee.name.toLowerCase()} coordina el análisis técnico y político de las
              iniciativas relacionadas con su ámbito, preparando informes y dictámenes para el
              pleno y las mesas directivas.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

const Committees: React.FC = () => {
  const [filter, setFilter] = useState<Chamber | 'ALL'>('ALL');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCommittee, setSelectedCommittee] = useState<Committee | null>(null);

  const committeeMembersCount = useMemo(() => {
    return MOCK_MEMBERS.filter((member) => member.committees.length > 0).length;
  }, []);

  const filteredCommittees = useMemo(() => {
    return MOCK_COMMITTEES.filter((committee) => {
      const matchesFilter = filter === 'ALL' || committee.chamber === filter;
      const matchesSearch = `${committee.name} ${committee.description}`
        .toLowerCase()
        .includes(searchTerm.toLowerCase());
      return matchesFilter && matchesSearch;
    });
  }, [filter, searchTerm]);

  if (selectedCommittee) {
    return (
      <CommitteeProfile
        committee={selectedCommittee}
        onBack={() => setSelectedCommittee(null)}
      />
    );
  }

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 tracking-tight">Comisiones Parlamentarias</h1>
          <p className="text-slate-500">Panel de coordinación y seguimiento de las comisiones activas.</p>
        </div>
        <button className="bg-emerald-600 text-white px-6 py-3 rounded-2xl flex items-center gap-2 hover:bg-emerald-700 transition-all shadow-lg shadow-emerald-600/20 active:scale-95 font-semibold">
          <Building2 size={20} />
          Registrar Comisión
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <StatCard
          label="Comisiones activas"
          value={MOCK_COMMITTEES.length}
          icon={Building2}
          color="bg-emerald-600"
        />
        <StatCard
          label="Miembros con comisión"
          value={committeeMembersCount}
          icon={Users}
          color="bg-blue-600"
        />
        <StatCard
          label="Cobertura institucional"
          value={`${Math.round((committeeMembersCount / MOCK_MEMBERS.length) * 100)}%`}
          icon={UserIcon}
          color="bg-amber-500"
        />
      </div>

      <div className="bg-white p-4 rounded-3xl shadow-sm border border-slate-100 flex flex-wrap items-center gap-6">
        <div className="flex items-center gap-3 bg-slate-50 px-4 py-2.5 rounded-2xl border border-slate-200 min-w-[200px]">
          <Filter size={18} className="text-slate-400" />
          <select
            className="bg-transparent border-none outline-none text-sm font-semibold cursor-pointer text-slate-700 w-full"
            value={filter}
            onChange={(e) => setFilter(e.target.value as Chamber | 'ALL')}
          >
            <option value="ALL">Todas las Cámaras</option>
            <option value={Chamber.HOUSE}>Cámara de Diputados</option>
            <option value={Chamber.SENATE}>Senado</option>
          </select>
        </div>

        <div className="flex-1 min-w-[300px] relative">
          <div className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">
            <Search size={18} />
          </div>
          <input
            type="text"
            placeholder="Buscar comisión por nombre o ámbito..."
            className="w-full bg-slate-50 border border-slate-200 rounded-2xl pl-11 pr-4 py-2.5 text-sm focus:ring-2 focus:ring-emerald-500 focus:bg-white outline-none transition-all placeholder:text-slate-400 font-medium"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {filteredCommittees.map((committee) => {
          const memberCount = MOCK_MEMBERS.filter((member) =>
            member.committees.includes(committee.name)
          ).length;
          return (
            <div
              key={committee.id}
              onClick={() => setSelectedCommittee(committee)}
              className="bg-white rounded-3xl border border-slate-100 shadow-sm p-6 hover:shadow-md transition-shadow cursor-pointer group"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h3 className="text-lg font-bold text-slate-900">{committee.name}</h3>
                  <p className="text-sm text-slate-500 mt-2">{committee.description}</p>
                </div>
                <span
                  className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold ${
                    committee.chamber === Chamber.HOUSE
                      ? 'bg-blue-50 text-blue-700 border border-blue-100'
                      : 'bg-amber-50 text-amber-700 border border-amber-100'
                  }`}
                >
                  {committee.chamber}
                </span>
              </div>
              <div className="mt-5 flex items-center justify-between text-sm text-slate-500">
                <div className="flex items-center gap-2">
                  <Users size={16} className="text-slate-400" />
                  <span className="font-medium">{memberCount} miembros</span>
                </div>
                <button className="flex items-center gap-1 text-emerald-600 font-semibold group-hover:translate-x-1 transition-transform">
                  Ver detalles
                  <ChevronRight size={16} />
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Committees;
