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
      className="group relative cursor-pointer glass-panel rounded-xl md:rounded-2xl p-3 md:p-5 transition-all duration-300 hover:border-red-500/50 hover:bg-white/10 flex flex-col h-full"
    >
      <div className="flex justify-between items-start mb-2 md:mb-3">
        <span className="inline-block px-1.5 py-0.5 md:px-2 md:py-1 text-[10px] md:text-xs font-semibold text-white/70 bg-white/10 rounded-md md:rounded-lg backdrop-blur-sm truncate max-w-[70%]">
          {category}
        </span>
        <div className="flex gap-0.5 md:gap-1 shrink-0">
            {business.is_verified && <CheckCircle className="w-3 h-3 md:w-4 md:h-4 text-blue-400" />}
            {business.is_top && <Star className="w-3 h-3 md:w-4 md:h-4 text-yellow-400 fill-yellow-400" />}
            {isNew(business.created_at) && <Sparkles className="w-3 h-3 md:w-4 md:h-4 text-brand-red" />}
        </div>
      </div>

      <h3 className="text-sm md:text-xl font-bold text-white mb-1 group-hover:text-brand-red transition-colors line-clamp-2 md:line-clamp-none">
        {name}
      </h3>
      
      <p className="text-xs md:text-sm text-gray-400 mb-2 md:mb-3 italic truncate">
        {tagline}
      </p>

      <div className="flex items-center gap-1 md:gap-2 text-gray-300 text-xs md:text-sm mb-3 md:mb-6 mt-auto">
        <MapPin className="w-3 h-3 md:w-4 md:h-4 text-brand-red shrink-0" />
        <span className="truncate">{province}</span>
      </div>

      <div className="flex items-center justify-between border-t border-white/10 pt-3 md:pt-4">
        <div className="flex gap-1 md:gap-3">
          {business.phone && (
            <button className="p-1.5 md:p-2 rounded-full hover:bg-white/10 text-gray-400 hover:text-white transition-colors" title="Call">
              <Phone className="w-3 h-3 md:w-4 md:h-4" />
            </button>
          )}
          {business.telegram && (
            <button className="p-1.5 md:p-2 rounded-full hover:bg-white/10 text-gray-400 hover:text-blue-400 transition-colors" title="Telegram">
              <Send className="w-3 h-3 md:w-4 md:h-4" />
            </button>
          )}
          {business.map_url && (
            <button className="hidden md:block p-1.5 md:p-2 rounded-full hover:bg-white/10 text-gray-400 hover:text-green-400 transition-colors" title="Map">
              <Map className="w-3 h-3 md:w-4 md:h-4" />
            </button>
          )}
        </div>
        <span className="text-[10px] md:text-xs font-bold text-brand-red group-hover:underline whitespace-nowrap ml-2">
          {labels.view} <span className="hidden md:inline">&rarr;</span>
        </span>
      </div>
    </div>
  );
};

export default BusinessCard;