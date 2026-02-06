import { DashboardLayout } from '../layout/DashboardLayout';
import { Send, Paperclip, MoreVertical, ShieldCheck } from 'lucide-react';
import { Button } from '../components/Button';

export const Messaging = () => {
  const messages = [
    { id: 1, sender: 'Advocate', text: "I've reviewed the IEP draft from the school district. There are several points we need to contest regarding the clinical supports.", time: '10:24 AM', isMe: false },
    { id: 2, sender: 'You', text: "Thank you. Should we schedule a call to discuss the response strategy?", time: '10:30 AM', isMe: true },
    { id: 3, sender: 'Advocate', text: "Yes, I've cleared a slot for 2:00 PM tomorrow. I'll send the calendar invite now.", time: '10:32 AM', isMe: false },
  ];

  return (
    <DashboardLayout>
      <div className="flex h-[calc(100vh-160px)] gap-6">
        {/* Chat Area */}
        <div className="flex-1 bg-white rounded-trm shadow-trm-card flex flex-col border border-trm-border/20">
          {/* Header */}
          <div className="p-4 border-b flex justify-between items-center bg-trm-primary/5">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-trm-primary text-white flex items-center justify-center font-bold">JD</div>
              <div>
                <h3 className="font-bold text-trm-primary leading-none">James Dalton</h3>
                <span className="text-xs text-trm-secondary font-medium uppercase tracking-tighter">Lead Senior Advocate</span>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-1 text-trm-success text-xs font-bold">
                <ShieldCheck size={14} /> SECURE LINE
              </div>
              <MoreVertical className="text-gray-400 cursor-pointer" />
            </div>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-6 space-y-6 bg-white">
            {messages.map((msg) => (
              <div key={msg.id} className={`flex ${msg.isMe ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[70%] ${msg.isMe ? 'order-1' : 'order-2'}`}>
                  <div className={`p-4 rounded-trm text-sm ${msg.isMe ? 'bg-trm-primary text-white shadow-lg' : 'bg-trm-background text-trm-text'}`}>
                    {msg.text}
                  </div>
                  <span className="text-[10px] text-gray-400 mt-1 block uppercase font-semibold">{msg.time}</span>
                </div>
              </div>
            ))}
          </div>

          {/* Input Area */}
          <div className="p-4 border-t bg-white">
            <div className="flex gap-4 items-center bg-trm-background rounded-trm px-4 py-2 border border-trm-border/20">
              <button className="text-trm-secondary hover:text-trm-primary transition-colors">
                <Paperclip size={20} />
              </button>
              <input 
                type="text" 
                placeholder="Type your message to your advocate..." 
                className="flex-1 bg-transparent outline-none text-sm h-10"
              />
              <Button className="px-4 py-2 h-10 min-w-0">
                <Send size={18} />
              </Button>
            </div>
          </div>
        </div>

        {/* Info Sidebar (Case Summary) */}
        <div className="w-80 space-y-6">
          <div className="bg-white p-6 rounded-trm shadow-trm-card border border-trm-border/20">
            <h4 className="font-serif text-lg mb-4 text-trm-primary">Case Intelligence</h4>
            <div className="space-y-4">
              <div className="p-3 bg-trm-accent/10 border-l-4 border-trm-accent">
                <p className="text-xs font-bold text-trm-primary uppercase mb-1">Recommended Action</p>
                <p className="text-sm text-trm-primary/80 italic">"Finalize IEP audit before Thursday's district meeting."</p>
              </div>
              <div className="pt-4 border-t border-trm-background">
                <p className="text-xs font-semibold text-gray-400 uppercase">Current Service</p>
                <p className="text-sm font-bold text-trm-primary">Full-Service Advocacy Package</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
};