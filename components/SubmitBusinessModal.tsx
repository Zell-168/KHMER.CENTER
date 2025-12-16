import React, { useState } from 'react';
import { X, Save, Loader2, AlertCircle, CheckCircle2 } from 'lucide-react';
import { supabase } from '../supabaseClient';
import { CATEGORIES, PROVINCES } from '../constants';
import { Language } from '../types';

interface SubmitBusinessModalProps {
  lang: Language;
  onClose: () => void;
  onSuccess: () => void;
}

const SubmitBusinessModal: React.FC<SubmitBusinessModalProps> = ({ lang, onClose, onSuccess }) => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  const [formData, setFormData] = useState({
    name_en: '',
    name_km: '',
    category_en: CATEGORIES[0].en, // Default to first
    province_en: PROVINCES[0].en, // Default to first
    address_en: '',
    description_en: '',
    phone: '',
    telegram: '',
    website: '',
    map_url: ''
  });

  const t = {
    title: lang === 'en' ? 'Submit Your Business' : 'ដាក់បញ្ចូលអាជីវកម្មរបស់អ្នក',
    subtitle: lang === 'en' ? 'Join the community directory.' : 'ចូលរួមក្នុងបញ្ជីសហគមន៍។',
    nameEn: lang === 'en' ? 'Business Name (English)' : 'ឈ្មោះអាជីវកម្ម (អង់គ្លេស)',
    nameKm: lang === 'en' ? 'Business Name (Khmer)' : 'ឈ្មោះអាជីវកម្ម (ខ្មែរ)',
    category: lang === 'en' ? 'Category' : 'ប្រភេទ',
    province: lang === 'en' ? 'Province' : 'ខេត្ត/ក្រុង',
    address: lang === 'en' ? 'Address (Short)' : 'អាសយដ្ឋាន (សង្ខេប)',
    desc: lang === 'en' ? 'Description' : 'ការពិពណ៌នា',
    phone: lang === 'en' ? 'Phone Number' : 'លេខទូរស័ព្ទ',
    telegram: lang === 'en' ? 'Telegram Username' : 'ឈ្មោះ Telegram',
    website: lang === 'en' ? 'Website / Facebook Link' : 'គេហទំព័រ / ហ្វេសប៊ុក',
    map: lang === 'en' ? 'Google Maps Link' : 'តំណភ្ជាប់ Google Maps',
    submit: lang === 'en' ? 'Submit Now' : 'ដាក់ស្នើ',
    submitting: lang === 'en' ? 'Submitting...' : 'កំពុងដាក់ស្នើ...',
    successTitle: lang === 'en' ? 'Submission Successful!' : 'ដាក់ស្នើបានជោគជ័យ!',
    successMsg: lang === 'en' ? 'Your business has been submitted for approval and will appear once verified.' : 'អាជីវកម្មរបស់អ្នកត្រូវបានដាក់ស្នើដើម្បីត្រួតពិនិត្យ ហើយនឹងបង្ហាញនៅពេលបានអនុម័ត។',
    close: lang === 'en' ? 'Close' : 'បិទ',
    error: lang === 'en' ? 'Error submitting. Please try again.' : 'មានកំហុសក្នុងការដាក់ស្នើ។ សូមព្យាយាមម្តងទៀត។'
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      // Find corresponding Khmer values for Category/Province automatically to save user time
      const catObj = CATEGORIES.find(c => c.en === formData.category_en);
      const provObj = PROVINCES.find(p => p.en === formData.province_en);

      const payload = {
        ...formData,
        category_km: catObj?.km || formData.category_en,
        province_km: provObj?.km || formData.province_en,
        // Default fallbacks for required fields if user leaves them blank (simple implementation)
        address_km: formData.address_en, 
        tagline_en: formData.description_en.substring(0, 50),
        tagline_km: formData.description_en.substring(0, 50),
        description_km: formData.description_en,
        is_verified: false, // Default to unverified
        is_top: false,
        status: 'pending' // Explicitly set status to pending for moderation
      };

      const { error: insertError } = await supabase
        .from('businesses')
        .insert([payload]);

      if (insertError) throw insertError;

      setSuccess(true);
      setTimeout(() => {
        onSuccess();
        onClose();
      }, 3000);
    } catch (err: any) {
        console.error(err);
        setError(err.message || t.error);
    } finally {
        setLoading(false);
    }
  };

  if (success) {
    return (
      <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
         <div className="absolute inset-0 bg-black/80 backdrop-blur-sm" />
         <div className="relative glass-panel rounded-3xl p-8 text-center max-w-sm w-full animate-in zoom-in fade-in">
            <div className="w-16 h-16 bg-green-500/20 text-green-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <CheckCircle2 className="w-8 h-8" />
            </div>
            <h2 className="text-2xl font-bold text-white mb-2">{t.successTitle}</h2>
            <p className="text-gray-300">{t.successMsg}</p>
         </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      <div 
        className="absolute inset-0 bg-black/80 backdrop-blur-sm"
        onClick={onClose}
      />
      
      <div className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto glass-panel rounded-3xl animate-in slide-in-from-bottom-4 duration-300">
        
        <div className="sticky top-0 z-10 flex items-center justify-between p-6 border-b border-white/10 bg-black/40 backdrop-blur-xl">
            <div>
                <h2 className="text-xl font-bold text-white">{t.title}</h2>
                <p className="text-sm text-gray-400">{t.subtitle}</p>
            </div>
            <button 
                onClick={onClose}
                className="p-2 rounded-full hover:bg-white/10 text-gray-400 hover:text-white transition-colors"
            >
                <X className="w-6 h-6" />
            </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-6">
            
            {/* Basic Info */}
            <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-2">
                    <label className="text-xs font-bold text-gray-500 uppercase">{t.nameEn} *</label>
                    <input required name="name_en" value={formData.name_en} onChange={handleChange} className="glass-input w-full p-3 rounded-xl" placeholder="e.g. Khmer Coffee" />
                </div>
                <div className="space-y-2">
                    <label className="text-xs font-bold text-gray-500 uppercase">{t.nameKm} *</label>
                    <input required name="name_km" value={formData.name_km} onChange={handleChange} className="glass-input w-full p-3 rounded-xl" placeholder="ឈ្មោះជាភាសាខ្មែរ" />
                </div>
            </div>

            {/* Classification */}
            <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-2">
                    <label className="text-xs font-bold text-gray-500 uppercase">{t.category}</label>
                    <select name="category_en" value={formData.category_en} onChange={handleChange} className="glass-input w-full p-3 rounded-xl appearance-none">
                        {CATEGORIES.map(c => (
                            <option key={c.en} value={c.en} className="bg-gray-900">{lang === 'en' ? c.en : c.km}</option>
                        ))}
                    </select>
                </div>
                <div className="space-y-2">
                    <label className="text-xs font-bold text-gray-500 uppercase">{t.province}</label>
                    <select name="province_en" value={formData.province_en} onChange={handleChange} className="glass-input w-full p-3 rounded-xl appearance-none">
                        {PROVINCES.map(p => (
                            <option key={p.en} value={p.en} className="bg-gray-900">{lang === 'en' ? p.en : p.km}</option>
                        ))}
                    </select>
                </div>
            </div>

            {/* Description */}
            <div className="space-y-2">
                <label className="text-xs font-bold text-gray-500 uppercase">{t.desc}</label>
                <textarea name="description_en" value={formData.description_en} onChange={handleChange} className="glass-input w-full p-3 rounded-xl h-24" placeholder="Short description of services..." />
            </div>

            {/* Contact */}
            <div className="grid md:grid-cols-2 gap-4">
                 <div className="space-y-2">
                    <label className="text-xs font-bold text-gray-500 uppercase">{t.phone}</label>
                    <input name="phone" value={formData.phone} onChange={handleChange} className="glass-input w-full p-3 rounded-xl" placeholder="012 345 678" />
                </div>
                <div className="space-y-2">
                    <label className="text-xs font-bold text-gray-500 uppercase">{t.telegram}</label>
                    <input name="telegram" value={formData.telegram} onChange={handleChange} className="glass-input w-full p-3 rounded-xl" placeholder="username" />
                </div>
                 <div className="space-y-2">
                    <label className="text-xs font-bold text-gray-500 uppercase">{t.map}</label>
                    <input name="map_url" value={formData.map_url} onChange={handleChange} className="glass-input w-full p-3 rounded-xl" placeholder="https://maps.app.goo.gl/..." />
                </div>
                <div className="space-y-2">
                    <label className="text-xs font-bold text-gray-500 uppercase">{t.website}</label>
                    <input name="website" value={formData.website} onChange={handleChange} className="glass-input w-full p-3 rounded-xl" placeholder="example.com" />
                </div>
            </div>

            <div className="space-y-2">
                <label className="text-xs font-bold text-gray-500 uppercase">{t.address}</label>
                <input name="address_en" value={formData.address_en} onChange={handleChange} className="glass-input w-full p-3 rounded-xl" placeholder="#123, St 456..." />
            </div>

            {error && (
                <div className="p-3 bg-red-500/10 border border-red-500/20 rounded-xl flex items-center gap-2 text-red-400 text-sm">
                    <AlertCircle className="w-4 h-4" />
                    {error}
                </div>
            )}

            <div className="pt-4 border-t border-white/10 flex gap-3">
                 <button 
                    type="button"
                    onClick={onClose}
                    className="flex-1 py-3 rounded-xl bg-white/5 hover:bg-white/10 text-white font-bold transition-colors"
                 >
                    {t.close}
                 </button>
                 <button 
                    type="submit"
                    disabled={loading}
                    className="flex-1 py-3 rounded-xl bg-brand-red hover:bg-red-600 text-white font-bold transition-colors flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                 >
                    {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : <Save className="w-5 h-5" />}
                    {loading ? t.submitting : t.submit}
                 </button>
            </div>

        </form>
      </div>
    </div>
  );
};

export default SubmitBusinessModal;