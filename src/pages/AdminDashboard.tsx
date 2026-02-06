import { DashboardLayout } from '../layout/DashboardLayout';
import { Users, TrendingUp, AlertCircle, Clock, Search } from 'lucide-react';

export const AdminDashboard = () => {
  const stats = [
    { label: 'Active Clients', value: '42', icon: <Users />, color: 'bg-blue-500' },
    { label: 'Pending Audits', value: '12', icon: <Clock />, color: 'bg-trm-accent' },
    { label: 'Critical Cases', value: '3', icon: <AlertCircle />, color: 'bg-trm-error' },
    { label: 'MDR Growth', value: '+18%', icon: <TrendingUp />, color: 'bg-trm-success' },
  ];

  const clients = [
    { name: 'Sarah Montgomery', package: 'Full Service', status: 'Priority', lastAction: '2h ago' },
    { name: 'Michael Chen', package: 'Consultation', status: 'Pending Intake', lastAction: '5h ago' },
    { name: 'The Harrison Family', package: 'Retainer', status: 'Active', lastAction: '1d ago' },
  ];

  return (
    <DashboardLayout>
      {/* Top Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        {stats.map((stat) => (
          <div key={stat.label} className="bg-white p-6 rounded-trm shadow-trm-card flex items-center gap-4 border-b-4" style={{ borderBottomColor: stat.label === 'Critical Cases' ? '#C62828' : '#1E3A28' }}>
            <div className={`p-3 rounded-full bg-trm-background text-trm-primary`}>
              {stat.icon}
            </div>
            <div>
              <p className="text-xs font-bold text-gray-400 uppercase tracking-wider">{stat.label}</p>
              <p className="text-2xl font-bold text-trm-primary">{stat.value}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Case Management Table */}
      <div className="bg-white rounded-trm shadow-trm-card overflow-hidden">
        <div className="p-6 border-b flex justify-between items-center">
          <h3 className="text-xl font-serif text-trm-primary">Client Management System</h3>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
            <input 
              type="text" 
              placeholder="Search dossiers..." 
              className="pl-10 pr-4 py-2 border border-trm-border/30 rounded-trm outline-none focus:border-trm-primary w-64"
            />
          </div>
        </div>
        <table className="w-full text-left">
          <thead className="bg-trm-background">
            <tr className="text-xs font-bold text-trm-primary uppercase">
              <th className="px-6 py-4">Client Dossier</th>
              <th className="px-6 py-4">Service Level</th>
              <th className="px-6 py-4">Logic Status</th>
              <th className="px-6 py-4">Last Activity</th>
              <th className="px-6 py-4 text-right">Management</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-trm-background">
            {clients.map((client) => (
              <tr key={client.name} className="hover:bg-trm-background/50 trm-transition">
                <td className="px-6 py-4 font-bold text-trm-primary">{client.name}</td>
                <td className="px-6 py-4 text-sm">{client.package}</td>
                <td className="px-6 py-4">
                  <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase ${
                    client.status === 'Priority' ? 'bg-trm-error/10 text-trm-error' : 'bg-trm-secondary/10 text-trm-secondary'
                  }`}>
                    {client.status}
                  </span>
                </td>
                <td className="px-6 py-4 text-sm text-gray-500">{client.lastAction}</td>
                <td className="px-6 py-4 text-right">
                  <button className="text-trm-accent font-bold text-xs hover:underline">OPEN FILE</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </DashboardLayout>
  );
};