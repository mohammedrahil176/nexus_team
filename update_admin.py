import re

with open('src/pages/Admin.tsx', 'r') as f:
    content = f.read()

theme_editor = """
function ThemeSettingsEditor() {
  const { getToken } = useAuth();
  const [data, setData] = useState({
    gold: '#c8a97e',
    goldHover: '#b5956a',
    darkBg: '#111111',
    darkSurface: '#1a1a1a',
    darkSurface2: '#222222',
    darkBorder: '#333333'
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
      </div>
      <div className="mt-6 flex justify-end">
        <button type="submit" disabled={saving} className="bg-gold text-dark-bg px-6 py-2.5 rounded-xl font-bold uppercase tracking-widest text-xs hover:bg-gold-hover transition-colors disabled:opacity-50">
          {saving ? 'Saving...' : 'Save Theme Colors'}
        </button>
      </div>
    </form>
  );
}
"""

content = content.replace("function AboutSettingsEditor() {", theme_editor + "\n\nfunction AboutSettingsEditor() {")

# Add to Site Settings render block
settings_block_old = """        <div className="lg:col-span-3 mt-12 border-t border-dark-border pt-12">
          <h2 className="text-2xl font-serif text-white mb-6">Site Settings</h2>
          <AboutSettingsEditor />
        </div>"""
settings_block_new = """        <div className="lg:col-span-3 mt-12 border-t border-dark-border pt-12">
          <h2 className="text-2xl font-serif text-white mb-6">Site Settings</h2>
          <ThemeSettingsEditor />
          <h2 className="text-2xl font-serif text-white mb-6 mt-12">About Us Information</h2>
          <AboutSettingsEditor />
        </div>"""
content = content.replace(settings_block_old, settings_block_new)

# Update "Founder Information" and "CEO Information" labels to be more visible inside AboutSettingsEditor
content = content.replace('<h3 className="text-lg font-serif text-white mb-4 pb-2 border-b border-dark-border">Founder Information (Left Card)</h3>', '<h3 className="text-xl font-serif text-gold mb-6">Left Card Editor (Founder)</h3>')
content = content.replace('<h3 className="text-lg font-serif text-white mb-4 pb-2 border-b border-dark-border">CEO Information (Right Card)</h3>', '<h3 className="text-xl font-serif text-gold mb-6">Right Card Editor (CEO)</h3>')

# Also change the outer container of AboutSettingsEditor to be a nice block like ThemeSettingsEditor
content = content.replace('<div className="bg-dark-surface rounded-2xl shadow-sm border border-dark-border p-6 sm:p-8 space-y-8">', '<div className="bg-dark-surface rounded-2xl shadow-xl shadow-black/50 border border-dark-border p-6 sm:p-8 space-y-12">')

with open('src/pages/Admin.tsx', 'w') as f:
    f.write(content)

