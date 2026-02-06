import { DashboardLayout } from '../layout/DashboardLayout';
import { FileText, Download, Trash2, Eye } from 'lucide-react';

export const DocumentManager = () => {
  const docs = [
    { name: 'Q3_IEP_Draft_Montgomery.pdf', size: '2.4 MB', date: 'Oct 12, 2023', type: 'Clinical' },
    { name: 'Neuropsych_Eval_Summary.pdf', size: '5.1 MB', date: 'Oct 10, 2023', type: 'Medical' },
    { name: 'District_Correspondence_Log.xlsx', size: '1.1 MB', date: 'Oct 05, 2023', type: 'Legal' },
  ];

  return (
    <DashboardLayout>
      <div className="flex justify-between items-end mb-8">
        <div>
          <h2 className="text-3xl font-serif text-trm-primary">Document Vault</h2>
          <p className="text-gray-500">Secure, encrypted storage for all family clinical and legal data.</p>
        </div>
        <button className="bg-trm-primary text-white px-6 py-3 rounded-trm font-bold hover:bg-trm-accent transition-colors">
          Upload New Document
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {docs.map((doc) => (
          <div key={doc.name} className="bg-white p-6 rounded-trm border border-trm-border/20 shadow-trm-card hover:border-trm-accent trm-transition group">
            <div className="flex justify-between items-start mb-4">
              <div className="p-3 bg-trm-background rounded-trm text-trm-primary group-hover:bg-trm-accent group-hover:text-white transition-colors">
                <FileText size={24} />
              </div>
              <div className="flex gap-2">
                <button className="p-2 text-gray-400 hover:text-trm-primary"><Eye size={18} /></button>
                <button className="p-2 text-gray-400 hover:text-trm-primary"><Download size={18} /></button>
              </div>
            </div>
            <h4 className="font-bold text-trm-primary mb-1 truncate">{doc.name}</h4>
            <div className="flex justify-between text-xs text-gray-400 font-semibold uppercase tracking-wider">
              <span>{doc.type}</span>
              <span>{doc.date}</span>
            </div>
          </div>
        ))}
      </div>
    </DashboardLayout>
  );
};