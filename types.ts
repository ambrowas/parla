
export enum Chamber {
  HOUSE = 'Cámara de los Diputados',
  SENATE = 'Senado'
}

export type EventChamber = Chamber | 'Ambas Cámaras';

export enum Gender {
  MALE = 'Masculino',
  FEMALE = 'Femenino'
}

export enum EventType {
  SESSION = 'Sesión',
  EVENT = 'Evento'
}

export enum EventStatus {
  SCHEDULED = 'Programada',
  CONFIRMED = 'Confirmada',
  IN_PROGRESS = 'En curso',
  COMPLETED = 'Realizada',
  PREPARING = 'En preparación'
}

export interface Parliamentarian {
  id: string;
  firstName: string;
  lastName: string;
  chamber: Chamber;
  party: string;
  province: string;
  district?: string;
  position: string;
  photoUrl: string;
  biography?: string;
  committees: string[];
  joinedDate: string;
}

export interface Committee {
  id: string;
  name: string;
  description: string;
  presidentId: string;
  chamber: Chamber;
}

export interface CalendarEvent {
  id: string;
  title: string;
  date: string;
  time: string;
  type: EventType;
  chamber: EventChamber;
  location: string;
  status: EventStatus;
  description: string;
  committee?: string;
}

export interface HRDashboardStats {
  totalMembers: number;
  houseMembers: number;
  senateMembers: number;
  genderRatio: { male: number; female: number };
  activeCommittees: number;
}
