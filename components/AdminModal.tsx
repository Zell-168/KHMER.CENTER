import React, { useState, useEffect } from 'react';
import { X, CheckCircle, XCircle, Loader2, Lock, AlertCircle } from 'lucide-react';
import { supabase } from '../supabaseClient';
import { Business, Language } from '../types';

interface AdminModalProps {
  lang: Language;
  onClose: () => void;
  onUpdate: () => void;
}

const AdminModal: React.FC<AdminModalProps> = ({ lang, onClose, onUpdate }) => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [pin, setPin] = useState('');
  const [loading, setLoading] = useState(false);
  const [pendingBusinesses, setPendingBusinesses] = useState<Business[]>([]);
  const [actionLoading, setActionLoading] = useState<string | null>(null);

  // Simple client-side PIN for demo purposes
  const DEMO_PIN = '1234';

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (pin === DEMO_PIN) {
      setIsAuthenticated(true);
      fetchPending();
    } else {
      alert('Invalid PIN');
    }
  };

  const fetchPending = async () => {
    setLoading(true);
    const { data, error } = await supabase
      .from('businesses')
      .select('*')
      .eq('status', 'pending')
      .order('created_at', { ascending: false });
    
    if (data) setPendingBusinesses(data as Business[]);
    setLoading(false);
  };

  const handleAction = async (id: string, action: 'approved' | 'rejected') => {
    setActionLoading(id);
    try {
      const { error } = await supabase
        .from('businesses')
        .update({ status: action })
        .eq('id', id);

      if (!error) {
        setPendingBusinesses(prev => prev.filter(b => b.id !== id));
        onUpdate(); // Refresh main app data
      }
    } catch (err) {
      console.error(err);
    } finally {
      setActionLoading(null);
    }
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      <div 
        className="absolute inset-0 bg-black/80 backdrop-blur-sm"
        onClick={onClose}
      />
      
      <div className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto glass-panel rounded-3xl animate-in zoom-in fade-in">
        
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-white/10 bg-black/40">
            <div className="flex items-center gap-3">
                <div className="p-2 bg-brand-red/10 rounded-lg text-brand-red">
                    <Lock className="w-5 h-5" />
                </div>
                <h2 className="text-xl font-bold text-white">
                    {isAuthenticated ? 'Admin Dashboard' : 'Admin Access'}
                </h2>
            </div>
            <button 
                onClick={onClose}
                className="p-2 rounded-full hover:bg-white/10 text-gray-400 hover:text-white transition-colors"
            >
                <X className="w-6 h-6" />
            </button>
        </div>

        <div className="p-6">
            {!isAuthenticated ? (
                <form onSubmit={handleLogin} className="max-w-xs mx-auto text-center space-y-4 py-8">
                    <p className="text-gray-400 text-sm">Enter PIN to manage submissions.</p>
                    <input 
                        type="password" 
                        value={pin}
                        onChange={(e) => setPin(e.target.value)}
                        placeholder="PIN (Try 1234)"
                        className="glass-input w-full p-3 rounded-xl text-center text-2xl tracking-widest"
                        autoFocus
                    />
                    <button 
                        type="submit"
                        className="w-full bg-brand-red text-white font-bold py-3 rounded-xl hover:bg-red-600 transition-colors"
                    >
                        Login
                    </button>
                </form>
            ) : (
                <div className="space-y-4">
                    <div className="flex items-center justify-between mb-4">
                        <h3 className="text-sm font-bold text-gray-400 uppercase tracking-wider">
                            Pending Submissions ({pendingBusinesses.length})
                        </h3>
                        <button onClick={fetchPending} className="text-xs text-brand-red hover:underline">
                            Refresh
                        </button>
                    </div>

                    {loading ? (
                        <div className="flex justify-center py-12">
                            <Loader2 className="w-8 h-8 text-brand-red animate-spin" />
                        </div>
                    ) : pendingBusinesses.length === 0 ? (
                        <div className="text-center py-12 border border-dashed border-white/10 rounded-2xl">
                            <CheckCircle className="w-12 h-12 text-green-500/50 mx-auto mb-3" />
                            <p className="text-gray-500">No pending submissions.</p>
                        </div>
                    ) : (
                        <div className="grid gap-4">
                            {pendingBusinesses.map(business => (
                                <div key={business.id} className="p-4 rounded-xl bg-white/5 border border-white/10 hover:border-white/20 transition-all">
                                    <div className="flex justify-between items-start mb-3">
                                        <div>
                                            <h4 className="font-bold text-white text-lg">{business.name_en}</h4>
                                            <p className="text-sm text-gray-400">{business.name_km}</p>
                                        </div>
                                        <span className="text-xs px-2 py-1 rounded bg-white/10 text-gray-300">
                                            {business.category_en}
                                        </span>
                                    </div>
                                    
                                    <p className="text-sm text-gray-300 mb-4 line-clamp-2">
                                        {business.description_en}
                                    </p>

                                    <div className="flex items-center gap-3 text-xs text-gray-500 mb-4 font-mono bg-black/20 p-2 rounded">
                                        <span>{business.phone || 'No Phone'}</span>
                                        <span>•</span>
                                        <span>{business.province_en}</span>
                                    </div>

                                    <div className="flex gap-3">
                                        <button 
                                            onClick={() => handleAction(business.id, 'rejected')}
                                            disabled={actionLoading === business.id}
                                            className="flex-1 py-2 rounded-lg border border-red-500/30 text-red-400 hover:bg-red-500/10 font-bold text-sm transition-colors flex items-center justify-center gap-2"
                                        >
                                            {actionLoading === business.id ? <Loader2 className="w-4 h-4 animate-spin" /> : <XCircle className="w-4 h-4" />}
                                            Reject
                                        </button>
                                        <button 
                                            onClick={() => handleAction(business.id, 'approved')}
                                            disabled={actionLoading === business.id}
                                            className="flex-1 py-2 rounded-lg bg-green-500 text-white hover:bg-green-600 font-bold text-sm transition-colors flex items-center justify-center gap-2"
                                        >
                                            {actionLoading === business.id ? <Loader2 className="w-4 h-4 animate-spin" /> : <CheckCircle className="w-4 h-4" />}
                                            Approve
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            )}
        </div>
      </div>
    </div>
  );
};

export default AdminModal;