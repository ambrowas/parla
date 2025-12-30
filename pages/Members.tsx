
import React, { useState, useMemo } from 'react';
import { MOCK_MEMBERS } from '../constants';
import { Chamber, Parliamentarian } from '../types';
import { 
  Filter, 
  Search,
  Plus,
  ChevronRight,
  ArrowLeft,
  MapPin,
  Briefcase,
  Calendar,
  Building2,
  ExternalLink,
  User as UserIcon,
  ClipboardList
} from 'lucide-react';

const addDays = (baseDate: Date, days: number) => {
  const next = new Date(baseDate);
  next.setDate(baseDate.getDate() + days);
  return next;
};

const PROVINCE_CODES: Record<string, string> = {
  'Annobón': 'AN',
  'Bioko Norte': 'BN',
  'Bioko Sur': 'BS',
  'Centro Sur': 'CS',
  'Djibloho': 'DJ',
  'Litoral': 'LT',
  'Kie-Ntem': 'KN',
  'Wele-Nzas': 'WN'
};

const formatCircunscripcion = (member: Parliamentarian) => {
  const district = member.district ?? member.province;
  const provinceCode = district === 'Djibloho'
    ? 'DJ'
    : (PROVINCE_CODES[member.province] ?? '—');
  return `${district}, ${provinceCode}`;
};

const buildActivities = (member: Parliamentarian) => {
  const baseDate = new Date(member.joinedDate || '2024-01-01');
  if (Number.isNaN(baseDate.getTime())) {
    return [
      { date: 'Sin fecha', detail: 'Participación en sesión plenaria ordinaria.' },
      { date: 'Sin fecha', detail: 'Reunión de coordinación con equipos técnicos.' },
      { date: 'Sin fecha', detail: 'Presentación de iniciativa parlamentaria.' }
    ];
  }

  const items = [
    {
      date: addDays(baseDate, 45),
      detail: 'Participación en sesión plenaria ordinaria.'
    },
    {
      date: addDays(baseDate, 120),
      detail: 'Reunión de coordinación con equipos técnicos.'
    },
    {
      date: addDays(baseDate, 210),
      detail: 'Presentación de iniciativa parlamentaria.'
    },
    {
      date: addDays(baseDate, 300),
      detail: 'Participación en la III sesión del Parlamento Panafricano, Midrand, Sudáfrica.'
    }
  ];

  return items.map((item) => ({
    date: item.date.toLocaleDateString('es-ES', { year: 'numeric', month: 'short', day: 'numeric' }),
    detail: item.detail
  }));
};

