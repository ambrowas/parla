
import React from 'react';
import { 
  Users, 
  Building2, 
  TrendingUp, 
  Calendar,
  CheckCircle2,
  AlertCircle
} from 'lucide-react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer, 
  Cell,
  PieChart,
  Pie
} from 'recharts';

const dataChamber = [
  { name: 'Cámara Diputados', value: 100, color: '#10b981' },
  { name: 'Senado', value: 70, color: '#3b82f6' },
];

const dataActivity = [
  { name: 'Ene', house: 4, senate: 3 },
  { name: 'Feb', house: 6, senate: 4 },
  { name: 'Mar', house: 8, senate: 7 },
  { name: 'Abr', house: 5, senate: 5 },
  { name: 'May', house: 9, senate: 8 },
];

const StatCard = ({ title, value, icon: Icon, trend, color }: any) => (
  <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 hover:shadow-md transition-shadow">
    <div className="flex justify-between items-start mb-4">
      <div className={`p-3 rounded-xl ${color}`}>
        <Icon className="text-white" size={24} />
      </div>
      {trend && (
        <span className={`text-xs font-medium px-2 py-1 rounded-full ${trend > 0 ? 'bg-emerald-100 text-emerald-700' : 'bg-red-100 text-red-700'}`}>
          {trend > 0 ? '+' : ''}{trend}%
        </span>
      )}
    </div>
    <h3 className="text-slate-500 text-sm font-medium">{title}</h3>
    <p className="text-2xl font-bold text-slate-900 mt-1">{value}</p>
  </div>
);

const Dashboard: React.FC = () => {
  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">Inicio</h1>
          <p className="text-slate-500">Bienvenido al sistema oficial PARLA del Parlamento de Guinea Ecuatorial.</p>
        </div>
        <div className="flex gap-3">
          <button className="bg-white px-4 py-2 rounded-xl border border-slate-200 text-slate-700 font-medium hover:bg-slate-50 flex items-center gap-2">
            <Calendar size={18} />
            Exportar Informe
          </button>
          <button className="bg-emerald-600 px-4 py-2 rounded-xl text-white font-medium hover:bg-emerald-700 flex items-center gap-2">
            Nueva Sesión
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard title="Total Parlamentarios" value="170" icon={Users} trend={2} color="bg-blue-600" />
        <StatCard title="Comisiones Activas" value="18" icon={Building2} trend={0} color="bg-emerald-600" />
        <StatCard title="Sesiones este mes" value="12" icon={CheckCircle2} trend={15} color="bg-amber-500" />
        <StatCard title="Trámites Pendientes" value="34" icon={AlertCircle} trend={-5} color="bg-rose-500" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
          <h3 className="text-lg font-bold mb-6 flex items-center gap-2">
            <TrendingUp size={20} className="text-blue-500" />
            Actividad Legislativa por Cámara
          </h3>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={dataActivity}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} />
                <Tooltip 
                  contentStyle={{borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'}}
                />
                <Bar dataKey="house" name="Diputados" fill="#10b981" radius={[4, 4, 0, 0]} />
                <Bar dataKey="senate" name="Senado" fill="#3b82f6" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
          <h3 className="text-lg font-bold mb-6">Distribución de Escaños</h3>
          <div className="h-64 relative">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={dataChamber}
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {dataChamber.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
            <div className="absolute inset-0 flex items-center justify-center flex-col pointer-events-none">
              <span className="text-3xl font-bold">170</span>
              <span className="text-xs text-slate-400">Total</span>
            </div>
          </div>
          <div className="mt-4 space-y-3">
             {dataChamber.map((item) => (
               <div key={item.name} className="flex items-center justify-between text-sm">
                 <div className="flex items-center gap-2">
                   <div className="w-3 h-3 rounded-full" style={{backgroundColor: item.color}}></div>
                   <span className="text-slate-600">{item.name}</span>
                 </div>
                 <span className="font-bold">{item.value}</span>
               </div>
             ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
