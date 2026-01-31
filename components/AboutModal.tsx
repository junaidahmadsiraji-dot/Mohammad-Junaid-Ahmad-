
import React from 'react';
import { X } from 'lucide-react';
import { JUNAID_DATA } from '../constants';

interface AboutModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const AboutModal: React.FC<AboutModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-in fade-in duration-300">
      <div className="bg-[#0b1220] border border-white/10 w-full max-w-lg rounded-[25px] overflow-hidden shadow-2xl">
        <div className="flex justify-between items-center p-6 border-b border-white/5">
          <h2 className="text-xl font-bold">About {JUNAID_DATA.name}</h2>
          <button 
            onClick={onClose}
            className="p-2 hover:bg-white/10 rounded-full transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>
        
        <div className="p-8 space-y-4 max-h-[70vh] overflow-y-auto custom-scrollbar">
          <p className="text-white/90 leading-relaxed text-sm md:text-base">
            {JUNAID_DATA.bio}
          </p>
          
          <div className="pt-4">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white/50 mb-2">Core Expertise</h3>
            <div className="flex flex-wrap gap-2">
              {JUNAID_DATA.skills.map(skill => (
                <span key={skill} className="px-3 py-1 bg-white/5 border border-white/10 rounded-full text-xs font-medium">
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="p-6 bg-white/5 border-t border-white/5">
          <a 
            href="https://whatsapp.com/channel/0029VbBZUMb7YSd58Z5E0J1F" 
            target="_blank" 
            rel="noopener noreferrer"
            className="block w-full text-center py-3 bg-white text-black font-bold rounded-full hover:bg-opacity-90 transition-all transform active:scale-95"
          >
            Visit My WhatsApp Channel
          </a>
        </div>
      </div>
    </div>
  );
};

export default AboutModal;
