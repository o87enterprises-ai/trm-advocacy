export const Pricing = () => {
  const plans = [
    { name: "Initial Consultation", price: "250", features: ["60-Min Strategy Session", "Document Audit", "Expert Roadmap"] },
    { name: "Full Advocacy Suite", price: "850", features: ["Direct Representation", "Stakeholder Communication", "Priority 24/7 Support", "Document Drafting"], popular: true },
    { name: "Annual Retainer", price: "5,000", features: ["Year-round Monitoring", "Unlimited Meetings", "Concierge Advocacy"] },
  ];

  return (
    <div className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 text-center mb-16">
        <h2 className="text-4xl font-serif text-trm-primary mb-4">Investment in Stability</h2>
        <p className="text-gray-600 max-w-2xl mx-auto">Premium advocacy requires specialized focus. Select the level of support your family requires.</p>
      </div>
      <div className="max-w-7xl mx-auto px-4 grid md:grid-cols-3 gap-8">
        {plans.map((plan) => (
          <div key={plan.name} className={`p-8 rounded-trm border ${plan.popular ? 'border-trm-accent shadow-2xl scale-105' : 'border-trm-background'} bg-white relative`}>
            {plan.popular && <span className="absolute top-0 right-0 bg-trm-accent text-trm-primary px-4 py-1 text-xs font-bold uppercase translate-y-[-50%]">Most Requested</span>}
            <h3 className="text-2xl font-serif mb-2">{plan.name}</h3>
            <div className="mb-6"><span className="text-4xl font-bold">${plan.price}</span></div>
            <ul className="space-y-4 mb-8 text-left">
              {plan.features.map(f => <li key={f} className="text-sm text-gray-600 flex items-center gap-2 font-medium">✓ {f}</li>)}
            </ul>
            <button className={`w-full py-3 rounded-trm font-bold trm-transition ${plan.popular ? 'bg-trm-primary text-white hover:bg-trm-accent' : 'bg-trm-background text-trm-primary hover:bg-gray-200'}`}>
              Select Package
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};