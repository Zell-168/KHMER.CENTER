import React from 'react';
import { X, MapPin, Phone, Send, Facebook, Globe, Clock, Map } from 'lucide-react';
import { Business, Language, UIStrings } from '../types';

interface BusinessModalProps {
  business: Business;
  lang: Language;
  labels: UIStrings;
  onClose: () => void;
}

const BusinessModal: React.FC<BusinessModalProps> = ({ business, lang, labels, onClose }) => {
  const name = lang === 'en' ? business.name_en : business.name_km;
  const category = lang === 'en' ? business.category_en : business.category_km;
  const province = lang === 'en' ? business.province_en : business.province_km;
  const address = lang === 'en' ? business.address_en : business.address_km;
  const description = lang === 'en' ? business.description_en : business.description_km;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/80 backdrop-blur-sm"
        onClick={onClose}
      />
      
      {/* Modal Content */}
      <div className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto glass-panel rounded-3xl animate-in fade-in zoom-in duration-200">
        
        {/* Header Image Placeholder (Simulated) */}
        <div className="h-48 w-full bg-gradient-to-r from-red-900/50 to-black/50 relative overflow-hidden flex items-center justify-center">
            <h1 className="text-6xl font-black text-white/5 uppercase tracking-widest absolute select-none">
                KHMER.CENTER
            </h1>
            <button 
                onClick={onClose}
                className="absolute top-4 right-4 p-2 rounded-full bg-black/40 hover:bg-brand-red text-white transition-colors"
            >
                <X className="w-6 h-6" />
            </button>
        </div>

        <div className="p-6 md:p-8 space-y-6">
            
            {/* Header Info */}
            <div>
                <div className="flex items-center gap-3 mb-2">
                    <span className="px-3 py-1 rounded-full bg-brand-red text-white text-xs font-bold uppercase tracking-wider">
                        {category}
                    </span>
                    <span className="text-gray-400 text-sm flex items-center gap-1">
                        <MapPin className="w-3 h-3" /> {province}
                    </span>
                </div>
                <h2 className="text-3xl md:text-4xl font-bold text-white mb-2">{name}</h2>
                <p className="text-lg text-gray-300 leading-relaxed">
                    {description}
                </p>
            </div>

            <div className="h-px bg-white/10" />

            {/* Details Grid */}
            <div className="grid md:grid-cols-2 gap-6">
                {/* Left Col: Contact */}
                <div className="space-y-4">
                    <h3 className="text-sm font-bold text-gray-500 uppercase tracking-widest">{labels.contact}</h3>
                    
                    {business.phone && (
                        <a href={`tel:${business.phone}`} className="flex items-center gap-3 text-white hover:text-brand-red transition-colors">
                            <div className="p-2 rounded-lg bg-white/5"><Phone className="w-5 h-5" /></div>
                            <span className="font-medium">{business.phone}</span>
                        </a>
                    )}
                    
                    {business.telegram && (
                        <a href={`https://t.me/${business.telegram}`} target="_blank" rel="noreferrer" className="flex items-center gap-3 text-white hover:text-blue-400 transition-colors">
                            <div className="p-2 rounded-lg bg-white/5"><Send className="w-5 h-5" /></div>
                            <span className="font-medium">{business.telegram}</span>
                        </a>
                    )}

                    {business.facebook && (
                        <a href={`https://facebook.com/${business.facebook}`} target="_blank" rel="noreferrer" className="flex items-center gap-3 text-white hover:text-blue-600 transition-colors">
                            <div className="p-2 rounded-lg bg-white/5"><Facebook className="w-5 h-5" /></div>
                            <span className="font-medium">Facebook</span>
                        </a>
                    )}

                    {business.website && (
                        <a href={`https://${business.website}`} target="_blank" rel="noreferrer" className="flex items-center gap-3 text-white hover:text-brand-red transition-colors">
                            <div className="p-2 rounded-lg bg-white/5"><Globe className="w-5 h-5" /></div>
                            <span className="font-medium">{business.website}</span>
                        </a>
                    )}
                </div>

                {/* Right Col: Location & Hours */}
                <div className="space-y-4">
                    <h3 className="text-sm font-bold text-gray-500 uppercase tracking-widest">{labels.location}</h3>
                    
                    <p className="text-gray-300 flex gap-2">
                        <MapPin className="w-5 h-5 shrink-0 text-brand-red" />
                        {address}
                    </p>

                    <div className="flex items-center gap-2 text-green-400 text-sm">
                        <Clock className="w-4 h-4" />
                        <span>{labels.openNow} • 8:00 AM - 9:00 PM</span>
                    </div>

                    {business.map_url && (
                        <a 
                            href={business.map_url} 
                            target="_blank" 
                            rel="noreferrer"
                            className="inline-flex items-center gap-2 px-4 py-2 mt-2 rounded-xl bg-white/10 hover:bg-brand-red text-white text-sm font-bold transition-all"
                        >
                            <Map className="w-4 h-4" />
                            Open Map
                        </a>
                    )}
                </div>
            </div>

            {/* Action Bar (Mobile Sticky) */}
            <div className="flex gap-2 pt-4">
                 <button className="flex-1 bg-white text-black font-bold py-3 rounded-xl hover:bg-gray-200 transition-colors">
                    {labels.contact}
                 </button>
                 <button className="flex-1 bg-brand-red text-white font-bold py-3 rounded-xl hover:bg-red-600 transition-colors">
                    {labels.viewDetails}
                 </button>
            </div>

        </div>
      </div>
    </div>
  );
};

export default BusinessModal;