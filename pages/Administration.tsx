import React, { useMemo, useState } from 'react';
import {
  AlertCircle,
  Briefcase,
  Building2,
  Calendar,
  CheckCircle2,
  ChevronRight,
  Clock,
  MapPin,
  Plane,
  ShieldCheck,
  Users
} from 'lucide-react';

type OrgPerson = {
  id: string;
  name: string;
  role: string;
  unit: string;
  photoUrl: string;
};

type OrgSection = {
  id: string;
  title: string;
  description: string;
  people: OrgPerson[];
};

type Organ = {
  id: string;
  name: string;
  tagline: string;
  leadership: OrgPerson[];
  sections: OrgSection[];
};

type AdminTab = 'administracion' | 'gestion';

type LeaveRequest = {
  id: string;
  name: string;
  role: string;
  unit: string;
  type: string;
  startDate: string;
  endDate: string;
  days: number;
  status: string;
  approver: string;
  photoUrl: string;
};

type TravelMission = {
  id: string;
  name: string;
  role: string;
  destination: string;
  purpose: string;
  startDate: string;
  endDate: string;
  status: string;
  budget: number;
  transport: string;
  photoUrl: string;
};

const buildPhotoUrl = (gender: 'female' | 'male', filename: string) =>
  encodeURI(`/images/fotos_funcionarios/${gender}/${filename}`);

