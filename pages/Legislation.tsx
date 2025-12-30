import React, { useMemo, useState } from 'react';
import {
  BookOpen,
  FileText,
  Filter,
  Gavel,
  Layers,
  Search
} from 'lucide-react';

type LegislationSectionId = 'archive' | 'pending' | 'projects' | 'future';

type LegislationItem = {
  id: string;
  title: string;
  code: string;
  chamber: 'Cámara de los Diputados' | 'Senado' | 'Ambas Cámaras';
  category: string;
  status: string;
  date: string;
  promoter: string;
  summary: string;
  author?: string;
  authorNational?: string;
  publicationYear?: string;
  editorial?: string;
  fileUrl?: string;
};

type LegislationSection = {
  id: LegislationSectionId;
  name: string;
  description: string;
  icon: React.FC<{ size?: number; className?: string }>;
  items: LegislationItem[];
};

const ARCHIVE_LIBRARY = [
  {
    fileName: '010_ley-de-hidrocarburos.pdf',
    title: 'LEY DE HIDROCARBUROS',
    author: 'GOBIERNO DE GUINEA ECUATORIAL',
    authorNational: '🇬🇶',
    publicationYear: '2006',
    editorial: 'BOLETIN OFICIAL DEL ESTADO'
  },
  {
    fileName: 'LEY GENERALDE TRABAJO VIGENTE EN GUINEA ECUATORIAL (1).pdf',
    title: 'LEY DE ORDENAMIENTO GENERAL DEL TRABAJO',
    author: 'GOBIERNO DE GUINEA ECUATORIAL',
    authorNational: '🇬🇶',
    publicationYear: '2014',
    editorial: 'BOLETIN OFICIAL DEL ESTADO'
  },
  {
    fileName: 'ley_de_proteccion_de_datos_personales_22_july_2016.pdf',
    title: 'LEY DE PROTECCION DE DATOS PERSONALES',
    author: 'GOBIERNO DE GUINEA ECUATORIAL',
    authorNational: '🇬🇶',
    publicationYear: '2016',
    editorial: 'BOLETIN OFICIAL DEL ESTADO'
  },
  {
    fileName: 'Law on NGO.pdf',
    title: 'LEY DE REGIMEN DE ORGANIZACIONES NO GUBERNAMENTALES',
    author: 'GOBIERNO DE GUINEA ECUATORIAL',
    authorNational: '🇬🇶',
    publicationYear: '1999',
    editorial: 'BOLETIN OFICIAL DEL ESTADO'
  },
  {
    fileName: 'LEY DE SERVICIO EXTERIOR (FINAL).pdf',
    title: 'LEY DE SERVICIO EXTERIOR',
    author: 'GOBIERNO DE GUINEA ECUATORIAL',
    authorNational: '🇬🇶',
    publicationYear: '2019',
    editorial: 'BOLETIN OFICIAL DEL ESTADO'
  },
  {
    fileName: 'LEY-TRIBUTARIA-1.pdf',
    title: 'LEY REGULADORA DEL SISTEMA TRIBUTARIO / LEY DE CONDONACION DE DEUDAS TRIBUTARIAS',
    author: 'GOBIERNO DE GUINEA ECUATORIAL',
    authorNational: '🇬🇶',
    publicationYear: '2004 / 2017',
    editorial: 'BOLETIN OFICIAL DEL ESTADO'
  },
  {
    fileName: 'LEY GENERAL DE DEPORTE.pdf',
    title: 'LEY GENERAL DEL DEPORTE',
    author: 'GOBIERNO DE GUINEA ECUATORIAL',
    authorNational: '🇬🇶',
    publicationYear: '2020',
    editorial: 'BOLETIN OFICIAL DEL ESTADO'
  },
  {
    fileName: 'Ley_4_de_1992_sobre_libertad_de_reunion_y_manifestacion.pdf',
    title: 'LEY N4/1992 SOBRE LIBERTAD DE REUNION Y MANIFESTACION',
    author: 'GOBIERNO DE GUINEA ECUATORIAL',
    authorNational: '🇬🇶',
    publicationYear: '1992',
    editorial: 'BOLETIN OFICIAL DEL ESTADO'
  },
  {
    fileName: 'Ley_Fundamental_Guinea_Ecuatorial.pdf',
    title: 'LEY FUNDAMENTAL DE GUINEA ECUATORIAL',
    author: 'GOBIERNO DE GUINEA ECUATORIAL',
    authorNational: '🇬🇶',
    publicationYear: '2012',
    editorial: 'BOLETIN OFICIAL DEL ESTADO'
  },
  {
    fileName: 'Ley 5-1997 de 19 de Mayo de extradicion en Guinea Ecuatorial.pdf',
    title: 'LEY NO.5/1997 POR LA QUE SE REGULA LA EXTRADICION EN GUINEA ECUATORIAL',
    author: 'GOBIERNO DE GUINEA ECUATORIAL',
    authorNational: '🇬🇶',
    publicationYear: '1997',
    editorial: 'BOLETIN OFICIAL DEL ESTADO'
  }
];

