import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { Camera, Image as ImageIcon, Loader2, AlertCircle, CheckCircle2 } from 'lucide-react';

export default function Registration() {
  const { token } = useParams();
  const navigate = useNavigate();
  
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);
  
  const [requestData, setRequestData] = useState<any>(null);
  
  const [formData, setFormData] = useState({
    id: '',
    name: '',
    role: '',
    bio: '',
    phone: '',
    email: '',
    linkedin: '',
    instagram: '',
    github: '',
    achievements: '',
    skills: ''
  });
  
  const [photoUrl, setPhotoUrl] = useState<string>('');
  const [coverUrl, setCoverUrl] = useState<string>('');

  useEffect(() => {
    // Generate random slug
    const randomDigits = Math.floor(100000 + Math.random() * 900000).toString();
    setFormData(prev => ({ ...prev, id: `member-${randomDigits}` }));

    // Fetch token details
    const fetchToken = async () => {
      try {
        const res = await fetch(`/api/register/${token}`);
        if (!res.ok) {
          const data = await res.json();
          throw new Error(data.error || 'Invalid or expired registration link.');
        }
        const data = await res.json();
        setRequestData(data);
        
        // Pre-fill
        setFormData(prev => ({
          ...prev,
          name: data.name,
          email: data.email,
          role: data.role,
          skills: data.skills,
          bio: data.description,
        }));
      } catch (err: any) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    
    fetchToken();
  }, [token]);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>, setter: (val: string) => void) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size > 2 * 1024 * 1024) {
        alert('Image must be less than 2MB');
        return;
      }
      const reader = new FileReader();
      reader.onloadend = () => {
        setter(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!photoUrl) {
      alert('Please upload a profile photo.');
      return;
    }
    
    setSubmitting(true);
    
    try {
      const payload = {
        ...formData,
        photoUrl,
        coverUrl,
        achievements: formData.achievements ? formData.achievements.split('\n').filter(a => a.trim()) : [],
        skills: formData.skills ? formData.skills.split(',').map(s => s.trim()).filter(Boolean) : []
      };

      const res = await fetch(`/api/register/${token}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      
      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error || 'Failed to submit registration.');
      }
      
      setSuccess(true);
    } catch (err: any) {
      alert(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-dark-bg">
        <Loader2 className="w-8 h-8 text-gold animate-spin" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-dark-bg p-4">
        <div className="max-w-md w-full bg-dark-surface rounded-2xl p-8 shadow-xl text-center">
          <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <AlertCircle className="w-8 h-8 text-red-600" />
          </div>
          <h2 className="text-3xl font-serif font-bold text-white mb-2">Registration Link Invalid</h2>
          <p className="text-gray-600 mb-8">{error}</p>
          <button onClick={() => navigate('/')} className="px-6 py-3 bg-gray-900 text-white font-medium rounded-2xl hover:bg-gray-800 transition-colors">
            Return Home
          </button>
        </div>
      </div>
    );
  }

  if (success) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-dark-bg p-4">
        <div className="max-w-md w-full bg-dark-surface rounded-2xl p-8 shadow-xl text-center">
          <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle2 className="w-8 h-8 text-green-600" />
          </div>
          <h2 className="text-3xl font-serif font-bold text-white mb-2">Registration Complete!</h2>
          <p className="text-gray-600 mb-8">Your Nexus Team ID profile has been successfully created. Welcome to the team!</p>
          <button onClick={() => navigate(`/team/${formData.id}`)} className="px-6 py-3 bg-gold text-white font-medium rounded-2xl hover:bg-gold-hover transition-colors w-full">
            View My Digital ID
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-dark-bg py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-gold text-xs font-bold tracking-[0.2em] uppercase mb-4">Registration</h2>
          <h1 className="text-3xl md:text-4xl font-serif font-bold text-white tracking-tight">
            Complete Your Profile
          </h1>
        </div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="bg-dark-surface rounded-3xl border border-dark-border overflow-hidden">
          <form onSubmit={handleSubmit} className="p-8 md:p-12">
            <div className="space-y-10">
              
              {/* Basic Info */}
              <div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div>
                    <label className="block text-xs font-bold tracking-[0.15em] uppercase text-gold mb-3">Full Name *</label>
                    <input type="text" required value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} className="w-full px-4 py-3 bg-dark-bg text-white border border-dark-border rounded-xl focus:ring-1 focus:ring-gold focus:border-gold outline-none transition-colors" />
                  </div>
                  <div>
                    <label className="block text-xs font-bold tracking-[0.15em] uppercase text-gold mb-3">Professional Title *</label>
                    <input type="text" required value={formData.role} onChange={e => setFormData({...formData, role: e.target.value})} className="w-full px-4 py-3 bg-dark-bg text-white border border-dark-border rounded-xl focus:ring-1 focus:ring-gold focus:border-gold outline-none transition-colors" />
                  </div>
                  <div>
                    <label className="block text-xs font-bold tracking-[0.15em] uppercase text-gold mb-3">Email *</label>
                    <input type="email" required value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})} className="w-full px-4 py-3 bg-dark-bg text-white border border-dark-border rounded-xl focus:ring-1 focus:ring-gold focus:border-gold outline-none transition-colors" />
                  </div>
                  <div>
                    <label className="block text-xs font-bold tracking-[0.15em] uppercase text-gold mb-3">Phone Number *</label>
                    <input type="tel" required value={formData.phone} onChange={e => setFormData({...formData, phone: e.target.value})} className="w-full px-4 py-3 bg-dark-bg text-white border border-dark-border rounded-xl focus:ring-1 focus:ring-gold focus:border-gold outline-none transition-colors" />
                  </div>
                  <div className="md:col-span-2">
                    <label className="block text-xs font-bold tracking-[0.15em] uppercase text-gold mb-3">The Point of View (Bio) *</label>
                    <textarea required rows={3} value={formData.bio} onChange={e => setFormData({...formData, bio: e.target.value})} className="w-full px-4 py-3 bg-dark-bg text-white border border-dark-border rounded-xl focus:ring-1 focus:ring-gold focus:border-gold outline-none transition-colors" placeholder="A considered practice built around clear ideas..."></textarea>
                  </div>
                </div>
              </div>

              {/* Skills & Achievements */}
              <div>
                <div className="grid grid-cols-1 gap-8">
                  <div>
                    <label className="block text-xs font-bold tracking-[0.15em] uppercase text-gold mb-3">Selected Disciplines (Skills)</label>
                    <input type="text" value={formData.skills} onChange={e => setFormData({...formData, skills: e.target.value})} className="w-full px-4 py-3 bg-dark-bg text-white border border-dark-border rounded-xl focus:ring-1 focus:ring-gold focus:border-gold outline-none transition-colors" placeholder="Creative direction, brand worlds, editorial identities..." />
                  </div>
                  <div>
                    <label className="block text-xs font-bold tracking-[0.15em] uppercase text-gold mb-3">Milestones (Achievements)</label>
                    <textarea rows={3} value={formData.achievements} onChange={e => setFormData({...formData, achievements: e.target.value})} className="w-full px-4 py-3 bg-dark-bg text-white border border-dark-border rounded-xl focus:ring-1 focus:ring-gold focus:border-gold outline-none transition-colors" placeholder="Enter one achievement per line..."></textarea>
                  </div>
                </div>
              </div>

              {/* Social Links */}
              <div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div>
                    <label className="block text-xs font-bold tracking-[0.15em] uppercase text-gold mb-3">Portfolio Address</label>
                    <input type="url" value={formData.github} onChange={e => setFormData({...formData, github: e.target.value})} className="w-full px-4 py-3 bg-dark-bg text-white border border-dark-border rounded-xl focus:ring-1 focus:ring-gold focus:border-gold outline-none transition-colors" placeholder="e.g. amarasterling.design" />
                  </div>
                  <div>
                    <label className="block text-xs font-bold tracking-[0.15em] uppercase text-gold mb-3">LinkedIn Address</label>
                    <input type="url" value={formData.linkedin} onChange={e => setFormData({...formData, linkedin: e.target.value})} className="w-full px-4 py-3 bg-dark-bg text-white border border-dark-border rounded-xl focus:ring-1 focus:ring-gold focus:border-gold outline-none transition-colors" />
                  </div>
                </div>
              </div>

              {/* Images */}
              <div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  {/* Avatar */}
                  <div>
                    <label className="block text-xs font-bold tracking-[0.15em] uppercase text-gold mb-3">Profile Photo</label>
                    <div className="flex items-center gap-4">
                      <div className="w-20 h-20 rounded-full bg-dark-bg border border-dark-border flex items-center justify-center overflow-hidden shrink-0 p-1">
                        {photoUrl ? (
                          <img src={photoUrl} alt="Avatar" className="w-full h-full object-cover grayscale rounded-full" />
                        ) : (
                          <Camera className="w-6 h-6 text-gray-500" />
                        )}
                      </div>
                      <div className="flex-1">
                        <input
                          type="file"
                          accept="image/*"
                          onChange={(e) => handleImageUpload(e, setPhotoUrl)}
                          className="block w-full text-sm text-gray-500 file:mr-4 file:py-2.5 file:px-4 file:rounded-xl file:border-0 file:text-xs file:font-semibold file:tracking-widest file:uppercase file:bg-dark-surface-2 file:text-gold hover:file:bg-dark-border cursor-pointer"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Background */}
                  <div>
                    <label className="block text-xs font-bold tracking-[0.15em] uppercase text-gold mb-3">Background Cover</label>
                    <div className="flex flex-col gap-3">
                      <div className="h-20 w-full rounded-xl bg-dark-bg border border-dark-border flex items-center justify-center overflow-hidden">
                        {coverUrl ? (
                          <img src={coverUrl} alt="Cover" className="w-full h-full object-cover opacity-50 grayscale" />
                        ) : (
                          <ImageIcon className="w-6 h-6 text-gray-500" />
                        )}
                      </div>
                      <div>
                        <input
                          type="file"
                          accept="image/*"
                          onChange={(e) => handleImageUpload(e, setCoverUrl)}
                          className="block w-full text-sm text-gray-500 file:mr-4 file:py-2.5 file:px-4 file:rounded-xl file:border-0 file:text-xs file:font-semibold file:tracking-widest file:uppercase file:bg-dark-surface-2 file:text-gold hover:file:bg-dark-border cursor-pointer"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="bg-dark-surface-2 rounded-xl p-5 border border-dark-border flex items-start gap-4">
                <AlertCircle className="w-5 h-5 text-gold shrink-0" />
                <p className="text-sm text-gray-400 font-light leading-relaxed">Please review all information before submitting. Your digital ID card will be generated automatically once submitted. This link will expire after submission.</p>
              </div>

              <div className="pt-6">
                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full flex items-center justify-center gap-3 px-8 py-4 bg-transparent border border-gold text-gold font-bold tracking-[0.15em] uppercase text-xs rounded-xl hover:bg-gold hover:text-dark-bg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {submitting ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>Submitting...</span>
                    </>
                  ) : (
                    <span>Submit Registration</span>
                  )}
                </button>
              </div>
            </div>
          </form>
        </motion.div>
      </div>
    </div>
  );
}
