import React from 'react';
import { X, Heart, Code2 } from 'lucide-react';
import { Language } from '../types';

interface AboutModalProps {
  lang: Language;
  onClose: () => void;
}

const AboutModal: React.FC<AboutModalProps> = ({ lang, onClose }) => {
  const content = {
    en: {
      title: 'About KHMER.CENTER',
      subtitle: 'Connecting Cambodia',
      desc1: 'KHMER.CENTER is a premium business directory designed to connect locals and tourists with the best enterprises Cambodia has to offer.',
      desc2: 'Our mission is to promote local commerce through a modern, fast, and beautiful digital experience. Whether you are looking for a coffee shop in Phnom Penh or a resort in Kampot, we help you find it instantly.',
      footer: 'Built with ❤️ for the Kingdom.',
      tech: 'Powered by React & Supabase'
    },
    km: {
      title: 'អំពី KHMER.CENTER',
      subtitle: 'តភ្ជាប់ទំនាក់ទំនងនៅកម្ពុជា',
      desc1: 'KHMER.CENTER គឺជាបញ្ជីអាជីវកម្មលំដាប់ខ្ពស់ដែលត្រូវបានបង្កើតឡើងដើម្បីភ្ជាប់ទំនាក់ទំនងប្រជាជនក្នុងតំបន់ និងភ្ញៀវទេសចរជាមួយសហគ្រាសល្អៗនៅកម្ពុជា។',
      desc2: 'បេសកកម្មរបស់យើងគឺលើកកម្ពស់ពាណិជ្ជកម្មក្នុងស្រុកតាមរយៈបទពិសោធន៍ឌីជីថលដ៏ទំនើប រហ័ស និងស្រស់ស្អាត។ ទោះបីជាអ្នកកំពុងស្វែងរកហាងកាហ្វេនៅភ្នំពេញ ឬរមណីយដ្ឋាននៅកំពតក៏ដោយ យើងជួយអ្នកស្វែងរកវាបានភ្លាមៗ។',
      footer: 'បង្កើតឡើងដោយ ❤️ សម្រាប់កម្ពុជា។',
      tech: 'ដំណើរការដោយ React & Supabase'
    }
  };

  const t = lang === 'en' ? content.en : content.km;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      <div 
        className="absolute inset-0 bg-black/80 backdrop-blur-sm"
        onClick={onClose}
      />
      
      <div className="relative w-full max-w-lg glass-panel rounded-3xl p-8 text-center animate-in zoom-in fade-in duration-300">
        <button 
            onClick={onClose}
            className="absolute top-4 right-4 p-2 rounded-full hover:bg-white/10 text-gray-400 hover:text-white transition-colors"
        >
            <X className="w-6 h-6" />
        </button>

        <div className="w-16 h-16 bg-brand-red rounded-2xl flex items-center justify-center mx-auto mb-6 transform rotate-3 shadow-lg shadow-red-900/50">
            <span className="text-white font-black text-3xl">K</span>
        </div>

        <h2 className="text-2xl font-bold text-white mb-1">{t.title}</h2>
        <p className="text-brand-red font-medium text-sm mb-6 uppercase tracking-widest">{t.subtitle}</p>

        <div className="space-y-4 text-gray-300 leading-relaxed mb-8">
            <p>{t.desc1}</p>
            <p>{t.desc2}</p>
        </div>

        <div className="pt-6 border-t border-white/10 flex flex-col gap-2 items-center text-sm text-gray-500">
            <div className="flex items-center gap-2">
                <Heart className="w-4 h-4 text-brand-red fill-brand-red" />
                <span>{t.footer}</span>
            </div>
            <div className="flex items-center gap-2 opacity-60">
                <Code2 className="w-4 h-4" />
                <span>{t.tech}</span>
            </div>
        </div>
      </div>
    </div>
  );
};

export default AboutModal;