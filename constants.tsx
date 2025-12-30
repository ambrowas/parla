
import { Chamber, Parliamentarian, Committee, CalendarEvent, EventStatus, EventType } from './types';
import diputadosData from './diputados.json';
import senadoresData from './senadores.json';

type MemberEntry = {
  name: string;
  party?: string;
  province?: string;
  district?: string;
  committees?: string[];
  joinedDate?: string;
  position?: string;
  biography?: string;
  photoUrl?: string;
};

type SenadoresData = {
  natos: MemberEntry[];
  designados: MemberEntry[];
  electos: MemberEntry[];
};

const DEFAULT_PARTY = 'Sin datos';
const DEFAULT_PROVINCE = 'Sin datos';
const DEFAULT_JOINED_DATE = '2022-01-01';

const SENATE_POSITION_BY_GROUP: Record<keyof SenadoresData, string> = {
  natos: 'Senador nato',
  designados: 'Senador designado',
  electos: 'Senador electo'
};

const buildPhotoSeed = (name: string) => {
  const normalized = name
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-zA-Z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '')
    .toLowerCase();

  return normalized || 'parlamentario';
};

const splitDisplayName = (fullName: string) => {
  const honorificMatch = fullName.match(/^(Don|Doña)\s+/);
  const honorific = honorificMatch ? honorificMatch[1] : null;
  const withoutHonorific = honorificMatch ? fullName.slice(honorificMatch[0].length).trim() : fullName.trim();
  const parts = withoutHonorific.split(/\s+/);
  const givenName = parts.shift() ?? '';
  const rest = parts.join(' ');
  return {
    firstName: honorific ? `${honorific} ${givenName}`.trim() : givenName,
    lastName: rest
  };
};

const toParliamentarian = (
  entry: MemberEntry,
  id: string,
  chamber: Chamber,
  position: string
): Parliamentarian => {
  const { firstName, lastName } = splitDisplayName(entry.name);
  const committees = entry.committees && entry.committees.length ? entry.committees : [];
  return {
    id,
    firstName,
    lastName,
    chamber,
    party: entry.party || DEFAULT_PARTY,
    province: entry.province || DEFAULT_PROVINCE,
    district: entry.district,
    position: entry.position || position,
    photoUrl: entry.photoUrl || `https://picsum.photos/seed/${buildPhotoSeed(entry.name)}/200/200`,
    biography: entry.biography,
    committees,
    joinedDate: entry.joinedDate || DEFAULT_JOINED_DATE
  };
};

const buildMembers = (): Parliamentarian[] => {
  const members: Parliamentarian[] = [];
  let idCounter = 1;

  diputadosData.diputados.forEach((entry) => {
    members.push(toParliamentarian(entry, String(idCounter++), Chamber.HOUSE, 'Diputado'));
  });

  const senateData = senadoresData as SenadoresData;
  (Object.keys(senateData) as Array<keyof SenadoresData>).forEach((group) => {
    const position = SENATE_POSITION_BY_GROUP[group];
    senateData[group].forEach((entry) => {
      members.push(toParliamentarian(entry, String(idCounter++), Chamber.SENATE, position));
    });
  });

  return members;
};

export const MOCK_MEMBERS: Parliamentarian[] = buildMembers();

type CommitteeCatalogEntry = Omit<Committee, 'presidentId'>;

const COMMITTEE_CATALOG: CommitteeCatalogEntry[] = [
  {
    id: 'c1',
    name: 'Comisión de Economía, Comercio, Hacienda y Presupuesto',
    description: 'Supervisa la política económica, el comercio y la ejecución presupuestaria.',
    chamber: Chamber.HOUSE
  },
  {
    id: 'c2',
    name: 'Comisión de Asuntos Jurídicos e Institucionales',
    description: 'Revisa iniciativas legislativas, reformas y el marco institucional.',
    chamber: Chamber.SENATE
  },
  {
    id: 'c3',
    name: 'Comisión de Educación, Cultura y Deportes',
    description: 'Impulsa políticas educativas, culturales y de promoción deportiva.',
    chamber: Chamber.HOUSE
  },
  {
    id: 'c4',
    name: 'Comisión de Sanidad y Asuntos Sociales',
    description: 'Evalúa programas de salud pública y protección social.',
    chamber: Chamber.SENATE
  },
  {
    id: 'c5',
    name: 'Comisión de Infraestructuras, Transportes y Obras Públicas',
    description: 'Supervisa planes de infraestructuras, movilidad y obras públicas.',
    chamber: Chamber.HOUSE
  },
  {
    id: 'c6',
    name: 'Comisión de Defensa y Seguridad',
    description: 'Da seguimiento a la política de defensa, seguridad y orden público.',
    chamber: Chamber.SENATE
  },
  {
    id: 'c7',
    name: 'Comisión de Agricultura, Ganadería y Medio Ambiente',
    description: 'Promueve el desarrollo rural, la ganadería y la sostenibilidad ambiental.',
    chamber: Chamber.HOUSE
  },
  {
    id: 'c8',
    name: 'Comisión de Asuntos Exteriores y Cooperación',
    description: 'Coordina la agenda internacional y la cooperación bilateral.',
    chamber: Chamber.SENATE
  },
  {
    id: 'c9',
    name: 'Comisión de Energía y Recursos Naturales',
    description: 'Supervisa la política energética y la gestión de recursos naturales.',
    chamber: Chamber.HOUSE
  },
  {
    id: 'c10',
    name: 'Comisión de Juventud y Empleo',
    description: 'Define prioridades para empleo juvenil, formación y emprendimiento.',
    chamber: Chamber.SENATE
  },
  {
    id: 'c11',
    name: 'Comisión de Ruegos y Sugerencias',
    description: 'Canaliza propuestas ciudadanas y recomendaciones al pleno.',
    chamber: Chamber.HOUSE
  }
];

