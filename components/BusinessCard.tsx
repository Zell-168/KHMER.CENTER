import React from 'react';
import { MapPin, Phone, Send, Map, CheckCircle, Star, Sparkles } from 'lucide-react';
import { Business, Language } from '../types';

interface BusinessCardProps {
  business: Business;
  lang: Language;
  onClick: (b: Business) => void;
  labels: {
    contact: string;
    view: string;
    verified: string;
    top: string;
    new: string;
  };
}

const BusinessCard: React.FC<BusinessCardProps> = ({ business, lang, onClick, labels }) => {
  const isNew = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffTime = Math.abs(now.getTime() - date.getTime());
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays < 90;
  };

  const name = lang === 'en' ? business.name_en : business.name_km;
  const category = lang === 'en' ? business.category_en : business.category_km;
  const province = lang === 'en' ? business.province_en : business.province_km;
  const tagline = lang === 'en' ? business.tagline_en : business.tagline_km;

  return (
    <div 
      onClick={() => onClick(business)}
      className="group relative cursor-pointer glass-panel rounded-2xl p-5 transition-all duration-300 hover:border-red-500/50 hover:bg-white/10"
    >
      <div className="flex justify-between items-start mb-3">
        <span className="inline-block px-2 py-1 text-xs font-semibold text-white/70 bg-white/10 rounded-lg backdrop-blur-sm">
          {category}
        </span>
        <div className="flex gap-1">
            {business.is_verified && <CheckCircle className="w-4 h-4 text-blue-400" />}
            {business.is_top && <Star className="w-4 h-4 text-yellow-400 fill-yellow-400" />}
            {isNew(business.created_at) && <Sparkles className="w-4 h-4 text-brand-red" />}
        </div>
      </div>

      <h3 className="text-xl font-bold text-white mb-1 group-hover:text-brand-red transition-colors">
        {name}
      </h3>
      
      <p className="text-sm text-gray-400 mb-3 italic truncate">
        {tagline}
      </p>

      <div className="flex items-center gap-2 text-gray-300 text-sm mb-6">
        <MapPin className="w-4 h-4 text-brand-red" />
        <span>{province}</span>
      </div>

      <div className="flex items-center justify-between border-t border-white/10 pt-4 mt-auto">
        <div className="flex gap-3">
          {business.phone && (
            <button className="p-2 rounded-full hover:bg-white/10 text-gray-400 hover:text-white transition-colors" title="Call">
              <Phone className="w-4 h-4" />
            </button>
          )}
          {business.telegram && (
            <button className="p-2 rounded-full hover:bg-white/10 text-gray-400 hover:text-blue-400 transition-colors" title="Telegram">
              <Send className="w-4 h-4" />
            </button>
          )}
          {business.map_url && (
            <button className="p-2 rounded-full hover:bg-white/10 text-gray-400 hover:text-green-400 transition-colors" title="Map">
              <Map className="w-4 h-4" />
            </button>
          )}
        </div>
        <span className="text-xs font-bold text-brand-red group-hover:underline">
          {labels.view} &rarr;
        </span>
      </div>
    </div>
  );
};

export default BusinessCard;