const MemberProfile: React.FC<{ member: Parliamentarian; onBack: () => void }> = ({ member, onBack }) => {
  const activities = buildActivities(member);

  return (
    <div className="animate-in slide-in-from-right duration-300">
      <button 
        onClick={onBack}
        className="flex items-center gap-2 text-slate-500 hover:text-emerald-600 mb-6 transition-colors font-medium"
      >
        <ArrowLeft size={20} />
        Volver al Directorio
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Profile Sidebar */}
        <div className="lg:col-span-1 space-y-6">
          <div className="bg-white rounded-3xl p-6 shadow-sm border border-slate-100 text-center">
            <div className="relative inline-block">
              <img 
                src={member.photoUrl} 
                alt={`${member.firstName} ${member.lastName}`} 
                className="w-48 h-48 rounded-2xl object-cover mx-auto shadow-lg border-4 border-white"
              />
              <div className={`absolute -bottom-2 -right-2 px-3 py-1 rounded-full text-[10px] font-bold uppercase text-white shadow-sm ${member.chamber === Chamber.HOUSE ? 'bg-blue-600' : 'bg-amber-600'}`}>
                {member.chamber === Chamber.HOUSE ? 'Diputado' : 'Senador'}
              </div>
            </div>
            <h2 className="text-2xl font-bold text-slate-900 mt-6">{member.firstName} {member.lastName}</h2>
            <p className="text-emerald-600 font-semibold">{member.position}</p>
            <p className="text-slate-400 text-sm mt-1">{member.party}</p>
          </div>

          <div className="bg-white rounded-3xl p-6 shadow-sm border border-slate-100">
            <h3 className="text-sm font-bold text-slate-400 uppercase tracking-wider mb-4">Detalles de Contacto</h3>
            <div className="space-y-4">
              <div className="flex items-center gap-3 text-slate-600">
                <div className="w-8 h-8 rounded-lg bg-slate-50 flex items-center justify-center text-slate-400">
                  <MapPin size={18} />
                </div>
                <div>
                  <p className="text-xs text-slate-400">Circunscripción</p>
                  <p className="text-sm font-medium">{formatCircunscripcion(member)}</p>
                </div>
              </div>
              <div className="flex items-center gap-3 text-slate-600">
                <div className="w-8 h-8 rounded-lg bg-slate-50 flex items-center justify-center text-slate-400">
                  <Calendar size={18} />
                </div>
                <div>
                  <p className="text-xs text-slate-400">Miembro desde</p>
                  <p className="text-sm font-medium">{new Date(member.joinedDate).toLocaleDateString('es-ES', { year: 'numeric', month: 'long', day: 'numeric' })}</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Profile Main Content */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white rounded-3xl p-8 shadow-sm border border-slate-100">
            <h3 className="text-xl font-bold text-slate-900 mb-6 flex items-center gap-2">
              <UserIcon className="text-emerald-600" size={22} />
              Biografía Parlamentaria
            </h3>
            <div className="prose prose-slate max-w-none text-slate-600 leading-relaxed">
              <p>
                {member.biography || `${member.firstName} ${member.lastName} es un destacado miembro de la ${member.chamber} representando a la circunscripción de ${formatCircunscripcion(member)}. Ha desempeñado un papel crucial en la legislación nacional a través de su participación en diversas comisiones estratégicas.`}
              </p>
              <p className="mt-4">
                Actualmente ocupa el cargo de {member.position} dentro del parlamento, donde aboga por los intereses de sus ciudadanos bajo las siglas del {member.party}.
              </p>
            </div>
          </div>

          <div className="bg-white rounded-3xl p-8 shadow-sm border border-slate-100">
            <h3 className="text-xl font-bold text-slate-900 mb-6 flex items-center gap-2">
              <Building2 className="text-emerald-600" size={22} />
              Comisiones y Grupos de Trabajo
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {member.committees.map((committee, idx) => (
                <div key={idx} className="flex items-center justify-between p-4 rounded-2xl bg-slate-50 border border-slate-100 group hover:bg-white hover:border-emerald-200 transition-all cursor-default">
                  <span className="text-slate-700 font-medium text-sm">{committee}</span>
                  <ExternalLink size={14} className="text-slate-300 group-hover:text-emerald-500" />
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-3xl p-8 shadow-sm border border-slate-100">
            <h3 className="text-xl font-bold text-slate-900 mb-6 flex items-center gap-2">
              <ClipboardList className="text-emerald-600" size={22} />
              Iniciativas y Actividades Institucionales
            </h3>
            <div className="space-y-4">
              {activities.map((activity, idx) => (
                <div key={idx} className="flex items-start gap-4 p-4 rounded-2xl bg-slate-50 border border-slate-100">
                  <div className="text-xs font-semibold text-emerald-700 bg-emerald-50 px-3 py-1 rounded-full whitespace-nowrap">
                    {activity.date}
                  </div>
                  <p className="text-sm text-slate-600">{activity.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const Members: React.FC = () => {
  const [filter, setFilter] = useState<Chamber | 'ALL'>('ALL');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedMember, setSelectedMember] = useState<Parliamentarian | null>(null);

  const filteredMembers = useMemo(() => {
    return MOCK_MEMBERS.filter(m => {
      const matchesFilter = filter === 'ALL' || m.chamber === filter;
      const matchesSearch = `${m.firstName} ${m.lastName} ${m.district ?? ''} ${m.province} ${m.party}`.toLowerCase().includes(searchTerm.toLowerCase());
      return matchesFilter && matchesSearch;
    });
  }, [filter, searchTerm]);

  if (selectedMember) {
    return <MemberProfile member={selectedMember} onBack={() => setSelectedMember(null)} />;
  }

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 tracking-tight">Directorio de Parlamentarios</h1>
          <p className="text-slate-500">Gestión centralizada del personal de la Cámara de los Diputados y el Senado.</p>
        </div>
        <button className="bg-emerald-600 text-white px-6 py-3 rounded-2xl flex items-center gap-2 hover:bg-emerald-700 transition-all shadow-lg shadow-emerald-600/20 active:scale-95 font-semibold">
          <Plus size={20} />
          Registrar Parlamentario
        </button>
      </div>

      <div className="bg-white p-4 rounded-3xl shadow-sm border border-slate-100 flex flex-wrap items-center gap-6">
        <div className="flex items-center gap-3 bg-slate-50 px-4 py-2.5 rounded-2xl border border-slate-200 min-w-[200px]">
          <Filter size={18} className="text-slate-400" />
          <select 
            className="bg-transparent border-none outline-none text-sm font-semibold cursor-pointer text-slate-700 w-full"
            value={filter}
            onChange={(e) => setFilter(e.target.value as any)}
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
            placeholder="Buscar por nombre, provincia, cargo o partido..." 
            className="w-full bg-slate-50 border border-slate-200 rounded-2xl pl-11 pr-4 py-2.5 text-sm focus:ring-2 focus:ring-emerald-500 focus:bg-white outline-none transition-all placeholder:text-slate-400 font-medium"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      <div className="bg-white rounded-3xl border border-slate-100 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50/50 border-b border-slate-100">
                <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-wider">Parlamentario</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-wider">Cámara</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-wider">Cargo</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-wider">Distrito</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-wider">Partido</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-wider"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {filteredMembers.length > 0 ? (
                filteredMembers.map((member) => (
                  <tr 
                    key={member.id} 
                    onClick={() => setSelectedMember(member)}
                    className="hover:bg-slate-50/80 transition-colors cursor-pointer group"
                  >
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center gap-3">
                        <img 
                          src={member.photoUrl} 
                          alt={member.firstName} 
                          className="w-10 h-10 rounded-xl object-cover ring-2 ring-white shadow-sm"
                        />
                        <div>
                          <div className="text-sm font-bold text-slate-900">{member.firstName} {member.lastName}</div>
                          <div className="text-[10px] text-slate-400 uppercase font-medium tracking-tight">ID: {member.id.padStart(4, '0')}</div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold ${
                        member.chamber === Chamber.HOUSE 
                        ? 'bg-blue-50 text-blue-700 border border-blue-100' 
                        : 'bg-amber-50 text-amber-700 border border-amber-100'
                      }`}>
                        {member.chamber}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-600 font-medium">
                      {member.position}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center gap-1.5 text-sm text-slate-600">
                        <MapPin size={14} className="text-slate-400" />
                        {formatCircunscripcion(member)}
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center gap-2">
                        <div className="w-2 h-2 rounded-full bg-emerald-500"></div>
                        <span className="text-sm font-medium text-slate-600">{member.party}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-right">
                      <button className="p-2 rounded-lg text-slate-300 group-hover:text-emerald-600 group-hover:bg-emerald-50 transition-all">
                        <ChevronRight size={18} />
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={6} className="px-6 py-20 text-center">
                    <div className="max-w-xs mx-auto">
                      <div className="bg-slate-50 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                        <Search size={24} className="text-slate-300" />
                      </div>
                      <h3 className="text-slate-900 font-bold">No se encontraron resultados</h3>
                      <p className="text-slate-500 text-sm mt-1">Prueba a ajustar los términos de búsqueda o filtros.</p>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
        <div className="bg-slate-50/50 px-6 py-4 border-t border-slate-100 flex items-center justify-between">
           <p className="text-xs text-slate-500">Mostrando <span className="font-bold">{filteredMembers.length}</span> de <span className="font-bold">{MOCK_MEMBERS.length}</span> parlamentarios</p>
           <div className="flex gap-2">
             <button disabled className="px-3 py-1 rounded-lg border border-slate-200 bg-white text-xs font-medium text-slate-400 disabled:opacity-50">Anterior</button>
             <button disabled className="px-3 py-1 rounded-lg border border-slate-200 bg-white text-xs font-medium text-slate-700 disabled:opacity-50">Siguiente</button>
           </div>
        </div>
      </div>
    </div>
  );
};

export default Members;