const ORGANS: Organ[] = [
  {
    id: 'house',
    name: 'Cámara de Diputados',
    tagline: 'Dirección política y administrativa de la Cámara.',
    leadership: [
      {
        id: 'house-1',
        name: 'Don Luis Bioko Dougan',
        role: 'Presidente de la Cámara',
        unit: 'Dirección Política',
        photoUrl: buildPhotoUrl('male', 'Luis Bioko Dougan.jpg')
      },
      {
        id: 'house-2',
        name: 'Doña María Inmaculada Avomo Obama',
        role: 'Primera Vicepresidenta',
        unit: 'Dirección Política',
        photoUrl: buildPhotoUrl('female', 'Maria Inmaculada Avomo Obama.jpg')
      },
      {
        id: 'house-3',
        name: 'Don Gabriel Epiko Massoko',
        role: 'Segundo Vicepresidente',
        unit: 'Dirección Política',
        photoUrl: buildPhotoUrl('male', 'Gabriel Epiko Massoko.jpg')
      },
      {
        id: 'house-4',
        name: 'Doña Jessica Esono Obama',
        role: 'Secretaria General',
        unit: 'Dirección Política',
        photoUrl: buildPhotoUrl('female', 'Jessica Esono Obama.jpg')
      }
    ],
    sections: [
      {
        id: 'house-admin',
        title: 'Dirección Administrativa',
        description: 'Gestión financiera, RRHH, logística y soporte operativo.',
        people: [
          {
            id: 'house-admin-1',
            name: 'Don Anselmo Medina Sisa',
            role: 'Director de Administración',
            unit: 'Administración',
            photoUrl: buildPhotoUrl('male', 'Anselmo Medina Sisa.jpg')
          },
          {
            id: 'house-admin-2',
            name: 'Doña Jovita Nchama',
            role: 'Directora de Recursos Humanos',
            unit: 'Administración',
            photoUrl: buildPhotoUrl('female', 'jovita.webp')
          },
          {
            id: 'house-admin-3',
            name: 'Don Santiago Abaga Nchama',
            role: 'Director de Logística y Compras',
            unit: 'Administración',
            photoUrl: buildPhotoUrl('male', 'Santiago Abaga Nchama.jpg')
          },
          {
            id: 'house-admin-4',
            name: 'Doña Marina Ela Miko',
            role: 'Directora de Finanzas',
            unit: 'Administración',
            photoUrl: buildPhotoUrl('female', 'marina.jpg')
          }
        ]
      },
      {
        id: 'house-support',
        title: 'Unidades de Apoyo',
        description: 'Protocolos, comunicación y soporte técnico.',
        people: [
          {
            id: 'house-support-1',
            name: 'Don Jaime Mba Esono',
            role: 'Jefe de Protocolo',
            unit: 'Apoyo',
            photoUrl: buildPhotoUrl('male', 'jaime.webp')
          },
          {
            id: 'house-support-2',
            name: 'Doña Carla Ndong Avomo',
            role: 'Jefa de Comunicación',
            unit: 'Apoyo',
            photoUrl: buildPhotoUrl('female', 'Carla Ndong Avomo .jpg')
          },
          {
            id: 'house-support-3',
            name: 'Don Francisco Mba Nguema',
            role: 'Jefe de Archivo y Registro',
            unit: 'Apoyo',
            photoUrl: buildPhotoUrl('male', 'francisco.webp')
          }
        ]
      }
    ]
  },
  {
    id: 'senate',
    name: 'Senado',
    tagline: 'Dirección institucional y secretaría administrativa del Senado.',
    leadership: [
      {
        id: 'senate-1',
        name: 'Doña Teresa Efua Asangono',
        role: 'Presidenta del Senado',
        unit: 'Dirección Política',
        photoUrl: buildPhotoUrl('female', 'istockphoto-854972852-612x612.jpg')
      },
      {
        id: 'senate-2',
        name: 'Don Juan Moka Ebong',
        role: 'Primer Vicepresidente',
        unit: 'Dirección Política',
        photoUrl: buildPhotoUrl('male', 'juan.webp')
      },
      {
        id: 'senate-3',
        name: 'Doña Felisa Ndong Mangué',
        role: 'Segunda Vicepresidenta',
        unit: 'Dirección Política',
        photoUrl: buildPhotoUrl('female', '47f6209c-4a34-5b82-a98e-42b83306471a.jpg')
      },
      {
        id: 'senate-4',
        name: 'Don Luis Mekomo',
        role: 'Secretario General',
        unit: 'Dirección Política',
        photoUrl: buildPhotoUrl('male', '10f1907b-2567-564d-b1ad-0ade96af1083.jpg')
      }
    ],
    sections: [
      {
        id: 'senate-admin',
        title: 'Dirección Administrativa',
        description: 'Soporte administrativo, presupuesto y gestión interna.',
        people: [
          {
            id: 'senate-admin-1',
            name: 'Doña Purificación Nse',
            role: 'Directora de Administración',
            unit: 'Administración',
            photoUrl: buildPhotoUrl('female', '47f6209c-4a34-5b82-a98e-42b83306471a (1).jpg')
          },
          {
            id: 'senate-admin-2',
            name: 'Don Mateo Nchama',
            role: 'Director de Finanzas',
            unit: 'Administración',
            photoUrl: buildPhotoUrl('male', 'portrait-of-happy-young-african-male-employee-posing-in-office-2G380NH.jpg')
          },
          {
            id: 'senate-admin-3',
            name: 'Doña Nuria Ovono',
            role: 'Directora de Recursos Humanos',
            unit: 'Administración',
            photoUrl: buildPhotoUrl('female', '0b226c450798410ac541646c86ec31afd840e5beab817a5d84fa821e7db61981ec84c3b4a3f072a7a2e1899c9fb06c6e1100923c7f61b5f47b672810f2b7a26e63944db82a978b5e3aad57519ffde795536ef9574b392a38b475651047ddc952.jpeg')
          },
          {
            id: 'senate-admin-4',
            name: 'Don Ricardo Mba Obiang',
            role: 'Director de Servicios Generales',
            unit: 'Administración',
            photoUrl: buildPhotoUrl('male', 'conductor.webp')
          }
        ]
      },
      {
        id: 'senate-support',
        title: 'Unidades de Apoyo',
        description: 'Apoyo técnico, protocolo y asesoría institucional.',
        people: [
          {
            id: 'senate-support-1',
            name: 'Doña Amelia Miko',
            role: 'Jefa de Protocolo',
            unit: 'Apoyo',
            photoUrl: buildPhotoUrl('female', 'marina.jpg')
          },
          {
            id: 'senate-support-2',
            name: 'Don Samuel Ndong',
            role: 'Jefe de Comunicación',
            unit: 'Apoyo',
            photoUrl: buildPhotoUrl('male', 'african-american-employee-typing-laptop-happy-positive-blogger-guy-glasses-sitting-desk-writing-213944961.webp')
          },
          {
            id: 'senate-support-3',
            name: 'Doña Emilia Sialo',
            role: 'Jefa de Asesoría Jurídica',
            unit: 'Apoyo',
            photoUrl: buildPhotoUrl('female', 'Jessica Esono Obama.jpg')
          }
        ]
      }
    ]
  },
  {
    id: 'general',
    name: 'Administración General',
    tagline: 'Coordinación transversal de recursos y soporte institucional.',
    leadership: [
      {
        id: 'general-1',
        name: 'Don Armando Ela Nsue',
        role: 'Secretario General del Parlamento',
        unit: 'Dirección General',
        photoUrl: buildPhotoUrl('male', 'Mandombe .webp')
      },
      {
        id: 'general-2',
        name: 'Doña Carmen Ngomo',
        role: 'Directora del Gabinete',
        unit: 'Dirección General',
        photoUrl: buildPhotoUrl('female', 'jovita.webp')
      },
      {
        id: 'general-3',
        name: 'Don Celestino Eyang',
        role: 'Inspector General',
        unit: 'Dirección General',
        photoUrl: buildPhotoUrl('male', '0b226c450798410ac541646c86ec31afd840e5beab817a5d84fa821e7db61981ec84c3b4a3f072a7a2e1899c9fb06c6e962a060e99cd69ebf5a6df24a6d76ada3c60c4069605e933df4763a5cb54048899737e19d0b88fda7271e3899f3d08e4.jpeg')
      }
    ],
    sections: [
      {
        id: 'general-admin',
        title: 'Direcciones Transversales',
        description: 'Gestión estratégica de operaciones, tecnología y finanzas.',
        people: [
          {
            id: 'general-admin-1',
            name: 'Doña Belinda Nchama',
            role: 'Directora de Tecnología',
            unit: 'Dirección Transversal',
            photoUrl: buildPhotoUrl('female', '0b226c450798410ac541646c86ec31afd840e5beab817a5d84fa821e7db61981ec84c3b4a3f072a7a2e1899c9fb06c6e1100923c7f61b5f47b672810f2b7a26e63944db82a978b5e3aad57519ffde795536ef9574b392a38b475651047ddc952.jpeg')
          },
          {
            id: 'general-admin-2',
            name: 'Don Nicolás Mbomio',
            role: 'Director de Operaciones',
            unit: 'Dirección Transversal',
            photoUrl: buildPhotoUrl('male', 'Santiago Abaga Nchama.jpg')
          },
          {
            id: 'general-admin-3',
            name: 'Doña Victoria Nsue',
            role: 'Directora de Planificación',
            unit: 'Dirección Transversal',
            photoUrl: buildPhotoUrl('female', '47f6209c-4a34-5b82-a98e-42b83306471a (1).jpg')
          },
          {
            id: 'general-admin-4',
            name: 'Don Tomás Nguema',
            role: 'Director Financiero',
            unit: 'Dirección Transversal',
            photoUrl: buildPhotoUrl('male', '10f1907b-2567-564d-b1ad-0ade96af1083.jpg')
          }
        ]
      },
      {
        id: 'general-support',
        title: 'Unidades de Apoyo Estratégico',
        description: 'Comunicación institucional, protocolo y cooperación.',
        people: [
          {
            id: 'general-support-1',
            name: 'Doña Lucía Ayeto',
            role: 'Jefa de Comunicación Institucional',
            unit: 'Apoyo Estratégico',
            photoUrl: buildPhotoUrl('female', 'Jessica Esono Obama.jpg')
          },
          {
            id: 'general-support-2',
            name: 'Don Rodrigo Nsue',
            role: 'Jefe de Protocolo Institucional',
            unit: 'Apoyo Estratégico',
            photoUrl: buildPhotoUrl('male', 'Gabriel Epiko Massoko.jpg')
          },
          {
            id: 'general-support-3',
            name: 'Doña Emilia Mba',
            role: 'Jefa de Cooperación',
            unit: 'Apoyo Estratégico',
            photoUrl: buildPhotoUrl('female', 'istockphoto-854972852-612x612.jpg')
          }
        ]
      }
    ]
  }
];

