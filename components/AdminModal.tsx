import React, { useState, useEffect } from 'react';
import { X, CheckCircle, XCircle, Loader2, Lock, AlertCircle, LogOut, User } from 'lucide-react';
import { supabase } from '../supabaseClient';
import { Business, Language } from '../types';

interface AdminModalProps {
  lang: Language;
  onClose: () => void;
  onUpdate: () => void;
}

const AdminModal: React.FC<AdminModalProps> = ({ lang, onClose, onUpdate }) => {
  const [session, setSession] = useState<any>(null);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  
  const [pendingBusinesses, setPendingBusinesses] = useState<Business[]>([]);
  const [actionLoading, setActionLoading] = useState<string | null>(null);

  useEffect(() => {
    // Check for existing session
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session);
      if (session) {
        fetchPending();
      }
    });

    // Listen for auth changes
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session);
      if (session) fetchPending();
    });

    return () => subscription.unsubscribe();
  }, []);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (error) {
      setError(error.message);
    }
    setLoading(false);
  };

  const handleLogout = async () => {
    await supabase.auth.signOut();
    setPendingBusinesses([]);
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
      } else {
        alert("Error updating: " + error.message);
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
      
      <div className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto glass-panel rounded-3xl animate-in zoom-in fade-in flex flex-col">
        
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-white/10 bg-black/40 sticky top-0 z-10 backdrop-blur-md">
            <div className="flex items-center gap-3">
                <div className={`p-2 rounded-lg ${session ? 'bg-green-500/10 text-green-400' : 'bg-brand-red/10 text-brand-red'}`}>
                    {session ? <User className="w-5 h-5" /> : <Lock className="w-5 h-5" />}
                </div>
                <h2 className="text-xl font-bold text-white">
                    {session ? 'Admin Dashboard' : 'Security Access'}
                </h2>
            </div>
            <div className="flex items-center gap-2">
                {session && (
                    <button 
                        onClick={handleLogout}
                        className="p-2 rounded-full hover:bg-white/10 text-gray-400 hover:text-red-400 transition-colors"
                        title="Logout"
                    >
                        <LogOut className="w-5 h-5" />
                    </button>
                )}
                <button 
                    onClick={onClose}
                    className="p-2 rounded-full hover:bg-white/10 text-gray-400 hover:text-white transition-colors"
                >
                    <X className="w-6 h-6" />
                </button>
            </div>
        </div>

        <div className="p-6">
            {!session ? (
                <form onSubmit={handleLogin} className="max-w-sm mx-auto space-y-4 py-8">
                    <div className="text-center mb-6">
                        <p className="text-gray-400 text-sm">Please authenticate to manage the database.</p>
                    </div>
                    
                    <div className="space-y-3">
                        <input 
                            type="email" 
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="Admin Email"
                            className="glass-input w-full p-3 rounded-xl"
                            required
                        />
                        <input 
                            type="password" 
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            placeholder="Password"
                            className="glass-input w-full p-3 rounded-xl"
                            required
                        />
                    </div>

                    {error && (
                        <div className="p-3 bg-red-500/10 border border-red-500/20 rounded-xl flex items-center gap-2 text-red-400 text-sm">
                            <AlertCircle className="w-4 h-4 shrink-0" />
                            {error}
                        </div>
                    )}

                    <button 
                        type="submit"
                        disabled={loading}
                        className="w-full bg-brand-red text-white font-bold py-3 rounded-xl hover:bg-red-600 transition-colors flex items-center justify-center gap-2"
                    >
                        {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : 'Authenticate'}
                    </button>
                </form>
            ) : (
                <div className="space-y-4">
                    <div className="flex items-center justify-between mb-4">
                        <h3 className="text-sm font-bold text-gray-400 uppercase tracking-wider">
                            Pending ({pendingBusinesses.length})
                        </h3>
                        <button onClick={fetchPending} className="text-xs text-brand-red hover:underline">
                            Refresh Data
                        </button>
                    </div>

                    {loading ? (
                        <div className="flex justify-center py-12">
                            <Loader2 className="w-8 h-8 text-brand-red animate-spin" />
                        </div>
                    ) : pendingBusinesses.length === 0 ? (
                        <div className="text-center py-12 border border-dashed border-white/10 rounded-2xl">
                            <CheckCircle className="w-12 h-12 text-green-500/50 mx-auto mb-3" />
                            <p className="text-gray-500">All caught up! No pending submissions.</p>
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
                                    
                                    <p className="text-sm text-gray-300 mb-4 line-clamp-2 bg-black/20 p-2 rounded">
                                        {business.description_en}
                                    </p>

                                    <div className="flex flex-wrap gap-2 text-xs text-gray-500 mb-4 font-mono">
                                        {business.phone && <span className="bg-white/5 px-2 py-1 rounded">📞 {business.phone}</span>}
                                        {business.telegram && <span className="bg-white/5 px-2 py-1 rounded">✈️ {business.telegram}</span>}
                                        <span className="bg-white/5 px-2 py-1 rounded">📍 {business.province_en}</span>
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