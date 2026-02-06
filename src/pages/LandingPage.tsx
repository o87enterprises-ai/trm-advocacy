import { Navigation } from '../layout/Navigation';
import { Button } from '../components/Button';
import { motion } from 'framer-motion';
import { Shield, Users, Clock, CheckCircle } from 'lucide-react';

export const LandingPage = () => {
  return (
    <div className="min-h-screen">
      <Navigation />
      
      {/* Hero Section */}
      <section className="relative h-screen flex items-center pt-20 overflow-hidden">
        {/* Background - Replace URL with your cinematic photo */}
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1573164713988-8665fc963095?auto=format&fit=crop&q=80" 
            className="w-full h-full object-cover"
            alt="Professional Advocacy"
          />
          <div className="absolute inset-0 bg-black/20" /> {/* 15% Overlay */}
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid md:grid-cols-2 gap-12 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-5xl md:text-7xl font-serif text-white mb-6 leading-tight">
              Elite Mental Health <br/> 
              <span className="italic font-normal">Advocacy for Your Family</span>
            </h1>
            <p className="text-xl text-white/90 mb-8 max-w-lg leading-relaxed">
              Professional government-level navigation and advocacy services for high-achieving Sacramento families.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button variant="primary" className="bg-trm-accent text-trm-primary border-none shadow-xl">
                Book Free 30-Min Screening
              </Button>
              <Button variant="outline" className="border-white text-white hover:bg-white/10">
                View $850 Full-Service Package
              </Button>
            </div>
          </motion.div>

          {/* Assessment Widget */}
          <motion.div 
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white p-8 rounded-trm shadow-2xl border border-trm-border/20"
          >
            <h3 className="text-2xl font-serif mb-4 text-trm-primary">Initial Intake Logic</h3>
            <p className="text-sm text-gray-600 mb-6">Select your primary concern to view our specialized path.</p>
            <div className="space-y-4">
              {['Educational Advocacy', 'Legal System Navigation', 'Crisis Management'].map((option) => (
                <div key={option} className="p-4 border border-trm-background rounded hover:border-trm-accent cursor-pointer trm-transition flex justify-between items-center group">
                  <span className="font-medium">{option}</span>
                  <div className="w-4 h-4 rounded-full border border-trm-border group-hover:bg-trm-accent" />
                </div>
              ))}
              <Button className="w-full mt-4">Start Assessment</Button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Trust Badges */}
      <div className="bg-trm-primary py-8">
        <div className="max-w-7xl mx-auto px-4 flex flex-wrap justify-around opacity-50 grayscale contrast-200">
           {/* Replace with actual partner logos */}
           <div className="text-white font-serif text-xl italic">Sacramento Health</div>
           <div className="text-white font-serif text-xl italic">Capitol Advocacy</div>
           <div className="text-white font-serif text-xl italic">Elite Wellness</div>
        </div>
      </div>
    </div>
  );
};