const LEAVE_REQUESTS: LeaveRequest[] = [
  {
    id: 'leave-1',
    name: 'Doña Jovita Nchama',
    role: 'Directora de Recursos Humanos',
    unit: 'Administración',
    type: 'Vacaciones',
    startDate: '2025-08-18',
    endDate: '2025-08-30',
    days: 10,
    status: 'Pendiente',
    approver: 'Don Anselmo Medina Sisa',
    photoUrl: buildPhotoUrl('female', 'jovita.webp')
  },
  {
    id: 'leave-2',
    name: 'Don Santiago Abaga Nchama',
    role: 'Director de Logística y Compras',
    unit: 'Administración',
    type: 'Permiso especial',
    startDate: '2025-08-05',
    endDate: '2025-08-07',
    days: 3,
    status: 'Aprobado',
    approver: 'Doña Marina Ela Miko',
    photoUrl: buildPhotoUrl('male', 'Santiago Abaga Nchama.jpg')
  },
  {
    id: 'leave-3',
    name: 'Doña Carla Ndong Avomo',
    role: 'Jefa de Comunicación',
    unit: 'Apoyo',
    type: 'Permiso médico',
    startDate: '2025-08-02',
    endDate: '2025-08-04',
    days: 2,
    status: 'En revisión',
    approver: 'Doña Jessica Esono Obama',
    photoUrl: buildPhotoUrl('female', 'Carla Ndong Avomo .jpg')
  },
  {
    id: 'leave-4',
    name: 'Don Francisco Mba Nguema',
    role: 'Jefe de Archivo y Registro',
    unit: 'Apoyo',
    type: 'Vacaciones',
    startDate: '2025-09-01',
    endDate: '2025-09-12',
    days: 10,
    status: 'Aprobado',
    approver: 'Don Luis Bioko Dougan',
    photoUrl: buildPhotoUrl('male', 'francisco.webp')
  },
  {
    id: 'leave-5',
    name: 'Doña Emilia Sialo',
    role: 'Jefa de Asesoría Jurídica',
    unit: 'Apoyo',
    type: 'Permiso personal',
    startDate: '2025-08-12',
    endDate: '2025-08-13',
    days: 1,
    status: 'Rechazado',
    approver: 'Don Luis Mekomo',
    photoUrl: buildPhotoUrl('female', 'Jessica Esono Obama.jpg')
  }
];

