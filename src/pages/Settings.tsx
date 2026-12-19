import React, { useState, useEffect } from 'react';
import { useAuth } from '../AuthContext';
import { Link } from 'react-router-dom';
import { ArrowLeft, Upload, RotateCcw, Check, Sparkles } from 'lucide-react';
import TeamLogo from '../components/TeamLogo';

export default function Settings() {
  const { user } = useAuth();
  
  if (!user) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <h1 className="text-2xl font-serif text-white mb-2">Access Denied</h1>
        <p className="text-gray-400 font-light mb-8">Please sign in as an admin to view this page.</p>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="mb-8 flex items-center justify-between">
        <div>
          <Link to="/admin" className="inline-flex items-center gap-2 text-gray-400 hover:text-white font-medium mb-4 transition-colors">
            <ArrowLeft className="w-4 h-4" />
            Back to Admin Panel
          </Link>
          <h1 className="text-4xl font-serif text-white tracking-tight">Site & Brand Settings</h1>
        </div>
      </div>
      
      <div className="space-y-12">
        <section>
          <h2 className="text-2xl font-serif text-white mb-6">Team Logo & Identity</h2>
          <LogoSettingsEditor />
        </section>

        <section>
          <ThemeSettingsEditor />
        </section>
        
        <section>
          <h2 className="text-2xl font-serif text-white mb-6">About Us Information</h2>
          <AboutSettingsEditor />
        </section>
      </div>
    </div>
  );
}

