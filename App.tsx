import React, { useState, useEffect, useMemo, useCallback } from 'react';
import { Search, Globe, Filter, X, ChevronDown, Menu, Loader2, AlertCircle, Lock } from 'lucide-react';
import { Business, Language, SortOption } from './types';
import { TRANSLATIONS, CATEGORIES, PROVINCES } from './constants';
import BusinessCard from './components/BusinessCard';
import BusinessModal from './components/BusinessModal';
import SubmitBusinessModal from './components/SubmitBusinessModal';
import AboutModal from './components/AboutModal';
import ReportModal from './components/ReportModal';
import AdminModal from './components/AdminModal';
import { supabase } from './supabaseClient';

const App: React.FC = () => {
  // State
  const [lang, setLang] = useState<Language>(() => {
    const saved = localStorage.getItem('khmer_center_lang');
    return (saved === 'en' || saved === 'km') ? saved : 'en';
  });
  
  const [businesses, setBusinesses] = useState<Business[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');
  const [selectedProvince, setSelectedProvince] = useState('');
  const [sortOption, setSortOption] = useState<SortOption>('popular');
  const [selectedBusiness, setSelectedBusiness] = useState<Business | null>(null);
  
  // Modal States
  const [isSubmitModalOpen, setIsSubmitModalOpen] = useState(false);
  const [isAboutModalOpen, setIsAboutModalOpen] = useState(false);
  const [isReportModalOpen, setIsReportModalOpen] = useState(false);
  const [isAdminModalOpen, setIsAdminModalOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Persistence
  useEffect(() => {
    localStorage.setItem('khmer_center_lang', lang);
    document.documentElement.lang = lang;
    if (lang === 'km') {
        document.body.classList.add('font-khmer');
    } else {
        document.body.classList.remove('font-khmer');
    }
  }, [lang]);

  // Data Fetching
  const fetchBusinesses = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      
      const { data, error: supabaseError } = await supabase
        .from('businesses')
        .select('*')
        .eq('status', 'approved') // Only fetch approved businesses
        .order('created_at', { ascending: false });
      
      if (supabaseError) throw supabaseError;
      
      if (data) {
        setBusinesses(data as Business[]);
      }
    } catch (err: any) {
      console.error('Supabase Error:', JSON.stringify(err, null, 2));
      // Fallback error message if the specific message isn't clear
      const msg = err.message || 'Failed to load businesses. Please check your connection.';
      setError(msg);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchBusinesses();
  }, [fetchBusinesses]);

  // Derived Data
  const t = TRANSLATIONS[lang];

  const filteredBusinesses = useMemo(() => {
    let result = businesses.filter(b => {
      // Search Text Logic
      const searchText = search.toLowerCase();
      const nameEn = b.name_en?.toLowerCase() || '';
      const nameKm = b.name_km || '';
      const tagline = b.tagline_en?.toLowerCase() || '';
      
      const matchesText = 
        nameEn.includes(searchText) ||
        nameKm.includes(searchText) ||
        tagline.includes(searchText);

      // Category Logic
      const matchesCategory = selectedCategory 
        ? (b.category_en === selectedCategory) 
        : true;

      // Province Logic
      const matchesProvince = selectedProvince
        ? (b.province_en === selectedProvince)
        : true;

      return matchesText && matchesCategory && matchesProvince;
    });

    // Sort Logic
    result.sort((a, b) => {
      if (sortOption === 'popular') {
        // Sort by Top, then Verified, then ID (stable)
        if (a.is_top !== b.is_top) return a.is_top ? -1 : 1;
        if (a.is_verified !== b.is_verified) return a.is_verified ? -1 : 1;
        return 0;
      }
      if (sortOption === 'newest') {
        return new Date(b.created_at).getTime() - new Date(a.created_at).getTime();
      }
      if (sortOption === 'az') {
        const nameA = lang === 'en' ? a.name_en || '' : a.name_km || '';
        const nameB = lang === 'en' ? b.name_en || '' : b.name_km || '';
        return nameA.localeCompare(nameB);
      }
      return 0;
    });

    return result;
  }, [search, selectedCategory, selectedProvince, sortOption, lang, businesses]);

  // Handlers
  const toggleLang = () => setLang(prev => prev === 'en' ? 'km' : 'en');
  const clearFilters = () => {
    setSearch('');
    setSelectedCategory('');
    setSelectedProvince('');
  };

  return (
    <div className={`min-h-screen pb-20 selection:bg-brand-red selection:text-white ${lang === 'km' ? 'font-khmer' : 'font-sans'}`}>
      
      {/* A. Sticky Top Bar */}
      <header className="sticky top-0 z-50 glass-panel border-b border-white/10 rounded-none bg-black/80">
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
            {/* Logo */}
            <div 
              className="flex items-center gap-2 cursor-pointer group" 
              onClick={clearFilters}
            >
              <h1 className="text-xl md:text-2xl font-black tracking-tight text-white">
                KHMER<span className="text-brand-red">.CENTER</span>
              </h1>
            </div>

            {/* Desktop Search & Nav */}
            <div className="hidden md:flex items-center gap-4 flex-1 justify-end">
              <div className="relative w-64 lg:w-96 group">
                <input 
                  type="text" 
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder={t.searchPlaceholder}
                  className="glass-input w-full pl-10 pr-4 py-2 rounded-xl text-sm transition-all focus:w-full focus:ring-1 focus:ring-brand-red"
                />
                <Search className="absolute left-3 top-2.5 w-4 h-4 text-gray-400 group-focus-within:text-brand-red transition-colors" />
                {search && (
                    <button onClick={() => setSearch('')} className="absolute right-3 top-2.5 hover:text-white">
                        <X className="w-4 h-4" />
                    </button>
                )}
              </div>

              <button 
                onClick={toggleLang}
                className="flex items-center gap-2 px-3 py-2 rounded-xl hover:bg-white/10 transition-colors border border-transparent hover:border-white/10"
              >
                <Globe className="w-4 h-4 text-gray-400" />
                <span className="font-bold text-sm">{lang === 'en' ? 'EN' : 'ខ្មែរ'}</span>
              </button>

              <button 
                onClick={() => setIsSubmitModalOpen(true)}
                className="bg-white text-black px-4 py-2 rounded-xl font-bold text-sm hover:bg-gray-200 transition-colors"
              >
                {t.submitBusiness}
              </button>
            </div>

            {/* Mobile Menu Toggle */}
            <div className="md:hidden flex items-center gap-3">
               <button 
                onClick={toggleLang}
                className="font-bold text-sm"
               >
                 {lang.toUpperCase()}
               </button>
               <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} className="p-2">
                 <Menu className="w-6 h-6 text-white" />
               </button>
            </div>
        </div>

        {/* Mobile Filter Drawer (Collapsible) */}
        {isMobileMenuOpen && (
            <div className="md:hidden p-4 border-t border-white/10 space-y-4 animate-in slide-in-from-top-2">
                <div className="relative">
                    <input 
                      type="text" 
                      value={search}
                      onChange={(e) => setSearch(e.target.value)}
                      placeholder={t.searchPlaceholder}
                      className="glass-input w-full pl-10 pr-4 py-3 rounded-xl text-base"
                    />
                    <Search className="absolute left-3 top-3.5 w-5 h-5 text-gray-400" />
                </div>
                 <button 
                    onClick={() => {
                        setIsMobileMenuOpen(false);
                        setIsSubmitModalOpen(true);
                    }}
                    className="w-full bg-brand-red text-white py-3 rounded-xl font-bold"
                 >
                    {t.submitBusiness}
                  </button>
            </div>
        )}
      </header>

      <main className="max-w-7xl mx-auto px-4 pt-6">
        
        {/* B. Filter Row */}
        <div className="flex flex-col md:flex-row gap-4 mb-8 overflow-x-auto pb-2 scrollbar-hide">
            {/* Category Dropdown */}
            <div className="relative min-w-[160px] flex-1 md:flex-none">
                <select 
                    value={selectedCategory}
                    onChange={(e) => setSelectedCategory(e.target.value)}
                    className="w-full appearance-none glass-panel px-4 py-3 rounded-xl text-sm font-medium focus:outline-none focus:border-brand-red cursor-pointer"
                >
                    <option value="" className="bg-gray-900">{t.allCategories}</option>
                    {CATEGORIES.map(cat => (
                        <option key={cat.en} value={cat.en} className="bg-gray-900">
                            {lang === 'en' ? cat.en : cat.km}
                        </option>
                    ))}
                </select>
                <ChevronDown className="absolute right-3 top-3.5 w-4 h-4 text-gray-400 pointer-events-none" />
            </div>

            {/* Province Dropdown */}
            <div className="relative min-w-[160px] flex-1 md:flex-none">
                <select 
                    value={selectedProvince}
                    onChange={(e) => setSelectedProvince(e.target.value)}
                    className="w-full appearance-none glass-panel px-4 py-3 rounded-xl text-sm font-medium focus:outline-none focus:border-brand-red cursor-pointer"
                >
                    <option value="" className="bg-gray-900">{t.allProvinces}</option>
                    {PROVINCES.map(prov => (
                        <option key={prov.en} value={prov.en} className="bg-gray-900">
                            {lang === 'en' ? prov.en : prov.km}
                        </option>
                    ))}
                </select>
                <ChevronDown className="absolute right-3 top-3.5 w-4 h-4 text-gray-400 pointer-events-none" />
            </div>

             {/* Sort Dropdown */}
             <div className="relative min-w-[160px] flex-1 md:flex-none md:ml-auto">
                 <div className="flex items-center gap-2">
                    <span className="text-xs font-bold text-gray-500 uppercase tracking-wider hidden md:block whitespace-nowrap">{t.filterSort}</span>
                    <div className="relative w-full">
                        <select 
                            value={sortOption}
                            onChange={(e) => setSortOption(e.target.value as SortOption)}
                            className="w-full appearance-none glass-panel px-4 py-3 rounded-xl text-sm font-medium focus:outline-none focus:border-brand-red cursor-pointer pl-9"
                        >
                            <option value="popular" className="bg-gray-900">{t.sortPopular}</option>
                            <option value="newest" className="bg-gray-900">{t.sortNewest}</option>
                            <option value="az" className="bg-gray-900">{t.sortAZ}</option>
                        </select>
                        <Filter className="absolute left-3 top-3.5 w-4 h-4 text-gray-400 pointer-events-none" />
                    </div>
                </div>
            </div>
        </div>

        {/* C. Business Grid */}
        
        {loading ? (
            <div className="flex flex-col items-center justify-center py-20 animate-pulse">
                <Loader2 className="w-10 h-10 text-brand-red animate-spin mb-4" />
                <p className="text-gray-400">Loading businesses...</p>
            </div>
        ) : error ? (
            <div className="text-center py-20 glass-panel rounded-3xl border border-red-500/30 p-8">
                <AlertCircle className="w-12 h-12 text-brand-red mx-auto mb-4" />
                <h3 className="text-xl font-bold text-white mb-2">Connection Error</h3>
                <p className="text-gray-400 mb-4">{error}</p>
                <p className="text-xs text-gray-500 font-mono bg-black/50 p-2 rounded">
                    Tip: Ensure database column 'status' exists.
                </p>
            </div>
        ) : filteredBusinesses.length > 0 ? (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 md:gap-6 animate-in fade-in duration-500">
                {filteredBusinesses.map(business => (
                    <BusinessCard 
                        key={business.id}
                        business={business}
                        lang={lang}
                        onClick={setSelectedBusiness}
                        labels={{
                            contact: t.contact,
                            view: t.viewDetails,
                            verified: t.verified,
                            top: t.top,
                            new: t.new
                        }}
                    />
                ))}
            </div>
        ) : (
            <div className="text-center py-20 glass-panel rounded-3xl border-dashed border-2 border-white/20">
                <Search className="w-12 h-12 text-gray-600 mx-auto mb-4" />
                <h3 className="text-xl font-bold text-white mb-2">{t.noResults}</h3>
                <button 
                    onClick={clearFilters}
                    className="text-brand-red hover:underline font-medium"
                >
                    Clear all filters
                </button>
            </div>
        )}
      </main>

      {/* D. Details Modal */}
      {selectedBusiness && (
        <BusinessModal 
            business={selectedBusiness}
            lang={lang}
            labels={t}
            onClose={() => setSelectedBusiness(null)}
        />
      )}

      {/* E. Submit Modal */}
      {isSubmitModalOpen && (
        <SubmitBusinessModal
            lang={lang}
            onClose={() => setIsSubmitModalOpen(false)}
            onSuccess={() => fetchBusinesses()} 
        />
      )}

      {/* F. About Modal */}
      {isAboutModalOpen && (
        <AboutModal
            lang={lang}
            onClose={() => setIsAboutModalOpen(false)}
        />
      )}

      {/* G. Report Modal */}
      {isReportModalOpen && (
        <ReportModal
            lang={lang}
            onClose={() => setIsReportModalOpen(false)}
        />
      )}

      {/* H. Admin Modal */}
      {isAdminModalOpen && (
        <AdminModal
            lang={lang}
            onClose={() => setIsAdminModalOpen(false)}
            onUpdate={() => fetchBusinesses()}
        />
      )}

      {/* Footer */}
      <footer className="max-w-7xl mx-auto px-4 py-12 text-center relative group">
        <div className="flex justify-center gap-6 text-sm text-gray-400">
            <button 
                onClick={() => setIsAboutModalOpen(true)}
                className="hover:text-brand-red transition-colors"
            >
                {t.about}
            </button>
            <button 
                onClick={() => setIsSubmitModalOpen(true)}
                className="hover:text-brand-red transition-colors"
            >
                {t.submitBusiness}
            </button>
            <button 
                onClick={() => setIsReportModalOpen(true)}
                className="hover:text-brand-red transition-colors"
            >
                {t.reportListing}
            </button>
        </div>
        <p className="text-xs text-gray-600 mt-8">© 2026 KHMER.CENTER By KLTURE.MEDIA</p>
        
        {/* Secret Admin Button */}
        <button 
            onClick={() => setIsAdminModalOpen(true)}
            className="absolute bottom-12 right-4 p-2 text-gray-800 hover:text-gray-600 transition-colors opacity-0 group-hover:opacity-100"
            title="Admin Access"
        >
            <Lock className="w-4 h-4" />
        </button>
      </footer>

    </div>
  );
};

export default App;