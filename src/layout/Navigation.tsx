import { Button } from '../components/Button';
import { Menu, X } from 'lucide-react';
import { useState } from 'react';

export const Navigation = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed w-full z-50 bg-white/90 backdrop-blur-md border-b border-trm-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20 items-center">
          <div className="flex-shrink-0 flex items-center gap-2">
            <div className="w-10 h-10 bg-trm-primary rounded-sm flex items-center justify-center">
               <span className="text-white font-serif font-bold text-xl">T</span>
            </div>
            <span className="font-serif font-bold text-2xl tracking-tight">TRM <span className="text-trm-secondary">ADVOCACY</span></span>
          </div>
          
          <div className="hidden md:flex items-center space-x-8">
            <a href="#" className="text-sm font-medium hover:text-trm-accent trm-transition">Services</a>
            <a href="#" className="text-sm font-medium hover:text-trm-accent trm-transition">Process</a>
            <a href="#" className="text-sm font-medium hover:text-trm-accent trm-transition">About</a>
            <Button variant="primary">Book 30-Min Screening</Button>
          </div>

          <div className="md:hidden">
            <button onClick={() => setIsOpen(!isOpen)}><Menu /></button>
          </div>
        </div>
      </div>
    </nav>
  );
};