const ARCHIVE_ITEMS: LegislationItem[] = ARCHIVE_LIBRARY.map((entry, index) => ({
  id: `arch-${index + 1}`,
  title: entry.title,
  code: `L-${String(index + 1).padStart(3, '0')}`,
  chamber: 'Ambas Cámaras',
  category: 'Archivo legislativo',
  status: 'Vigente',
  date: '',
  promoter: 'Archivo Legislativo',
  summary: 'Documento oficial disponible en el repositorio legislativo.',
  author: entry.author,
  authorNational: entry.authorNational,
  publicationYear: entry.publicationYear,
  editorial: entry.editorial,
  fileUrl: encodeURI(`/leyes/${entry.fileName}`)
}));

const SECTIONS: LegislationSection[] = [
  {
    id: 'archive',
    name: 'Archivo de Leyes',
    description: 'Normas promulgadas y vigentes para consulta.',
    icon: FileText,
    items: ARCHIVE_ITEMS
  },
  {
    id: 'pending',
    name: 'Leyes en Trámite',
    description: 'Expedientes activos en comisión o en debate plenario.',
    icon: Gavel,
    items: [
      {
        id: 'tram-001',
        title: 'Reforma de la Ley de Contratación Pública',
        code: 'T-2025-04',
        chamber: 'Cámara de los Diputados',
        category: 'Administración',
        status: 'En comisión',
        date: '2025-07-28',
        promoter: 'Comisión de Asuntos Jurídicos',
        summary: 'Actualiza los procesos de contratación y transparencia de compras estatales.'
      },
      {
        id: 'tram-002',
        title: 'Ley de Impulso a la Agricultura Familiar',
        code: 'T-2025-07',
        chamber: 'Senado',
        category: 'Agricultura',
        status: 'En consulta',
        date: '2025-07-20',
        promoter: 'Comisión de Agricultura',
        summary: 'Establece incentivos para la producción local y la seguridad alimentaria.'
      },
      {
        id: 'tram-003',
        title: 'Ley de Energía y Recursos Naturales',
        code: 'T-2025-11',
        chamber: 'Ambas Cámaras',
        category: 'Energía',
        status: 'En debate',
        date: '2025-08-04',
        promoter: 'Comisión de Energía',
        summary: 'Define el marco regulatorio para explotación y transición energética.'
      },
      {
        id: 'tram-004',
        title: 'Ley de Protección del Patrimonio Cultural',
        code: 'T-2025-09',
        chamber: 'Cámara de los Diputados',
        category: 'Cultura',
        status: 'En comisión',
        date: '2025-07-30',
        promoter: 'Comisión de Educación y Cultura',
        summary: 'Regula la protección de bienes culturales y memorias históricas.'
      }
    ]
  },
  {
    id: 'projects',
    name: 'Proyectos de Ley',
    description: 'Proyectos listos para calendarizar en agenda legislativa.',
    icon: Layers,
    items: [
      {
        id: 'proj-001',
        title: 'Proyecto de Ley de Juventud y Empleo',
        code: 'P-2025-03',
        chamber: 'Ambas Cámaras',
        category: 'Empleo',
        status: 'Listo para agenda',
        date: '2025-06-12',
        promoter: 'Comisión de Juventud y Empleo',
        summary: 'Promueve programas de inserción laboral y emprendimiento juvenil.'
      },
      {
        id: 'proj-002',
        title: 'Proyecto de Ley de Movilidad y Transporte',
        code: 'P-2025-05',
        chamber: 'Cámara de los Diputados',
        category: 'Transporte',
        status: 'En validación técnica',
        date: '2025-06-22',
        promoter: 'Comisión de Infraestructuras',
        summary: 'Define estándares de movilidad urbana e interprovincial.'
      },
      {
        id: 'proj-003',
        title: 'Proyecto de Ley de Modernización Administrativa',
        code: 'P-2025-08',
        chamber: 'Senado',
        category: 'Administración',
        status: 'Pendiente de dictamen',
        date: '2025-06-30',
        promoter: 'Comisión de Asuntos Jurídicos',
        summary: 'Fortalece la digitalización y simplificación de trámites públicos.'
      },
      {
        id: 'proj-004',
        title: 'Proyecto de Ley de Desarrollo Turístico',
        code: 'P-2025-10',
        chamber: 'Ambas Cámaras',
        category: 'Turismo',
        status: 'Listo para agenda',
        date: '2025-07-05',
        promoter: 'Comisión de Economía',
        summary: 'Define incentivos para inversión turística sostenible.'
      }
    ]
  },
  {
    id: 'future',
    name: 'Iniciativas Futuras',
    description: 'Agenda preliminar de propuestas y líneas estratégicas.',
    icon: BookOpen,
    items: [
      {
        id: 'fut-001',
        title: 'Iniciativa de Ley de Transformación Digital',
        code: 'F-2026-01',
        chamber: 'Ambas Cámaras',
        category: 'Tecnología',
        status: 'En diseño',
        date: '2025-10-15',
        promoter: 'Administración General',
        summary: 'Plan de transformación digital para servicios parlamentarios.'
      },
      {
        id: 'fut-002',
        title: 'Iniciativa de Ley de Igualdad y Cohesión Social',
        code: 'F-2026-02',
        chamber: 'Senado',
        category: 'Asuntos Sociales',
        status: 'En consulta interinstitucional',
        date: '2025-10-28',
        promoter: 'Comisión de Sanidad',
        summary: 'Marco de políticas para inclusión social y equidad territorial.'
      },
      {
        id: 'fut-003',
        title: 'Iniciativa de Ley de Economía Azul',
        code: 'F-2026-03',
        chamber: 'Cámara de los Diputados',
        category: 'Economía',
        status: 'En análisis',
        date: '2025-11-10',
        promoter: 'Comisión de Economía',
        summary: 'Estrategia para desarrollo sostenible de recursos marítimos.'
      },
      {
        id: 'fut-004',
        title: 'Iniciativa de Ley de Resiliencia Climática',
        code: 'F-2026-04',
        chamber: 'Ambas Cámaras',
        category: 'Medio Ambiente',
        status: 'En análisis',
        date: '2025-11-22',
        promoter: 'Comisión de Agricultura y Medio Ambiente',
        summary: 'Lineamientos para adaptación climática y protección ambiental.'
      }
    ]
  }
];