function LogoSettingsEditor() {
  const { getToken } = useAuth();
  const [logoUrl, setLogoUrl] = useState<string>('');
  const [previewUrl, setPreviewUrl] = useState<string>('');
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [statusMsg, setStatusMsg] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  useEffect(() => {
    fetch('/api/settings/brand_logo')
      .then(res => res.json())
      .then(data => {
        if (data && data.logoUrl) {
          setLogoUrl(data.logoUrl);
          setPreviewUrl(data.logoUrl);
        }
      })
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size > 5 * 1024 * 1024) {
        setStatusMsg({ type: 'error', text: 'Image file size must be less than 5MB.' });
        return;
      }
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64 = reader.result as string;
        setPreviewUrl(base64);
        setLogoUrl(base64);
        setStatusMsg(null);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSave = async () => {
    setSaving(true);
    setStatusMsg(null);
    try {
      const token = await getToken();
      const res = await fetch('/api/settings/brand_logo', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({ logoUrl })
      });
      if (res.ok) {
        setStatusMsg({ type: 'success', text: 'Team logo updated successfully! Changes reflect across the entire site.' });
        // Force refresh team logo in other components if needed
        setTimeout(() => setStatusMsg(null), 4000);
      } else {
        throw new Error('Failed to save logo');
      }
    } catch (err: any) {
      console.error(err);
      setStatusMsg({ type: 'error', text: 'Failed to save logo settings.' });
    } finally {
      setSaving(false);
    }
  };

  const handleResetToDefault = async () => {
    if (!window.confirm('Reset team logo back to default official SVG emblem?')) return;
    setSaving(true);
    setStatusMsg(null);
    try {
      const token = await getToken();
      await fetch('/api/settings/brand_logo', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({ logoUrl: '' })
      });
      setLogoUrl('');
      setPreviewUrl('');
      setStatusMsg({ type: 'success', text: 'Reset to default official emblem.' });
      setTimeout(() => setStatusMsg(null), 3000);
    } catch (err) {
      setStatusMsg({ type: 'error', text: 'Failed to reset logo.' });
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="bg-dark-surface p-6 rounded-2xl border border-dark-border animate-pulse text-gray-400 text-sm">
        Loading logo settings...
      </div>
    );
  }

  return (
    <div className="bg-dark-surface p-6 md:p-8 rounded-2xl border border-dark-border space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 pb-6 border-b border-dark-border">
        {/* Live Preview Card */}
        <div className="flex items-center gap-5">
          <div className="p-3 bg-dark-bg rounded-2xl border border-dark-border flex items-center justify-center shrink-0">
            <TeamLogo 
              className="w-16 h-16 sm:w-20 sm:h-20" 
              src={previewUrl || undefined} 
            />
          </div>
          <div>
            <span className="text-xs font-serif font-bold text-gold uppercase tracking-widest flex items-center gap-1.5 mb-1">
              <Sparkles className="w-3.5 h-3.5" />
              Active Team Emblem
            </span>
            <p className="text-white font-medium text-base">techrxa Collective</p>
            <p className="text-xs text-gray-400 mt-0.5">
              {previewUrl ? 'Custom uploaded logo active' : 'Official high-resolution vector emblem'}
            </p>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="flex items-center gap-3">
          {logoUrl && (
            <button
              onClick={handleResetToDefault}
              disabled={saving}
              className="px-4 py-2 border border-dark-border text-gray-300 hover:text-white rounded-xl text-xs font-semibold uppercase tracking-wider flex items-center gap-1.5 transition-colors"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Reset Default
            </button>
          )}
        </div>
      </div>

      {statusMsg && (
        <div className={`p-4 rounded-xl text-sm flex items-center gap-2 border ${
          statusMsg.type === 'success' 
            ? 'bg-emerald-500/10 border-emerald-500/20 text-emerald-400' 
            : 'bg-red-500/10 border-red-500/20 text-red-400'
        }`}>
          {statusMsg.type === 'success' && <Check className="w-4 h-4 shrink-0" />}
          <span>{statusMsg.text}</span>
        </div>
      )}

      {/* Upload & URL Input */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-medium text-gray-300 mb-2">Upload Logo File (PNG, JPG, SVG)</label>
          <div className="relative">
            <input 
              type="file"
              accept="image/*"
              onChange={handleFileUpload}
              className="w-full px-4 py-2.5 bg-dark-bg border border-dark-border rounded-xl file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-xs file:font-semibold file:bg-gold file:text-dark-bg hover:file:bg-gold-hover cursor-pointer text-sm text-gray-400"
            />
          </div>
          <p className="text-xs text-gray-500 mt-2">Recommended: square 1:1 image, at least 256x256 pixels.</p>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-300 mb-2">Or Direct Image URL</label>
          <input 
            type="url"
            value={logoUrl}
            onChange={(e) => {
              setLogoUrl(e.target.value);
              setPreviewUrl(e.target.value);
            }}
            placeholder="https://example.com/logo.png"
            className="w-full px-4 py-3 bg-dark-bg text-white border border-dark-border rounded-xl outline-none focus:border-gold text-sm transition-colors"
          />
          <p className="text-xs text-gray-500 mt-2">Paste a public image URL or data URI.</p>
        </div>
      </div>

      <div className="flex justify-end pt-4 border-t border-dark-border">
        <button
          onClick={handleSave}
          disabled={saving}
          className="bg-gold text-dark-bg px-6 py-2.5 rounded-xl font-bold uppercase tracking-widest text-xs hover:bg-gold-hover transition-colors disabled:opacity-50 flex items-center gap-2"
        >
          {saving ? 'Saving...' : 'Save Brand Logo'}
        </button>
      </div>
    </div>
  );
}

