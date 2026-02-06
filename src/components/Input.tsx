export const InputField = ({ label, placeholder }: { label: string, placeholder: string }) => (
  <div className="space-y-1">
    <label className="text-sm font-medium text-trm-text">{label}</label>
    <input 
      type="text" 
      placeholder={placeholder}
      className="w-full h-12 px-4 rounded-trm border border-trm-border/40 focus:border-trm-primary focus:ring-1 focus:ring-trm-primary outline-none trm-transition"
    />
  </div>
);