const statusStyle = (status: string) => {
  if (status === 'Vigente') return 'bg-emerald-50 text-emerald-700 border border-emerald-100';
  if (status === 'En debate') return 'bg-blue-50 text-blue-700 border border-blue-100';
  if (status === 'En comisión') return 'bg-amber-50 text-amber-700 border border-amber-100';
  if (status === 'En consulta') return 'bg-indigo-50 text-indigo-700 border border-indigo-100';
  return 'bg-slate-50 text-slate-600 border border-slate-200';
};

const chamberStyle = (chamber: LegislationItem['chamber']) => {
  if (chamber === 'Cámara de los Diputados') return 'bg-blue-50 text-blue-700 border border-blue-100';
  if (chamber === 'Senado') return 'bg-amber-50 text-amber-700 border border-amber-100';
  return 'bg-emerald-50 text-emerald-700 border border-emerald-100';
};

const formatDate = (value: string) => {
  const parsed = new Date(`${value}T00:00:00`);
  if (!value || Number.isNaN(parsed.getTime())) return 'Sin fecha';
  return parsed.toLocaleDateString('es-ES', {
    day: 'numeric',
    month: 'short',
    year: 'numeric'
  });
};

const formatPublicationYear = (item: LegislationItem) => item.publicationYear ?? '';