function ThemeSettingsEditor() {
  const { getToken } = useAuth();
  const [data, setData] = useState({
    gold: '#c8a97e',
    goldHover: '#b5956a',
    darkBg: '#111111',
    darkSurface: '#1a1a1a',
    darkSurface2: '#222222',
    darkBorder: '#333333',
    texture: 'rgba(255, 255, 255, 0.03)',
    textColor: '#f5f5f5'
  });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    fetch('/api/settings/theme_colors')
      .then(res => res.json())
      .then(d => {
        if (d && d.gold) {
          setData(d);
        }
      })
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      const token = await getToken();
      await fetch('/api/settings/theme_colors', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(data)
      });
      alert('Theme colors updated successfully! Refresh to see changes across the site.');
      document.documentElement.style.setProperty('--color-gold', data.gold);
      document.documentElement.style.setProperty('--color-gold-hover', data.goldHover);
      document.documentElement.style.setProperty('--color-dark-bg', data.darkBg);
      document.documentElement.style.setProperty('--color-dark-surface', data.darkSurface);
      document.documentElement.style.setProperty('--color-dark-surface-2', data.darkSurface2);
      document.documentElement.style.setProperty('--color-dark-border', data.darkBorder);
      document.documentElement.style.setProperty('--color-texture', data.texture);
      document.documentElement.style.setProperty('--color-text-main', data.textColor);
    } catch (e) {
      console.error(e);
      alert('Failed to save settings');
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <div className="text-gray-500">Loading theme settings...</div>;

  return (
    <form onSubmit={handleSave} className="bg-dark-surface rounded-2xl border border-dark-border p-6 mb-8 shadow-xl shadow-black/50">
      <h3 className="text-lg font-serif text-white mb-4 pb-2 border-b border-dark-border">Brand Colors (ID & Website)</h3>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        <div>
          <label className="block text-sm font-medium text-gray-300 mb-1">Primary Accent (Gold)</label>
          <div className="flex items-center gap-3">
            <input type="color" value={data.gold} onChange={e => setData({...data, gold: e.target.value})} className="h-10 w-10 rounded cursor-pointer bg-dark-bg border border-dark-border" />
            <input type="text" value={data.gold} onChange={e => setData({...data, gold: e.target.value})} className="w-full px-4 py-3 bg-dark-bg text-white border border-dark-border rounded-xl outline-none" />
          </div>
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-300 mb-1">Primary Hover</label>
          <div className="flex items-center gap-3">
            <input type="color" value={data.goldHover} onChange={e => setData({...data, goldHover: e.target.value})} className="h-10 w-10 rounded cursor-pointer bg-dark-bg border border-dark-border" />
            <input type="text" value={data.goldHover} onChange={e => setData({...data, goldHover: e.target.value})} className="w-full px-4 py-3 bg-dark-bg text-white border border-dark-border rounded-xl outline-none" />
          </div>
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-300 mb-1">Background Base</label>
          <div className="flex items-center gap-3">
            <input type="color" value={data.darkBg} onChange={e => setData({...data, darkBg: e.target.value})} className="h-10 w-10 rounded cursor-pointer bg-dark-bg border border-dark-border" />
            <input type="text" value={data.darkBg} onChange={e => setData({...data, darkBg: e.target.value})} className="w-full px-4 py-3 bg-dark-bg text-white border border-dark-border rounded-xl outline-none" />
          </div>
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-300 mb-1">Surface Base (Cards)</label>
          <div className="flex items-center gap-3">
            <input type="color" value={data.darkSurface} onChange={e => setData({...data, darkSurface: e.target.value})} className="h-10 w-10 rounded cursor-pointer bg-dark-bg border border-dark-border" />
            <input type="text" value={data.darkSurface} onChange={e => setData({...data, darkSurface: e.target.value})} className="w-full px-4 py-3 bg-dark-bg text-white border border-dark-border rounded-xl outline-none" />
          </div>
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-300 mb-1">Surface Highlight</label>
          <div className="flex items-center gap-3">
            <input type="color" value={data.darkSurface2} onChange={e => setData({...data, darkSurface2: e.target.value})} className="h-10 w-10 rounded cursor-pointer bg-dark-bg border border-dark-border" />
            <input type="text" value={data.darkSurface2} onChange={e => setData({...data, darkSurface2: e.target.value})} className="w-full px-4 py-3 bg-dark-bg text-white border border-dark-border rounded-xl outline-none" />
          </div>
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-300 mb-1">Borders</label>
          <div className="flex items-center gap-3">
            <input type="color" value={data.darkBorder} onChange={e => setData({...data, darkBorder: e.target.value})} className="h-10 w-10 rounded cursor-pointer bg-dark-bg border border-dark-border" />
            <input type="text" value={data.darkBorder} onChange={e => setData({...data, darkBorder: e.target.value})} className="w-full px-4 py-3 bg-dark-bg text-white border border-dark-border rounded-xl outline-none" />
          </div>
        </div>
              <div>
          <label className="block text-sm font-medium text-gray-300 mb-1">Texture / Grid Color</label>
          <div className="flex items-center gap-3">
            <input type="color" value={data.texture?.length === 7 ? data.texture : '#ffffff'} onChange={e => setData({...data, texture: e.target.value})} className="h-10 w-10 rounded cursor-pointer bg-dark-bg border border-dark-border" />
            <input type="text" value={data.texture || ''} onChange={e => setData({...data, texture: e.target.value})} placeholder="e.g. #ffffff" className="w-full px-4 py-3 bg-dark-bg text-white border border-dark-border rounded-xl outline-none" />
          </div>
        </div>
              <div>
          <label className="block text-sm font-medium text-gray-300 mb-1">Text Color</label>
          <div className="flex items-center gap-3">
            <input type="color" value={data.textColor?.length === 7 ? data.textColor : '#f5f5f5'} onChange={e => setData({...data, textColor: e.target.value})} className="h-10 w-10 rounded cursor-pointer bg-dark-bg border border-dark-border" />
            <input type="text" value={data.textColor || ''} onChange={e => setData({...data, textColor: e.target.value})} placeholder="e.g. #f5f5f5" className="w-full px-4 py-3 bg-dark-bg text-white border border-dark-border rounded-xl outline-none" />
          </div>
        </div>
      </div>
      <div className="mt-6 flex justify-end">
        <button type="submit" disabled={saving} className="bg-gold text-dark-bg px-6 py-2.5 rounded-xl font-bold uppercase tracking-widest text-xs hover:bg-gold-hover transition-colors disabled:opacity-50">
          {saving ? 'Saving...' : 'Save Theme Colors'}
        </button>
      </div>
    </form>
  );
}


