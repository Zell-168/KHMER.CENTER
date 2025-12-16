import React, { useState } from 'react';
import { X, Flag, Loader2, CheckCircle2 } from 'lucide-react';
import { Language } from '../types';

interface ReportModalProps {
  lang: Language;
  onClose: () => void;
}

const ReportModal: React.FC<ReportModalProps> = ({ lang, onClose }) => {
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [reason, setReason] = useState('incorrect_info');

  const t = {
    title: lang === 'en' ? 'Report an Issue' : 'រាយការណ៍ពីបញ្ហា',
    subtitle: lang === 'en' ? 'Help us maintain accurate information.' : 'ជួយយើងរក្សាព័ត៌មានឱ្យបានត្រឹមត្រូវ។',
    reason: lang === 'en' ? 'Reason for reporting' : 'មូលហេតុនៃការរាយការណ៍',
    details: lang === 'en' ? 'Additional Details' : 'ព័ត៌មានបន្ថែម',
    placeholder: lang === 'en' ? 'Please describe the issue...' : 'សូមពណ៌នាអំពីបញ្ហានេះ...',
    submit: lang === 'en' ? 'Submit Report' : 'បញ្ជូនរបាយការណ៍',
    submitting: lang === 'en' ? 'Sending...' : 'កំពុងបញ្ជូន...',
    success: lang === 'en' ? 'Report Sent' : 'របាយការណ៍ត្រូវបានផ្ញើ',
    successMsg: lang === 'en' ? 'Thank you for your feedback. We will review it shortly.' : 'សូមអរគុណចំពោះមតិរបស់អ្នក។ យើងនឹងពិនិត្យមើលវាក្នុងពេលឆាប់ៗនេះ។',
    options: {
        incorrect: lang === 'en' ? 'Incorrect Information' : 'ព័ត៌មានមិនត្រឹមត្រូវ',
        closed: lang === 'en' ? 'Business Closed' : 'អាជីវកម្មបានបិទ',
        spam: lang === 'en' ? 'Spam / Fake Listing' : 'សារឥតបានការ / បញ្ជីក្លែងក្លាយ',
        duplicate: lang === 'en' ? 'Duplicate Listing' : 'បញ្ជីស្ទួន',
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    // Simulate network request
    setTimeout(() => {
        setLoading(false);
        setSuccess(true);
        setTimeout(() => {
            onClose();
        }, 2500);
    }, 1500);
  };

  if (success) {
    return (
      <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
         <div className="absolute inset-0 bg-black/80 backdrop-blur-sm" />
         <div className="relative glass-panel rounded-3xl p-8 text-center max-w-sm w-full animate-in zoom-in fade-in">
            <div className="w-16 h-16 bg-blue-500/20 text-blue-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <CheckCircle2 className="w-8 h-8" />
            </div>
            <h2 className="text-2xl font-bold text-white mb-2">{t.success}</h2>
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
      
      <div className="relative w-full max-w-md glass-panel rounded-3xl p-6 animate-in slide-in-from-bottom-4 duration-300">
        
        <div className="flex justify-between items-center mb-6">
            <div className="flex items-center gap-3">
                <div className="p-2 bg-red-500/10 rounded-lg text-brand-red">
                    <Flag className="w-5 h-5" />
                </div>
                <div>
                    <h2 className="text-lg font-bold text-white">{t.title}</h2>
                    <p className="text-xs text-gray-400">{t.subtitle}</p>
                </div>
            </div>
            <button 
                onClick={onClose}
                className="p-2 rounded-full hover:bg-white/10 text-gray-400 hover:text-white transition-colors"
            >
                <X className="w-5 h-5" />
            </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
                <label className="text-xs font-bold text-gray-500 uppercase">{t.reason}</label>
                <select 
                    value={reason}
                    onChange={(e) => setReason(e.target.value)}
                    className="glass-input w-full p-3 rounded-xl appearance-none cursor-pointer"
                >
                    <option value="incorrect_info" className="bg-gray-900">{t.options.incorrect}</option>
                    <option value="closed" className="bg-gray-900">{t.options.closed}</option>
                    <option value="spam" className="bg-gray-900">{t.options.spam}</option>
                    <option value="duplicate" className="bg-gray-900">{t.options.duplicate}</option>
                </select>
            </div>

            <div className="space-y-2">
                <label className="text-xs font-bold text-gray-500 uppercase">{t.details}</label>
                <textarea 
                    className="glass-input w-full p-3 rounded-xl h-32 resize-none" 
                    placeholder={t.placeholder}
                    required
                />
            </div>

            <button 
                type="submit"
                disabled={loading}
                className="w-full py-3 rounded-xl bg-white text-black font-bold hover:bg-gray-200 transition-colors flex items-center justify-center gap-2 mt-4"
            >
                {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Flag className="w-4 h-4" />}
                {loading ? t.submitting : t.submit}
            </button>
        </form>
      </div>
    </div>
  );
};

export default ReportModal;