const TRAVEL_MISSIONS: TravelMission[] = [
  {
    id: 'trip-1',
    name: 'Don Luis Bioko Dougan',
    role: 'Presidente de la Cámara',
    destination: 'Madrid, España',
    purpose: 'Encuentro interparlamentario',
    startDate: '2025-09-12',
    endDate: '2025-09-16',
    status: 'Aprobada',
    budget: 4200000,
    transport: 'Aéreo',
    photoUrl: buildPhotoUrl('male', 'Luis Bioko Dougan.jpg')
  },
  {
    id: 'trip-2',
    name: 'Doña Teresa Efua Asangono',
    role: 'Presidenta del Senado',
    destination: 'Addis Abeba, Etiopía',
    purpose: 'Foro de cooperación regional',
    startDate: '2025-09-20',
    endDate: '2025-09-25',
    status: 'En validación',
    budget: 5600000,
    transport: 'Aéreo',
    photoUrl: buildPhotoUrl('female', 'istockphoto-854972852-612x612.jpg')
  },
  {
    id: 'trip-3',
    name: 'Don Gabriel Epiko Massoko',
    role: 'Segundo Vicepresidente',
    destination: 'Bata, Guinea Ecuatorial',
    purpose: 'Supervisión de sede parlamentaria',
    startDate: '2025-08-22',
    endDate: '2025-08-24',
    status: 'En curso',
    budget: 950000,
    transport: 'Terrestre',
    photoUrl: buildPhotoUrl('male', 'Gabriel Epiko Massoko.jpg')
  },
  {
    id: 'trip-4',
    name: 'Doña Belinda Nchama',
    role: 'Directora de Tecnología',
    destination: 'Malabo, Guinea Ecuatorial',
    purpose: 'Reunión de modernización digital',
    startDate: '2025-08-15',
    endDate: '2025-08-16',
    status: 'Aprobada',
    budget: 320000,
    transport: 'Terrestre',
    photoUrl: buildPhotoUrl('female', '0b226c450798410ac541646c86ec31afd840e5beab817a5d84fa821e7db61981ec84c3b4a3f072a7a2e1899c9fb06c6e1100923c7f61b5f47b672810f2b7a26e63944db82a978b5e3aad57519ffde795536ef9574b392a38b475651047ddc952.jpeg')
  },
  {
    id: 'trip-5',
    name: 'Don Rodrigo Nsue',
    role: 'Jefe de Protocolo Institucional',
    destination: 'Libreville, Gabón',
    purpose: 'Misión de protocolo y coordinación',
    startDate: '2025-10-03',
    endDate: '2025-10-07',
    status: 'Pendiente',
    budget: 2600000,
    transport: 'Aéreo',
    photoUrl: buildPhotoUrl('male', 'Gabriel Epiko Massoko.jpg')
  }
];

