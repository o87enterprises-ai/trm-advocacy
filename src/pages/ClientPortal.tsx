import { DashboardLayout } from '../layout/DashboardLayout';
import { FileUp, Clock, AlertCircle, CheckCircle2 } from 'lucide-react';

export const ClientPortal = () => {
  return (
    <DashboardLayout>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Status Card */}
        <div className="md:col-span-2 bg-white p-6 rounded-trm shadow-trm-card border border-trm-background">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-xl font-serif text-trm-primary">Active Advocacy Progress</h3>
            <span className="px-3 py-1 bg-trm-secondary/10 text-trm-secondary text-xs font-bold rounded-full">IN PROGRESS</span>
          </div>
          <div className="space-y-6">
            <Step active title="Case Review" desc="Advocate is reviewing submitted medical records." />
            <Step active title="Strategy Development" desc="Creating a custom 12-month advocacy roadmap." />
            <Step title="Implementation" desc="Direct outreach to institutional stakeholders." />
          </div>
        </div>

        {/* Quick Upload */}
        <div className="bg-trm-primary text-white p-6 rounded-trm shadow-trm-card">
          <h3 className="text-lg font-serif mb-4 flex items-center gap-2">
            <FileUp size={20} /> Secure Document Vault
          </h3>
          <p className="text-sm text-white/70 mb-6">Drag and drop IEPs, medical reports, or legal notices.</p>
          <div className="border-2 border-dashed border-white/20 rounded-trm p-8 text-center hover:bg-white/5 trm-transition cursor-pointer">
            <span className="text-xs uppercase tracking-widest font-bold">Upload Files</span>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
};

const Step = ({ title, desc, active = false }: { title: string, desc: string, active?: boolean }) => (
  <div className="flex gap-4">
    <div className={`mt-1 ${active ? 'text-trm-secondary' : 'text-gray-300'}`}>
      {active ? <CheckCircle2 size={24}/> : <div className="w-6 h-6 rounded-full border-2 border-gray-200" />}
    </div>
    <div>
      <h4 className={`font-bold ${active ? 'text-trm-text' : 'text-gray-400'}`}>{title}</h4>
      <p className="text-sm text-gray-500">{desc}</p>
    </div>
  </div>
);