const Legislation: React.FC = () => {
  const [activeSection, setActiveSection] = useState<LegislationSectionId>('archive');
  const [chamberFilter, setChamberFilter] = useState<'ALL' | LegislationItem['chamber']>('ALL');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedPdf, setSelectedPdf] = useState<LegislationItem | null>(null);

  const currentSection = useMemo(
    () => SECTIONS.find((section) => section.id === activeSection) ?? SECTIONS[0],
    [activeSection]
  );

  const filteredItems = useMemo(() => {
    return currentSection.items.filter((item) => {
      const matchesChamber = chamberFilter === 'ALL' || item.chamber === chamberFilter;
      const haystack = `${item.title} ${item.summary} ${item.code} ${item.category} ${item.promoter} ${item.author ?? ''} ${item.editorial ?? ''}`
        .toLowerCase()
        .includes(searchTerm.toLowerCase());
      return matchesChamber && haystack;
    });
  }, [currentSection, chamberFilter, searchTerm]);

  const totalItems = useMemo(
    () => SECTIONS.reduce((sum, section) => sum + section.items.length, 0),
    []
  );

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 tracking-tight">Legislación</h1>
          <p className="text-slate-500">
            Repositorio de normas, expedientes y agenda legislativa del Parlamento.
          </p>
        </div>
        <button className="bg-emerald-600 text-white px-6 py-3 rounded-2xl flex items-center gap-2 hover:bg-emerald-700 transition-all shadow-lg shadow-emerald-600/20 active:scale-95 font-semibold">
          <FileText size={20} />
          Registrar expediente
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white rounded-2xl p-5 border border-slate-100 shadow-sm">
          <p className="text-xs uppercase tracking-wide text-slate-400 font-semibold">Documentos totales</p>
          <p className="text-2xl font-bold text-slate-900 mt-1">{totalItems}</p>
        </div>
        <div className="bg-white rounded-2xl p-5 border border-slate-100 shadow-sm">
          <p className="text-xs uppercase tracking-wide text-slate-400 font-semibold">Leyes en trámite</p>
          <p className="text-2xl font-bold text-slate-900 mt-1">
            {SECTIONS.find((section) => section.id === 'pending')?.items.length ?? 0}
          </p>
        </div>
        <div className="bg-white rounded-2xl p-5 border border-slate-100 shadow-sm">
          <p className="text-xs uppercase tracking-wide text-slate-400 font-semibold">Proyectos próximos</p>
          <p className="text-2xl font-bold text-slate-900 mt-1">
            {SECTIONS.find((section) => section.id === 'projects')?.items.length ?? 0}
          </p>
        </div>
      </div>

      <div className="bg-white rounded-3xl border border-slate-100 shadow-sm p-2 flex flex-wrap gap-2">
        {SECTIONS.map((section) => {
          const Icon = section.icon;
          return (
            <button
              key={section.id}
              onClick={() => setActiveSection(section.id)}
              className={`flex items-center gap-2 px-4 py-2 rounded-2xl text-sm font-semibold transition-all ${
                section.id === currentSection.id
                  ? 'bg-emerald-600 text-white'
                  : 'text-slate-600 hover:bg-slate-100'
              }`}
            >
              <Icon size={16} />
              {section.name}
            </button>
          );
        })}
      </div>

      <div className="bg-white p-4 rounded-3xl shadow-sm border border-slate-100 flex flex-wrap items-center gap-6">
        <div className="flex items-center gap-3 bg-slate-50 px-4 py-2.5 rounded-2xl border border-slate-200 min-w-[220px]">
          <Filter size={18} className="text-slate-400" />
          <select
            className="bg-transparent border-none outline-none text-sm font-semibold cursor-pointer text-slate-700 w-full"
            value={chamberFilter}
            onChange={(event) =>
              setChamberFilter(event.target.value as 'ALL' | LegislationItem['chamber'])
            }
          >
            <option value="ALL">Todas las cámaras</option>
            <option value="Cámara de los Diputados">Cámara de los Diputados</option>
            <option value="Senado">Senado</option>
            <option value="Ambas Cámaras">Ambas Cámaras</option>
          </select>
        </div>

        <div className="flex-1 min-w-[260px] relative">
          <div className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">
            <Search size={18} />
          </div>
          <input
            type="text"
            placeholder={`Buscar en ${currentSection.name.toLowerCase()}...`}
            className="w-full bg-slate-50 border border-slate-200 rounded-2xl pl-11 pr-4 py-2.5 text-sm focus:ring-2 focus:ring-emerald-500 focus:bg-white outline-none transition-all placeholder:text-slate-400 font-medium"
            value={searchTerm}
            onChange={(event) => setSearchTerm(event.target.value)}
          />
        </div>
      </div>

      <div className="bg-white rounded-3xl border border-slate-100 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50/50 border-b border-slate-100">
                <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-wider">
                  Documento
                </th>
                <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-wider">
                  Código
                </th>
                <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-wider">
                  Cámara
                </th>
                <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-wider">
                  Estado
                </th>
                <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-wider">
                  Fecha
                </th>
                <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-wider">
                  Archivo
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {filteredItems.length > 0 ? (
                filteredItems.map((item) => (
                  <tr
                    key={item.id}
                    onClick={() => item.fileUrl && setSelectedPdf(item)}
                    className={`transition-colors ${
                      item.fileUrl ? 'hover:bg-emerald-50/60 cursor-pointer' : 'hover:bg-slate-50'
                    }`}
                  >
                    <td className="px-6 py-4">
                      <div className="flex items-start gap-3">
                        <div className="w-10 h-10 rounded-xl bg-emerald-50 flex items-center justify-center text-emerald-600">
                          <FileText size={18} />
                        </div>
                        <div>
                          <p className="text-sm font-bold text-slate-900 uppercase">{item.title}</p>
                          <p className="text-xs text-slate-400">{item.summary}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-semibold text-slate-600">
                      {item.code}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`px-2.5 py-0.5 rounded-full text-xs font-semibold ${chamberStyle(item.chamber)}`}>
                        {item.chamber}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`px-2.5 py-0.5 rounded-full text-xs font-semibold ${statusStyle(item.status)}`}>
                        {item.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-500">
                      {formatPublicationYear(item) || formatDate(item.date)}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-500">
                      {item.fileUrl ? (
                        <span className="inline-flex items-center gap-2 text-emerald-600 font-semibold">
                          PDF
                        </span>
                      ) : (
                        'Sin adjunto'
                      )}
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={6} className="px-6 py-16 text-center text-slate-500">
                    No hay expedientes que coincidan con los filtros seleccionados.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
      {selectedPdf?.fileUrl && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-6">
          <div className="bg-white rounded-3xl shadow-xl w-full max-w-5xl h-[80vh] flex flex-col overflow-hidden">
            <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100">
              <div>
                <p className="text-xs uppercase tracking-wide text-slate-400 font-semibold">
                  Vista previa
                </p>
                <h3 className="text-lg font-bold text-slate-900">{selectedPdf.title}</h3>
              </div>
              <div className="flex items-center gap-3">
                <a
                  href={selectedPdf.fileUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="text-sm font-semibold text-emerald-600 hover:text-emerald-700"
                >
                  Abrir en nueva pestaña
                </a>
                <button
                  onClick={() => setSelectedPdf(null)}
                  className="text-sm font-semibold text-slate-500 hover:text-slate-700"
                >
                  Cerrar
                </button>
              </div>
            </div>
            <iframe title={selectedPdf.title} src={selectedPdf.fileUrl} className="flex-1 w-full" />
          </div>
        </div>
      )}
    </div>
  );
};

export default Legislation;