const statusBadgeStyle = (status: string) => {
  if (status === 'Aprobado' || status === 'Aprobada') return 'bg-emerald-50 text-emerald-700 border border-emerald-100';
  if (status === 'Pendiente') return 'bg-amber-50 text-amber-700 border border-amber-100';
  if (status === 'En revisión' || status === 'En validación') return 'bg-blue-50 text-blue-700 border border-blue-100';
  if (status === 'En curso') return 'bg-indigo-50 text-indigo-700 border border-indigo-100';
  if (status === 'Rechazado') return 'bg-rose-50 text-rose-700 border border-rose-100';
  return 'bg-slate-50 text-slate-600 border border-slate-200';
};

const formatRange = (start: string, end: string) => {
  const startDate = new Date(`${start}T00:00:00`);
  const endDate = new Date(`${end}T00:00:00`);
  if (Number.isNaN(startDate.getTime()) || Number.isNaN(endDate.getTime())) return 'Sin fecha';
  const startText = startDate.toLocaleDateString('es-ES', { day: 'numeric', month: 'short' });
  const endText = endDate.toLocaleDateString('es-ES', { day: 'numeric', month: 'short' });
  return `${startText} - ${endText}`;
};

const formatCurrency = (value: number) =>
  new Intl.NumberFormat('es-ES', { style: 'currency', currency: 'XAF', maximumFractionDigits: 0 }).format(value);

const OrgCard: React.FC<{ person: OrgPerson; highlight?: boolean }> = ({ person, highlight }) => (
  <div
    className={`flex items-center gap-4 p-4 rounded-2xl border transition-all ${
      highlight ? 'border-emerald-200 bg-emerald-50/70' : 'border-slate-100 bg-white'
    }`}
  >
    <img
      src={person.photoUrl}
      alt={person.name}
      className="w-14 h-14 rounded-xl object-cover shadow-sm border border-white"
    />
    <div>
      <p className="text-[11px] uppercase tracking-wide text-slate-400 font-semibold">{person.unit}</p>
      <p className="text-sm font-bold text-slate-900">{person.name}</p>
      <p className="text-xs text-slate-500">{person.role}</p>
    </div>
  </div>
);

const OrgSectionCard: React.FC<OrgSection> = ({ title, description, people }) => (
  <div className="bg-white rounded-3xl border border-slate-100 shadow-sm p-6">
    <div className="flex items-start justify-between gap-3">
      <div>
        <h3 className="text-lg font-bold text-slate-900">{title}</h3>
        <p className="text-sm text-slate-500 mt-1">{description}</p>
      </div>
      <span className="text-xs font-semibold px-3 py-1 rounded-full bg-slate-100 text-slate-600">
        {people.length} puestos
      </span>
    </div>
    <div className="mt-5 grid grid-cols-1 md:grid-cols-2 gap-4">
      {people.map((person) => (
        <OrgCard key={person.id} person={person} />
      ))}
    </div>
  </div>
);