function AboutSettingsEditor() {
  const { getToken } = useAuth();
  const [data, setData] = useState({
    founder: { name: '', role: '', description: '', imageUrl: '' },
    ceo: { name: '', role: '', description: '', imageUrl: '' }
  });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    fetch('/api/settings/about_page')
      .then(res => res.json())
      .then(d => {
        if (d && d.founder && d.ceo) {
          setData(d);
        } else {
          // Default fallbacks if empty
          setData({
            founder: {
              name: "Mahammad Aqheel",
              role: "Founder & Frontend Designer",
              description: "Mahammad Aqheel is the visionary founder of the Nexus team...",
              imageUrl: ""
            },
            ceo: {
              name: "Mohammed Raheel",
              role: "CEO & Backend Manager",
              description: "Mohammed Raheel serves as the CEO of the team...",
              imageUrl: ""
            }
          });
        }
      })
      .finally(() => setLoading(false));
  }, []);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>, person: 'founder' | 'ceo') => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64String = reader.result as string;
        setData(prev => ({
          ...prev,
          [person]: {
            ...prev[person],
            imageUrl: base64String
          }
        }));
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSave = async () => {
    setSaving(true);
    try {
      const token = await getToken();
      await fetch('/api/settings/about_page', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(data)
      });
      alert('About page updated successfully!');
    } catch (e) {
      console.error(e);
      alert('Failed to save settings.');
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <div>Loading settings...</div>;

  return (
    <div className="bg-dark-surface rounded-2xl shadow-xl shadow-black/50 border border-dark-border p-6 sm:p-8 space-y-12">
      <div>
        <h3 className="text-xl font-serif text-gold mb-6 border-b border-dark-border pb-3">Founder Profile (Left Card)</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-1">Name</label>
            <input 
              className="w-full px-4 py-2 border border-dark-border rounded-lg" 
              value={data.founder.name} 
              onChange={e => setData({...data, founder: {...data.founder, name: e.target.value}})} 
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-1">Role</label>
            <input 
              className="w-full px-4 py-2 border border-dark-border rounded-lg" 
              value={data.founder.role} 
              onChange={e => setData({...data, founder: {...data.founder, role: e.target.value}})} 
            />
          </div>
          <div className="sm:col-span-2">
            <label className="block text-sm font-medium text-gray-300 mb-1">Profile Image Upload</label>
            <div className="flex items-center gap-4">
              {data.founder.imageUrl && (
                <img src={data.founder.imageUrl} alt="Founder Preview" className="w-12 h-12 rounded-full object-cover border border-dark-border" />
              )}
              <input 
                type="file"
                accept="image/*"
                className="w-full px-4 py-2 border border-dark-border rounded-lg file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-semibold file:bg-dark-surface-2 file:text-gold hover:file:bg-blue-100 cursor-pointer" 
                onChange={e => handleImageUpload(e, 'founder')} 
              />
              {data.founder.imageUrl && (
                <button 
                  onClick={() => setData({...data, founder: {...data.founder, imageUrl: ''}})}
                  className="text-red-500 hover:text-red-700 text-sm font-medium px-3 py-2"
                >
                  Clear
                </button>
              )}
            </div>
          </div>
          <div className="sm:col-span-2">
            <label className="block text-sm font-medium text-gray-300 mb-1">Description</label>
            <textarea 
              rows={4}
              className="w-full px-4 py-2 border border-dark-border rounded-lg" 
              value={data.founder.description} 
              onChange={e => setData({...data, founder: {...data.founder, description: e.target.value}})} 
            />
          </div>
        </div>
      </div>

      <div>
        <h3 className="text-xl font-serif text-gold mb-6 border-b border-dark-border pb-3">CEO Profile (Right Card)</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-1">Name</label>
            <input 
              className="w-full px-4 py-2 border border-dark-border rounded-lg" 
              value={data.ceo.name} 
              onChange={e => setData({...data, ceo: {...data.ceo, name: e.target.value}})} 
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-1">Role</label>
            <input 
              className="w-full px-4 py-2 border border-dark-border rounded-lg" 
              value={data.ceo.role} 
              onChange={e => setData({...data, ceo: {...data.ceo, role: e.target.value}})} 
            />
          </div>
          <div className="sm:col-span-2">
            <label className="block text-sm font-medium text-gray-300 mb-1">Profile Image Upload</label>
            <div className="flex items-center gap-4">
              {data.ceo.imageUrl && (
                <img src={data.ceo.imageUrl} alt="CEO Preview" className="w-12 h-12 rounded-full object-cover border border-dark-border" />
              )}
              <input 
                type="file"
                accept="image/*"
                className="w-full px-4 py-2 border border-dark-border rounded-lg file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-semibold file:bg-dark-surface-2 file:text-gold hover:file:bg-blue-100 cursor-pointer" 
                onChange={e => handleImageUpload(e, 'ceo')} 
              />
              {data.ceo.imageUrl && (
                <button 
                  onClick={() => setData({...data, ceo: {...data.ceo, imageUrl: ''}})}
                  className="text-red-500 hover:text-red-700 text-sm font-medium px-3 py-2"
                >
                  Clear
                </button>
              )}
            </div>
          </div>
          <div className="sm:col-span-2">
            <label className="block text-sm font-medium text-gray-300 mb-1">Description</label>
            <textarea 
              rows={4}
              className="w-full px-4 py-2 border border-dark-border rounded-lg" 
              value={data.ceo.description} 
              onChange={e => setData({...data, ceo: {...data.ceo, description: e.target.value}})} 
            />
          </div>
        </div>
      </div>

      <div className="flex justify-end">
        <button 
          onClick={handleSave}
          disabled={saving}
          className="bg-gray-900 text-white px-6 py-2.5 rounded-xl font-medium hover:bg-gray-800 disabled:opacity-50"
        >
          {saving ? 'Saving...' : 'Save Settings'}
        </button>
      </div>
    </div>
  );
}