const pickCommitteePresidentId = (committee: CommitteeCatalogEntry) => {
  const committeeMember = MOCK_MEMBERS.find(
    (member) => member.chamber === committee.chamber && member.committees.includes(committee.name)
  );
  const fallbackMember = MOCK_MEMBERS.find((member) => member.chamber === committee.chamber) || MOCK_MEMBERS[0];
  return (committeeMember || fallbackMember)?.id ?? '1';
};

export const MOCK_COMMITTEES: Committee[] = COMMITTEE_CATALOG.map((committee) => ({
  ...committee,
  presidentId: pickCommitteePresidentId(committee)
}));

export const MOCK_EVENTS: CalendarEvent[] = [
  {
    id: 'e1',
    title: 'Sesión plenaria ordinaria',
    date: '2025-08-12',
    time: '09:30',
    type: EventType.SESSION,
    chamber: Chamber.HOUSE,
    location: 'Hemiciclo, Malabo',
    status: EventStatus.CONFIRMED,
    description: 'Debate y votación de iniciativas legislativas prioritarias.'
  },
  {
    id: 'e2',
    title: 'Sesión plenaria del Senado',
    date: '2025-08-14',
    time: '10:00',
    type: EventType.SESSION,
    chamber: Chamber.SENATE,
    location: 'Sala de Plenos, Malabo',
    status: EventStatus.SCHEDULED,
    description: 'Revisión de informes de comisiones y agenda de control.'
  },
  {
    id: 'e3',
    title: 'Audiencia pública sobre infraestructuras',
    date: '2025-08-16',
    time: '11:00',
    type: EventType.EVENT,
    chamber: 'Ambas Cámaras',
    location: 'Centro de Conferencias, Malabo',
    status: EventStatus.PREPARING,
    description: 'Diálogo con sectores técnicos sobre proyectos estratégicos.',
    committee: 'Comisión de Infraestructuras, Transportes y Obras Públicas'
  },
  {
    id: 'e4',
    title: 'Comparecencia del Ministerio de Sanidad',
    date: '2025-08-19',
    time: '12:00',
    type: EventType.EVENT,
    chamber: Chamber.SENATE,
    location: 'Sala de Comisiones, Malabo',
    status: EventStatus.CONFIRMED,
    description: 'Seguimiento de programas de salud y protección social.',
    committee: 'Comisión de Sanidad y Asuntos Sociales'
  },
  {
    id: 'e5',
    title: 'Sesión conjunta de apertura del periodo',
    date: '2025-08-22',
    time: '09:00',
    type: EventType.SESSION,
    chamber: 'Ambas Cámaras',
    location: 'Palacio de Conferencias, Malabo',
    status: EventStatus.SCHEDULED,
    description: 'Apertura oficial del periodo de sesiones ordinarias.'
  },
  {
    id: 'e6',
    title: 'Mesa de coordinación parlamentaria',
    date: '2025-08-25',
    time: '16:00',
    type: EventType.EVENT,
    chamber: Chamber.HOUSE,
    location: 'Sala de Presidencia, Malabo',
    status: EventStatus.CONFIRMED,
    description: 'Revisión de agenda y prioridades legislativas.'
  },
  {
    id: 'e7',
    title: 'Foro de juventud y empleo',
    date: '2025-08-27',
    time: '10:30',
    type: EventType.EVENT,
    chamber: 'Ambas Cámaras',
    location: 'Centro Cultural, Bata',
    status: EventStatus.SCHEDULED,
    description: 'Escucha activa con líderes juveniles y sector privado.',
    committee: 'Comisión de Juventud y Empleo'
  },
  {
    id: 'e8',
    title: 'Sesión de control al Gobierno',
    date: '2025-09-02',
    time: '09:00',
    type: EventType.SESSION,
    chamber: Chamber.HOUSE,
    location: 'Hemiciclo, Malabo',
    status: EventStatus.CONFIRMED,
    description: 'Interpelaciones y comparecencias programadas.'
  },
  {
    id: 'e9',
    title: 'Reunión de comisión económica',
    date: '2025-09-05',
    time: '14:30',
    type: EventType.EVENT,
    chamber: Chamber.HOUSE,
    location: 'Sala de Comisiones, Malabo',
    status: EventStatus.PREPARING,
    description: 'Informe preliminar sobre el presupuesto anual.',
    committee: 'Comisión de Economía, Comercio, Hacienda y Presupuesto'
  },
  {
    id: 'e10',
    title: 'Sesión extraordinaria del Senado',
    date: '2025-09-10',
    time: '11:00',
    type: EventType.SESSION,
    chamber: Chamber.SENATE,
    location: 'Sala de Plenos, Malabo',
    status: EventStatus.SCHEDULED,
    description: 'Tratamiento de asuntos urgentes de interés nacional.'
  },
  {
    id: 'e11',
    title: 'Jornada de cooperación internacional',
    date: '2025-09-12',
    time: '09:30',
    type: EventType.EVENT,
    chamber: 'Ambas Cámaras',
    location: 'Centro de Conferencias, Malabo',
    status: EventStatus.CONFIRMED,
    description: 'Encuentro con delegaciones internacionales.',
    committee: 'Comisión de Asuntos Exteriores y Cooperación'
  },
  {
    id: 'e12',
    title: 'Sesión de clausura del periodo',
    date: '2025-09-20',
    time: '10:00',
    type: EventType.SESSION,
    chamber: 'Ambas Cámaras',
    location: 'Palacio de Conferencias, Malabo',
    status: EventStatus.SCHEDULED,
    description: 'Balance legislativo y cierre del periodo ordinario.'
  }
];