const Administration: React.FC = () => {
  const [activeOrganId, setActiveOrganId] = useState(ORGANS[0].id);
  const [activeTab, setActiveTab] = useState<AdminTab>('administracion');
  const activeOrgan = useMemo(
    () => ORGANS.find((organ) => organ.id === activeOrganId) ?? ORGANS[0],
    [activeOrganId]
  );

  const leadershipLead = activeOrgan.leadership[0];
  const leadershipTeam = activeOrgan.leadership.slice(1);
  const totalPositions = activeOrgan.leadership.length + activeOrgan.sections.reduce((sum, section) => sum + section.people.length, 0);
  const leaveStats = useMemo(() => ({
    pending: LEAVE_REQUESTS.filter((item) => item.status === 'Pendiente').length,
    approved: LEAVE_REQUESTS.filter((item) => item.status === 'Aprobado').length,
    review: LEAVE_REQUESTS.filter((item) => item.status === 'En revisión').length
  }), []);
  const travelStats = useMemo(() => ({
    pending: TRAVEL_MISSIONS.filter((item) => item.status === 'Pendiente').length,
    approved: TRAVEL_MISSIONS.filter((item) => item.status === 'Aprobada').length,
    active: TRAVEL_MISSIONS.filter((item) => item.status === 'En curso').length
  }), []);

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 tracking-tight">Administración</h1>
          <p className="text-slate-500">
            Organigramas de dirección y gestión administrativa por órgano parlamentario.
          </p>
        </div>
        <button className="bg-emerald-600 text-white px-6 py-3 rounded-2xl flex items-center gap-2 hover:bg-emerald-700 transition-all shadow-lg shadow-emerald-600/20 active:scale-95 font-semibold">
          <Briefcase size={20} />
          Actualizar Organigrama
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <button
          onClick={() => setActiveTab('administracion')}
          className={`px-6 py-4 rounded-2xl border text-left transition-all ${
            activeTab === 'administracion'
              ? 'bg-emerald-600 text-white border-emerald-600 shadow-lg shadow-emerald-600/30'
              : 'bg-white text-slate-700 border-slate-200 hover:border-emerald-200'
          }`}
        >
          <p className="text-xs uppercase tracking-wide font-semibold opacity-80">Administración</p>
          <p className="text-lg font-bold mt-1">Dirección y Organigrama</p>
          <p className="text-sm mt-1 opacity-80">Estructura de liderazgo y unidades de apoyo.</p>
        </button>
        <button
          onClick={() => setActiveTab('gestion')}
          className={`px-6 py-4 rounded-2xl border text-left transition-all ${
            activeTab === 'gestion'
              ? 'bg-emerald-600 text-white border-emerald-600 shadow-lg shadow-emerald-600/30'
              : 'bg-white text-slate-700 border-slate-200 hover:border-emerald-200'
          }`}
        >
          <p className="text-xs uppercase tracking-wide font-semibold opacity-80">Gestión Administrativa</p>
          <p className="text-lg font-bold mt-1">Permisos, Vacaciones y Misiones</p>
          <p className="text-sm mt-1 opacity-80">Seguimiento de solicitudes y viajes oficiales.</p>
        </button>
      </div>

      {activeTab === 'administracion' ? (
        <>
          <div className="flex flex-wrap gap-3">
            {ORGANS.map((organ) => (
              <button
                key={organ.id}
                onClick={() => setActiveOrganId(organ.id)}
                className={`px-4 py-2 rounded-xl text-sm font-semibold border transition-all ${
                  organ.id === activeOrgan.id
                    ? 'bg-emerald-600 text-white border-emerald-600'
                    : 'bg-white text-slate-600 border-slate-200 hover:border-emerald-200 hover:text-emerald-700'
                }`}
              >
                {organ.name}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-white rounded-2xl p-5 border border-slate-100 shadow-sm">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs uppercase tracking-wide text-slate-400 font-semibold">Puestos clave</p>
                  <p className="text-2xl font-bold text-slate-900 mt-1">{totalPositions}</p>
                </div>
                <div className="w-11 h-11 rounded-xl flex items-center justify-center bg-emerald-600">
                  <Users size={20} className="text-white" />
                </div>
              </div>
            </div>
            <div className="bg-white rounded-2xl p-5 border border-slate-100 shadow-sm">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs uppercase tracking-wide text-slate-400 font-semibold">Dirección política</p>
                  <p className="text-2xl font-bold text-slate-900 mt-1">{activeOrgan.leadership.length}</p>
                </div>
                <div className="w-11 h-11 rounded-xl flex items-center justify-center bg-blue-600">
                  <ShieldCheck size={20} className="text-white" />
                </div>
              </div>
            </div>
            <div className="bg-white rounded-2xl p-5 border border-slate-100 shadow-sm">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs uppercase tracking-wide text-slate-400 font-semibold">Dirección administrativa</p>
                  <p className="text-2xl font-bold text-slate-900 mt-1">
                    {activeOrgan.sections.reduce((sum, section) => sum + section.people.length, 0)}
                  </p>
                </div>
                <div className="w-11 h-11 rounded-xl flex items-center justify-center bg-amber-500">
                  <Building2 size={20} className="text-white" />
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-3xl border border-slate-100 shadow-sm p-6">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-xl font-bold text-slate-900">Dirección de {activeOrgan.name}</h2>
                <p className="text-sm text-slate-500 mt-1">{activeOrgan.tagline}</p>
              </div>
              <span className="inline-flex items-center gap-2 text-sm font-semibold text-emerald-700 bg-emerald-50 px-3 py-1 rounded-full">
                Organigrama vigente
                <ChevronRight size={16} />
              </span>
            </div>

            <div className="mt-8 flex flex-col items-center">
              {leadershipLead && <OrgCard person={leadershipLead} highlight />}
              <div className="w-px h-6 bg-slate-200"></div>
              <div className="w-full flex justify-center">
                <div className="w-2/3 h-px bg-slate-200"></div>
              </div>
              <div className="mt-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 w-full">
                {leadershipTeam.map((person) => (
                  <OrgCard key={person.id} person={person} />
                ))}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
            {activeOrgan.sections.map((section) => (
              <OrgSectionCard key={section.id} {...section} />
            ))}
          </div>
        </>
      ) : (
        <>
          <div className="pt-2">
            <div>
              <h2 className="text-2xl font-bold text-slate-900">Gestión Administrativa</h2>
              <p className="text-slate-500 mt-1">
                Control operativo de permisos, vacaciones, viajes y misiones institucionales.
              </p>
            </div>
          </div>

          <div className="bg-white rounded-3xl border border-slate-100 shadow-sm p-6">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
              <div>
                <h3 className="text-xl font-bold text-slate-900">Gestión de Permisos y Vacaciones</h3>
                <p className="text-sm text-slate-500 mt-1">Seguimiento de solicitudes y aprobaciones.</p>
              </div>
              <button className="bg-emerald-600 text-white px-4 py-2 rounded-xl text-sm font-semibold hover:bg-emerald-700 transition-all">
                Registrar solicitud
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
              <div className="bg-slate-50 rounded-2xl p-4 border border-slate-100 flex items-center justify-between">
                <div>
                  <p className="text-xs text-slate-400 uppercase font-semibold">Pendientes</p>
                  <p className="text-2xl font-bold text-slate-900 mt-1">{leaveStats.pending}</p>
                </div>
                <AlertCircle className="text-amber-500" size={24} />
              </div>
              <div className="bg-slate-50 rounded-2xl p-4 border border-slate-100 flex items-center justify-between">
                <div>
                  <p className="text-xs text-slate-400 uppercase font-semibold">En revisión</p>
                  <p className="text-2xl font-bold text-slate-900 mt-1">{leaveStats.review}</p>
                </div>
                <Clock className="text-blue-500" size={24} />
              </div>
              <div className="bg-slate-50 rounded-2xl p-4 border border-slate-100 flex items-center justify-between">
                <div>
                  <p className="text-xs text-slate-400 uppercase font-semibold">Aprobadas</p>
                  <p className="text-2xl font-bold text-slate-900 mt-1">{leaveStats.approved}</p>
                </div>
                <CheckCircle2 className="text-emerald-600" size={24} />
              </div>
            </div>

            <div className="mt-6 overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-slate-50/50 border-b border-slate-100">
                    <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-wider">Funcionario</th>
                    <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-wider">Tipo</th>
                    <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-wider">Fechas</th>
                    <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-wider">Días</th>
                    <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-wider">Estado</th>
                    <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-wider">Responsable</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-50">
                  {LEAVE_REQUESTS.map((request) => (
                    <tr key={request.id} className="hover:bg-slate-50">
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <img src={request.photoUrl} alt={request.name} className="w-10 h-10 rounded-xl object-cover" />
                          <div>
                            <p className="text-sm font-bold text-slate-900">{request.name}</p>
                            <p className="text-xs text-slate-400">{request.role}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4 text-sm text-slate-600 font-semibold">{request.type}</td>
                      <td className="px-6 py-4 text-sm text-slate-500">
                        <span className="inline-flex items-center gap-1">
                          <Calendar size={12} className="text-slate-400" />
                          {formatRange(request.startDate, request.endDate)}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-sm text-slate-500">{request.days}</td>
                      <td className="px-6 py-4">
                        <span className={`px-2.5 py-0.5 rounded-full text-xs font-semibold ${statusBadgeStyle(request.status)}`}>
                          {request.status}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-sm text-slate-500">{request.approver}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="bg-white rounded-3xl border border-slate-100 shadow-sm p-6">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
              <div>
                <h3 className="text-xl font-bold text-slate-900">Gestión de Viajes y Misiones</h3>
                <p className="text-sm text-slate-500 mt-1">Planificación y seguimiento de misiones oficiales.</p>
              </div>
              <button className="bg-emerald-600 text-white px-4 py-2 rounded-xl text-sm font-semibold hover:bg-emerald-700 transition-all">
                Registrar misión
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
              <div className="bg-slate-50 rounded-2xl p-4 border border-slate-100 flex items-center justify-between">
                <div>
                  <p className="text-xs text-slate-400 uppercase font-semibold">Pendientes</p>
                  <p className="text-2xl font-bold text-slate-900 mt-1">{travelStats.pending}</p>
                </div>
                <AlertCircle className="text-amber-500" size={24} />
              </div>
              <div className="bg-slate-50 rounded-2xl p-4 border border-slate-100 flex items-center justify-between">
                <div>
                  <p className="text-xs text-slate-400 uppercase font-semibold">En curso</p>
                  <p className="text-2xl font-bold text-slate-900 mt-1">{travelStats.active}</p>
                </div>
                <Plane className="text-blue-500" size={24} />
              </div>
              <div className="bg-slate-50 rounded-2xl p-4 border border-slate-100 flex items-center justify-between">
                <div>
                  <p className="text-xs text-slate-400 uppercase font-semibold">Aprobadas</p>
                  <p className="text-2xl font-bold text-slate-900 mt-1">{travelStats.approved}</p>
                </div>
                <CheckCircle2 className="text-emerald-600" size={24} />
              </div>
            </div>

            <div className="mt-6 overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-slate-50/50 border-b border-slate-100">
                    <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-wider">Delegado</th>
                    <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-wider">Destino</th>
                    <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-wider">Fechas</th>
                    <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-wider">Motivo</th>
                    <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-wider">Estado</th>
                    <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-wider">Presupuesto</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-50">
                  {TRAVEL_MISSIONS.map((mission) => (
                    <tr key={mission.id} className="hover:bg-slate-50">
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <img src={mission.photoUrl} alt={mission.name} className="w-10 h-10 rounded-xl object-cover" />
                          <div>
                            <p className="text-sm font-bold text-slate-900">{mission.name}</p>
                            <p className="text-xs text-slate-400">{mission.role}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4 text-sm text-slate-600">
                        <span className="inline-flex items-center gap-1">
                          <MapPin size={12} className="text-slate-400" />
                          {mission.destination}
                        </span>
                        <p className="text-xs text-slate-400 mt-1">{mission.transport}</p>
                      </td>
                      <td className="px-6 py-4 text-sm text-slate-500">
                        <span className="inline-flex items-center gap-1">
                          <Calendar size={12} className="text-slate-400" />
                          {formatRange(mission.startDate, mission.endDate)}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-sm text-slate-500">{mission.purpose}</td>
                      <td className="px-6 py-4">
                        <span className={`px-2.5 py-0.5 rounded-full text-xs font-semibold ${statusBadgeStyle(mission.status)}`}>
                          {mission.status}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-sm text-slate-500">{formatCurrency(mission.budget)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default Administration;
