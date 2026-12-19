import React, { useState, useEffect } from 'react';
import { useTeam } from '../store';
import { TeamMember } from '../types';
import { useAuth } from '../AuthContext';
import QRCodeDisplay from '../components/QRCodeDisplay';
import { Plus, Trash2, Edit2, X, Check, LogIn, LogOut, FileSpreadsheet, ExternalLink, UserPlus, ChevronDown, ChevronUp, Sparkles, Tag, Mail, Send, CheckCircle2 } from 'lucide-react';
import { Link } from 'react-router-dom';

const emptyMember: TeamMember = {
  id: '',
  name: '',
  role: '',
  bio: '',
  photoUrl: '',
  coverUrl: '',
  fontFamily: 'sans',
  themeColor: '',
  achievements: [],
  skills: [],
  linkedin: '',
  instagram: '',
  github: '',
  phone: '',
  email: ''
};

export default function Admin() {
  const { members, addMember, updateMember, deleteMember, loading: teamLoading } = useTeam();
  const { user, signIn, logOut, loading: authLoading, getGoogleAccessToken } = useAuth();
  const [editingId, setEditingId] = useState<string | null>(null);
  const [formData, setFormData] = useState<TeamMember | null>(null);
  const [skillsText, setSkillsText] = useState('');
  const [achievementsText, setAchievementsText] = useState('');
  const [showQR, setShowQR] = useState<string | null>(null);
  
  const [isExporting, setIsExporting] = useState(false);
  const [sheetLink, setSheetLink] = useState<string | null>(null);

  const [confirmDeleteMember, setConfirmDeleteMember] = useState<string | null>(null);

  if (authLoading || teamLoading) {
    return <div className="p-12 text-center text-gray-500">Loading...</div>;
  }

  if (!user) {
    return (
      <div className="max-w-md mx-auto mt-24 bg-dark-surface p-10 rounded-[2rem] shadow-2xl border border-dark-border text-center">
        <div className="w-16 h-16 bg-dark-bg border border-dark-border rounded-full flex items-center justify-center mx-auto mb-8">
          <LogIn className="w-6 h-6 text-gold" />
        </div>
        <h1 className="text-3xl font-sans font-bold text-white mb-4">Admin Portal</h1>
        <p className="text-gray-400 text-sm leading-relaxed mb-10">
          Secure access required. Please sign in with an authorized Google Workspace or Gmail account to manage collective identities and access control.
        </p>
        <button 
          onClick={signIn}
          className="w-full bg-gold hover:bg-gold-hover text-black font-bold py-4 px-4 rounded-xl transition-colors flex items-center justify-center gap-3"
        >
          Authenticate via Google
        </button>
      </div>
    );
  }

  const allowedEmails = ['insta.bithacker@gmail.com', '69.creww@gmail.com'];
  if (!user.email || !allowedEmails.includes(user.email)) {
    return (
      <div className="max-w-md mx-auto mt-24 bg-dark-surface p-8 rounded-2xl shadow-sm border border-dark-border text-center">
        <div className="w-16 h-16 bg-red-900/30 text-red-400 rounded-full flex items-center justify-center mx-auto mb-6">
          <X className="w-8 h-8" />
        </div>
        <h1 className="text-2xl font-serif text-white mb-2">Access Denied</h1>
        <p className="text-gray-400 font-light mb-8">
          The account <strong>{user.email}</strong> is not authorized to access the admin panel.
        </p>
        <button 
          onClick={logOut}
          className="w-full bg-dark-surface-2 hover:bg-dark-border text-white font-medium py-3 px-4 rounded-xl transition-colors flex items-center justify-center gap-2"
        >
          <LogOut className="w-5 h-5" />
          Sign Out
        </button>
      </div>
    );
  }

  const handleEdit = (member: TeamMember) => {
    setEditingId(member.id);
    setFormData({ ...member });
    setSkillsText((member.skills || []).join(', '));
    setAchievementsText((member.achievements || []).join(', '));
  };

  const handleAddNew = () => {
    setEditingId('new');
    setFormData({ ...emptyMember, id: Math.random().toString(36).substring(2, 9) });
    setSkillsText('');
    setAchievementsText('');
  };

  const handleCancel = () => {
    setEditingId(null);
    setFormData(null);
    setSkillsText('');
    setAchievementsText('');
  };

  const handlePopulateFromRequest = (req: any) => {
    setEditingId('new');
    const parsedSkills = req.skills 
      ? req.skills.split(',').map((s: string) => s.trim()).filter(Boolean) 
      : [];
    setFormData({
      ...emptyMember,
      id: Math.random().toString(36).substring(2, 9),
      name: req.name || '',
      email: req.email || '',
      role: req.role || 'Team Member',
      bio: req.description || '',
      skills: parsedSkills,
    });
    setSkillsText(parsedSkills.join(', '));
    setAchievementsText('');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const syncDataToSheets = async (currentMembers: TeamMember[]) => {
    const token = getGoogleAccessToken();
    if (!token) return;

    try {
      let sheetId = localStorage.getItem('nexus_team_spreadsheet_id');

      if (!sheetId) {
        const createRes = await fetch('https://sheets.googleapis.com/v4/spreadsheets', {
          method: 'POST',
          headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({
            properties: {
              title: 'Nexus Team Members Master List'
            }
          })
        });
        
        if (!createRes.ok) throw new Error('Failed to create spreadsheet');
        const spreadsheet = await createRes.json();
        sheetId = spreadsheet.spreadsheetId;
        localStorage.setItem('nexus_team_spreadsheet_id', sheetId!);
      }

      const values = [
        ['Name', 'Name ID', 'Phone Number', 'Role'],
        ...currentMembers.map(m => [m.name, m.id, m.phone, m.role])
      ];
      
      // Clear previous data
      await fetch(`https://sheets.googleapis.com/v4/spreadsheets/${sheetId}/values/Sheet1!A:D:clear`, {
        method: 'POST',
        headers: { 'Authorization': `Bearer ${token}` }
      });

      const updateRes = await fetch(`https://sheets.googleapis.com/v4/spreadsheets/${sheetId}/values/Sheet1!A1:D${values.length}?valueInputOption=USER_ENTERED`, {
        method: 'PUT',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ values })
      });
      
      if (!updateRes.ok) {
        if (updateRes.status === 403 || updateRes.status === 404) {
          localStorage.removeItem('nexus_team_spreadsheet_id');
        }
        throw new Error('Failed to write data to spreadsheet');
      }
    } catch (e) {
      console.error('Error syncing to sheets:', e);
      throw e;
    }
  };

  const exportToSheets = async () => {
    const token = getGoogleAccessToken();
    if (!token) {
      alert("Please sign in again to grant Google Sheets access.");
      signIn();
      return;
    }
    
    setIsExporting(true);
    setSheetLink(null);
    try {
      await syncDataToSheets(members);
      const sheetId = localStorage.getItem('nexus_team_spreadsheet_id');
      setSheetLink(`https://docs.google.com/spreadsheets/d/${sheetId}`);
    } catch (e: any) {
      alert('Error exporting to Google Sheets: ' + e.message);
    } finally {
      setIsExporting(false);
    }
  };

  const parseCommaList = (value: string) =>
    value.split(',').map(item => item.trim()).filter(Boolean);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>, field: 'photoUrl' | 'coverUrl') => {
    const file = e.target.files?.[0];
    if (!file || !formData) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      const img = new Image();
      img.onload = () => {
        const canvas = document.createElement('canvas');
        let width = img.width;
        let height = img.height;
        const maxDim = 800;

        if (width > height && width > maxDim) {
          height = Math.round((height * maxDim) / width);
          width = maxDim;
        } else if (height > maxDim) {
          width = Math.round((width * maxDim) / height);
          height = maxDim;
        }

        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        if (ctx) {
          ctx.drawImage(img, 0, 0, width, height);
          const dataUrl = canvas.toDataURL('image/jpeg', 0.8);
          setFormData({ ...formData, [field]: dataUrl });
        }
      };
      img.src = event.target?.result as string;
    };
    reader.readAsDataURL(file);
  };

  const handleSave = async () => {
    if (!formData) return;

    const payload: TeamMember = {
      ...formData,
      skills: parseCommaList(skillsText),
      achievements: parseCommaList(achievementsText),
    };
    
    try {
      let updatedMembers = [...members];

      if (editingId === 'new') {
        await addMember(payload);
        if (updatedMembers.some(m => m.id === payload.id)) {
          updatedMembers = updatedMembers.map(m => m.id === payload.id ? payload : m);
        } else {
          updatedMembers.push(payload);
        }
      } else {
        await updateMember(payload.id, payload);
        updatedMembers = updatedMembers.map(m => m.id === payload.id ? payload : m);
      }
      
      // Auto sync to sheets in background
      syncDataToSheets(updatedMembers).catch(console.error);

      setEditingId(null);
      setFormData(null);
      setSkillsText('');
      setAchievementsText('');
    } catch (err) {
      console.error("Save failed", err);
      alert("Failed to save member.");
    }
  };

  const getFullUrl = (memberId: string) => {
    return `${window.location.origin}/team/${memberId}`;
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-8 gap-4">
        <div>
          <h1 className="text-3xl font-extrabold text-white">Admin Panel</h1>
          <p className="text-gray-500 mt-1">Manage team members and generate QR codes.</p>
        </div>
        <div className="flex items-center gap-3 flex-wrap">
          <Link to="/settings" className="flex items-center gap-2 bg-dark-surface-2 hover:bg-dark-border text-white px-4 py-2.5 rounded-xl font-medium transition-colors">
            Site Settings
          </Link>
          <button 
            onClick={exportToSheets}
            disabled={isExporting}
            className="flex items-center gap-2 bg-green-600 hover:bg-green-700 disabled:bg-dark-surface-2 disabled:cursor-not-allowed text-white px-5 py-2.5 rounded-xl font-medium transition-colors"
          >
            <FileSpreadsheet className="w-5 h-5" />
            {isExporting ? 'Exporting...' : 'Export to Sheets'}
          </button>
          <button 
            onClick={handleAddNew}
            disabled={editingId !== null}
            className="flex items-center gap-2 bg-gold hover:bg-gold-hover disabled:bg-dark-surface-2 disabled:cursor-not-allowed text-white px-5 py-2.5 rounded-xl font-medium transition-colors"
          >
            <Plus className="w-5 h-5" />
            Add Member
          </button>
          <button 
            onClick={logOut}
            className="flex items-center gap-2 bg-dark-surface-2 hover:bg-dark-border text-gray-300 px-4 py-2.5 rounded-xl font-medium transition-colors"
          >
            <LogOut className="w-5 h-5" />
            Sign Out
          </button>
        </div>
      </div>
      
      {sheetLink && (
        <div className="mb-8 p-4 bg-green-900/20 border border-green-200 rounded-xl flex items-center justify-between">
          <div className="flex items-center gap-2 text-green-300">
            <Check className="w-5 h-5" />
            <span>Successfully exported data to Google Sheets!</span>
          </div>
          <a 
            href={sheetLink} 
            target="_blank" 
            rel="noreferrer"
            className="flex items-center gap-1 px-4 py-2 bg-dark-surface border border-green-200 text-green-700 rounded-lg font-medium hover:bg-green-900/20 transition-colors"
          >
            Open Sheet <ExternalLink className="w-4 h-4" />
          </a>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Member List */}
        <div className="lg:col-span-1 space-y-4">
          <h2 className="text-lg font-serif text-white mb-4 border-b border-dark-border pb-2">Team Members</h2>
          {members.length === 0 && <p className="text-gray-500 text-sm">No members found.</p>}
          
          {members.map(member => (
            <div 
              key={member.id} 
              className={`p-4 rounded-xl border transition-colors ${editingId === member.id ? 'border-gold bg-dark-surface-2' : 'border-dark-border bg-dark-surface hover:border-blue-300'}`}
            >
              <div className="flex items-center gap-3 mb-3">
                <div className="w-12 h-12 rounded-full overflow-hidden bg-dark-surface-2 shrink-0">
                  {member.photoUrl ? (
                    <img src={member.photoUrl} alt={member.name} className="w-full h-full object-cover" />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-xs text-gray-400">Img</div>
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="font-serif text-white truncate">{member.name}</h3>
                  <p className="text-xs text-gray-500 truncate">{member.role}</p>
                </div>
              </div>
              <div className="flex items-center gap-2 pt-3 border-t border-dark-border">
                <button 
                  onClick={() => handleEdit(member)}
                  className="flex-1 flex items-center justify-center gap-1 py-1.5 px-2 text-xs font-medium text-gray-300 bg-dark-surface-2 hover:bg-dark-border rounded-md transition-colors"
                >
                  <Edit2 className="w-3.5 h-3.5" /> Edit
                </button>
                <button 
                  onClick={() => setShowQR(showQR === member.id ? null : member.id)}
                  className="flex-1 flex items-center justify-center gap-1 py-1.5 px-2 text-xs font-medium text-gold bg-blue-100 hover:bg-blue-200 rounded-md transition-colors"
                >
                  QR Code
                </button>
                <button 
                  onClick={async () => {
                    if (confirmDeleteMember === member.id) {
                      await deleteMember(member.id);
                      if (editingId === member.id) handleCancel();
                      syncDataToSheets(members.filter(m => m.id !== member.id)).catch(console.error);
                      setConfirmDeleteMember(null);
                    } else {
                      setConfirmDeleteMember(member.id);
                      setTimeout(() => setConfirmDeleteMember(null), 3000);
                    }
                  }}
                  className={`p-1.5 rounded-md transition-colors ${confirmDeleteMember === member.id ? 'bg-red-600 text-white' : 'text-red-400 hover:bg-red-900/20'}`}
                  title={confirmDeleteMember === member.id ? "Click to confirm deletion" : "Delete member"}
                >
                  {confirmDeleteMember === member.id ? <Check className="w-4 h-4" /> : <Trash2 className="w-4 h-4" />}
                </button>
              </div>
              
              {showQR === member.id && (
                <div className="mt-4 pt-4 border-t border-dark-border">
                  <QRCodeDisplay url={getFullUrl(member.id)} name={member.name} />
                  <Link to={`/team/${member.id}`} target="_blank" className="block text-center text-xs text-gold hover:underline mt-2">
                    Open Profile
                  </Link>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Edit Form */}
        <div className="lg:col-span-2">
          {editingId ? (
            <div className="bg-dark-surface rounded-2xl shadow-sm border border-dark-border p-6 sm:p-8">
              <div className="flex items-center justify-between mb-6 pb-4 border-b border-dark-border">
                <h2 className="text-xl font-serif text-white">
                  {editingId === 'new' ? 'Add New Member' : 'Edit Member'}
                </h2>
                <button onClick={handleCancel} className="text-gray-400 hover:text-gray-400">
                  <X className="w-6 h-6" />
                </button>
              </div>

              {formData && (
                <div className="space-y-6">
                  {/* Basic Info */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1 sm:col-span-2">
                      <label className="block text-sm font-medium text-gray-300">URL Slug / ID</label>
                      <input 
                        type="text" 
                        value={formData.id} 
                        onChange={e => setFormData({...formData, id: e.target.value.toLowerCase().replace(/[^a-z0-9-]/g, '')})}
                        disabled={editingId !== 'new'}
                        className="w-full px-4 py-2 border border-dark-border rounded-lg focus:ring-2 focus:ring-gold focus:border-gold disabled:bg-dark-surface-2"
                        placeholder="e.g. aqheel-sharma"
                      />
                      {editingId === 'new' && <p className="text-xs text-gray-500">This forms the URL: /team/slug</p>}
                    </div>
                    
                    <div className="space-y-1">
                      <label className="block text-sm font-medium text-gray-300">Full Name</label>
                      <input 
                        type="text" 
                        value={formData.name} 
                        onChange={e => setFormData({...formData, name: e.target.value})}
                        className="w-full px-4 py-2 border border-dark-border rounded-lg focus:ring-2 focus:ring-gold focus:border-gold"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="block text-sm font-medium text-gray-300">Role / Title</label>
                      <input 
                        type="text" 
                        value={formData.role} 
                        onChange={e => setFormData({...formData, role: e.target.value})}
                        className="w-full px-4 py-2 border border-dark-border rounded-lg focus:ring-2 focus:ring-gold focus:border-gold"
                      />
                    </div>
                    <div className="space-y-1 sm:col-span-2">
                      <label className="block text-sm font-medium text-gray-300">Photo (Avatar)</label>
                      <input 
                        type="file" 
                        accept="image/*"
                        onChange={e => handleImageUpload(e, 'photoUrl')}
                        className="w-full px-4 py-2 border border-dark-border rounded-lg focus:ring-2 focus:ring-gold focus:border-gold"
                      />
                      {formData.photoUrl && (
                        <div className="mt-2">
                          <img src={formData.photoUrl} alt="Preview" className="w-16 h-16 rounded-full object-cover border" />
                        </div>
                      )}
                    </div>
                    <div className="space-y-1 sm:col-span-2">
                      <label className="block text-sm font-medium text-gray-300">Background/Cover Photo</label>
                      <input 
                        type="file" 
                        accept="image/*"
                        onChange={e => handleImageUpload(e, 'coverUrl')}
                        className="w-full px-4 py-2 border border-dark-border rounded-lg focus:ring-2 focus:ring-gold focus:border-gold"
                      />
                      {formData.coverUrl && (
                        <div className="mt-2">
                          <img src={formData.coverUrl} alt="Cover Preview" className="h-16 w-32 object-cover rounded border" />
                        </div>
                      )}
                    </div>
                    <div className="space-y-1 sm:col-span-2">
                      <label className="block text-sm font-medium text-gray-300">Font Option</label>
                      <select 
                        value={formData.fontFamily || 'sans'} 
                        onChange={e => setFormData({...formData, fontFamily: e.target.value})}
                        className="w-full px-4 py-2 border border-dark-border rounded-lg focus:ring-2 focus:ring-gold focus:border-gold bg-dark-surface"
                      >
                        <option value="sans">Modern Sans (Default)</option>
                        <option value="serif">Classic Serif</option>
                        <option value="mono">Typewriter Mono</option>
                      </select>
                    </div>
                    <div className="space-y-1 sm:col-span-2">
                      <label className="block text-sm font-medium text-gray-300">ID Accent Color (Optional)</label>
                      <div className="flex items-center gap-3">
                        <input 
                          type="color" 
                          value={formData.themeColor || '#c8a97e'} 
                          onChange={e => setFormData({...formData, themeColor: e.target.value})}
                          className="h-10 w-10 rounded cursor-pointer bg-dark-bg border border-dark-border" 
                        />
                        <input 
                          type="text" 
                          placeholder="e.g. #c8a97e"
                          value={formData.themeColor || ''} 
                          onChange={e => setFormData({...formData, themeColor: e.target.value})}
                          className="w-full px-4 py-2 bg-dark-bg text-white border border-dark-border rounded-xl focus:ring-1 focus:ring-gold focus:border-gold outline-none transition-colors" 
                        />
                      </div>
                      <p className="text-xs text-gray-500 mt-1">Leave empty to use the global site gold color.</p>
                    </div>

                    <div className="space-y-1 sm:col-span-2">
                      <label className="block text-sm font-medium text-gray-300">About Information (Bio)</label>
                      <textarea 
                        value={formData.bio} 
                        onChange={e => setFormData({...formData, bio: e.target.value})}
                        rows={3}
                        className="w-full px-4 py-2 border border-dark-border rounded-lg focus:ring-2 focus:ring-gold focus:border-gold resize-none"
                      />
                    </div>
                  </div>

                  {/* Lists */}
                  <div className="grid grid-cols-1 gap-4 pt-4 border-t border-dark-border">
                    <div className="space-y-1">
                      <label className="block text-sm font-medium text-gray-300">Achievements (comma separated)</label>
                      <input 
                        type="text" 
                        value={achievementsText} 
                        onChange={e => setAchievementsText(e.target.value)}
                        className="w-full px-4 py-2 bg-dark-bg text-white border border-dark-border rounded-lg focus:ring-2 focus:ring-gold focus:border-gold outline-none"
                        placeholder="Award 1, Award 2"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="block text-sm font-medium text-gray-300">Skills (comma separated)</label>
                      <input 
                        type="text" 
                        value={skillsText} 
                        onChange={e => setSkillsText(e.target.value)}
                        className="w-full px-4 py-2 bg-dark-bg text-white border border-dark-border rounded-lg focus:ring-2 focus:ring-gold focus:border-gold outline-none"
                        placeholder="React, Design, C++"
                      />
                    </div>
                  </div>

                  {/* Contacts */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-dark-border">
                    <div className="space-y-1">
                      <label className="block text-sm font-medium text-gray-300">Email</label>
                      <input 
                        type="email" 
                        value={formData.email} 
                        onChange={e => setFormData({...formData, email: e.target.value})}
                        className="w-full px-4 py-2 border border-dark-border rounded-lg focus:ring-2 focus:ring-gold focus:border-gold"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="block text-sm font-medium text-gray-300">Phone</label>
                      <input 
                        type="text" 
                        value={formData.phone} 
                        onChange={e => setFormData({...formData, phone: e.target.value})}
                        className="w-full px-4 py-2 border border-dark-border rounded-lg focus:ring-2 focus:ring-gold focus:border-gold"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="block text-sm font-medium text-gray-300">LinkedIn URL</label>
                      <input 
                        type="url" 
                        value={formData.linkedin} 
                        onChange={e => setFormData({...formData, linkedin: e.target.value})}
                        className="w-full px-4 py-2 border border-dark-border rounded-lg focus:ring-2 focus:ring-gold focus:border-gold"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="block text-sm font-medium text-gray-300">Instagram URL</label>
                      <input 
                        type="url" 
                        value={formData.instagram} 
                        onChange={e => setFormData({...formData, instagram: e.target.value})}
                        className="w-full px-4 py-2 border border-dark-border rounded-lg focus:ring-2 focus:ring-gold focus:border-gold"
                      />
                    </div>
                    <div className="space-y-1 sm:col-span-2">
                      <label className="block text-sm font-medium text-gray-300">GitHub URL</label>
                      <input 
                        type="url" 
                        value={formData.github} 
                        onChange={e => setFormData({...formData, github: e.target.value})}
                        className="w-full px-4 py-2 border border-dark-border rounded-lg focus:ring-2 focus:ring-gold focus:border-gold"
                      />
                    </div>
                  </div>

                  <div className="pt-6 border-t border-dark-border flex justify-end gap-3">
                    <button 
                      onClick={handleCancel}
                      className="px-5 py-2.5 text-gray-300 font-medium hover:bg-dark-surface-2 rounded-xl transition-colors"
                    >
                      Cancel
                    </button>
                    <button 
                      onClick={handleSave}
                      disabled={!formData.name || !formData.id}
                      className="px-5 py-2.5 bg-gold hover:bg-gold-hover text-white font-medium rounded-xl transition-colors flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      <Check className="w-5 h-5" />
                      Save Member
                    </button>
                  </div>
                </div>
              )}
            </div>
          ) : (
            <div className="bg-dark-bg rounded-2xl border border-dark-border border-dashed p-12 flex flex-col items-center justify-center text-center h-full min-h-[400px]">
              <div className="w-16 h-16 bg-dark-surface-2 rounded-full flex items-center justify-center mb-4 text-gray-400">
                <Edit2 className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-serif text-white mb-2">No Member Selected</h3>
              <p className="text-gray-500 max-w-sm">
                Select a member from the list to edit their profile, or click "Add Member" to create a new one.
              </p>
            </div>
          )}
        </div>
        {/* ID Requests List */}
        <div className="lg:col-span-3 mt-12 border-t border-dark-border pt-12">
          <IdRequestsManager onPopulateMember={handlePopulateFromRequest} />
        </div>


      </div>
    </div>
  );
}

function IdRequestsManager({ onPopulateMember }: { onPopulateMember?: (req: any) => void }) {
  const { getToken, getGoogleAccessToken, signIn } = useAuth();
  const [requests, setRequests] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [sendingEmailId, setSendingEmailId] = useState<string | null>(null);
  const [updatingId, setUpdatingId] = useState<string | null>(null);
  const [emailStatusMessage, setEmailStatusMessage] = useState<{ id: string; success: boolean; message: string } | null>(null);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);

  const fetchRequests = async () => {
    try {
      const token = await getToken();
      const res = await fetch('/api/id-requests', {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      if (res.ok) {
        setRequests(await res.json());
      }
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRequests();
  }, []);

  const getMailtoLink = (req: any, customToken?: string) => {
    const token = customToken || req.token || 'MISSING_TOKEN';
    const appUrl = window.location.origin;
    const registrationLink = `${appUrl}/register/${token}`;
    
    const subject = encodeURIComponent(`Action Required: Complete Your Nexus Team Registration (${req.name})`);
    const body = encodeURIComponent(`Hi ${req.name},

Congratulations! Your Nexus Team ID Request has been APPROVED.

To complete your registration, build your digital ID card, and join the official directory, please fill out your full profile information using the secure link below:

${registrationLink}

Please Note: 
- This link is unique to you and will automatically expire in 24 hours.
- You will be asked to provide your details (photo, background, bio, skills, achievements, phone, and social links).
- Once submitted, your profile will be created automatically.

Thank you for being a part of Nexus!

Best regards,
Mohammed Raheel (CEO)
mohammedrahil176@gmail.com
Nexus Team
`);
    return `mailto:${req.email}?subject=${subject}&body=${body}`;
  };

  const sendApprovalMail = async (req: any, customToken?: string) => {
    let googleToken = getGoogleAccessToken();
    const tokenToUse = customToken || req.token;
    
    if (!googleToken) {
      // Try to re-authorize smoothly
      googleToken = await signIn();
      if (!googleToken) {
        setEmailStatusMessage({
          id: req.id,
          success: false,
          message: 'Google login required to send email directly. Click "Connect Gmail" or use the "Open in Mail App" button below.'
        });
        return false;
      }
    }

    if (!tokenToUse) {
      setEmailStatusMessage({
        id: req.id,
        success: false,
        message: 'No registration token available. Please refresh the page.'
      });
      return false;
    }

    setSendingEmailId(req.id);
    try {
      const token = await getToken();
      const res = await fetch(`/api/id-requests/${req.id}/send-approval-email`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`,
          'x-google-token': googleToken
        },
        body: JSON.stringify({
          recipientEmail: req.email,
          recipientName: req.name,
          token: tokenToUse
        })
      });

      const resData = await res.json();
      if (res.ok && resData.success) {
        setEmailStatusMessage({
          id: req.id,
          success: true,
          message: `Approval email with registration link sent successfully to ${req.email}!`
        });
        return true;
      } else {
        // If expired or unauthorized, clear token so next attempt prompts re-auth
        if (res.status === 401 || res.status === 403) {
          sessionStorage.removeItem('google_access_token');
        }
        setEmailStatusMessage({
          id: req.id,
          success: false,
          message: resData.error || 'Failed to send email via Gmail API. You can also use "Open in Mail App".'
        });
        return false;
      }
    } catch (e: any) {
      console.error(e);
      setEmailStatusMessage({
        id: req.id,
        success: false,
        message: e.message || 'Error occurred while sending email.'
      });
      return false;
    } finally {
      setSendingEmailId(null);
    }
  };

  const handleUpdateStatus = async (id: string, status: string) => {
    if (updatingId === id) return;

    setUpdatingId(id);
    try {
      const token = await getToken();
      const res = await fetch(`/api/id-requests/${id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({ status })
      });
      if (res.ok) {
        fetchRequests();
      }
    } catch (e) {
      console.error(e);
    } finally {
      setUpdatingId(null);
    }
  };

  const handleDeleteRequest = async (id: string) => {
    try {
      const token = await getToken();
      const res = await fetch(`/api/id-requests/${id}`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });
      if (res.ok) {
        fetchRequests();
      }
    } catch (e) {
      console.error(e);
    }
  };

  const handleExport = async () => {
    try {
      const token = await getToken();
      const res = await fetch('/api/export/id-requests', {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      if (res.ok) {
        const blob = await res.blob();
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'id-requests.csv';
        document.body.appendChild(a);
        a.click();
        window.URL.revokeObjectURL(url);
      }
    } catch (e) {
      console.error(e);
      alert('Failed to export requests');
    }
  };

  return (
    <div>
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-6 gap-4">
        <div>
          <h2 className="text-2xl font-serif text-white">ID Creation Requests</h2>
          <p className="text-gray-500 mt-1">Manage submitted member requests, skills, bio descriptions, and export to CSV/Sheets.</p>
        </div>
        <button 
          onClick={handleExport}
          className="flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white px-5 py-2.5 rounded-xl font-medium transition-colors shadow-sm"
        >
          <FileSpreadsheet className="w-5 h-5" />
          Export to CSV
        </button>
      </div>

      {loading ? (
        <div className="text-gray-500 py-6">Loading requests...</div>
      ) : requests.length === 0 ? (
        <div className="bg-dark-bg rounded-2xl border border-dark-border border-dashed p-12 text-center text-gray-500">
          No ID requests found yet.
        </div>
      ) : (
        <div className="space-y-4">
          {requests.map(req => {
            const isExpanded = expandedId === req.id;
            const skillsList = req.skills ? req.skills.split(',').map((s: string) => s.trim()).filter(Boolean) : [];

            return (
              <div key={req.id} className="bg-dark-surface rounded-2xl shadow-sm border border-dark-border p-6 transition-all hover:border-dark-border">
                <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                  <div className="space-y-1">
                    <div className="flex items-center gap-3 flex-wrap">
                      <h3 className="text-lg font-serif text-white">{req.name}</h3>
                      {req.role && (
                        <span className="px-2.5 py-0.5 bg-dark-surface-2 text-gold text-xs font-semibold rounded-full">
                          {req.role}
                        </span>
                      )}
                      <span className={`px-2.5 py-0.5 text-xs font-semibold rounded-full ${
                        req.status === 'approved' ? 'bg-green-900/30 text-green-300' :
                        req.status === 'rejected' ? 'bg-red-900/30 text-red-300' :
                        'bg-yellow-100 text-yellow-800'
                      }`}>
                        {req.status.toUpperCase()}
                      </span>
                    </div>
                    
                    <div className="flex items-center gap-3 text-sm text-gray-500 flex-wrap">
                      <span>{req.email}</span>
                      <span>•</span>
                      <span>{req.gender}</span>
                      <span>•</span>
                      <span>Year {req.year}</span>
                      <span>•</span>
                      <span>{new Date(req.createdAt).toLocaleDateString(undefined, { year: 'numeric', month: 'short', day: 'numeric' })}</span>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex items-center gap-2 flex-wrap">
                    {onPopulateMember && (
                      <button
                        onClick={() => onPopulateMember(req)}
                        title="Create team member profile with these details"
                        className="flex items-center gap-1.5 px-3.5 py-2 bg-dark-surface-2 hover:bg-blue-100 text-gold text-sm font-medium rounded-xl transition-colors"
                      >
                        <UserPlus className="w-4 h-4" />
                        <span>Populate Profile</span>
                      </button>
                    )}

                    {req.status !== 'approved' && (
                      <button
                        disabled={updatingId === req.id}
                        onClick={() => handleUpdateStatus(req.id, 'approved')}
                        className="flex items-center gap-1.5 px-3.5 py-2 bg-green-600 hover:bg-green-700 text-white text-sm font-medium rounded-xl transition-colors shadow-sm disabled:opacity-50"
                        title="Approve request"
                      >
                        {updatingId === req.id ? (
                          <span>Approving...</span>
                        ) : (
                          <>
                            <Check className="w-4 h-4" />
                            <span>Approve</span>
                          </>
                        )}
                      </button>
                    )}
                    
                    {req.status === 'approved' && (
                      <button
                        disabled={sendingEmailId === req.id || updatingId === req.id}
                        onClick={() => sendApprovalMail(req)}
                        className="flex items-center gap-1.5 px-3 py-1.5 bg-dark-surface-2 hover:bg-blue-100 text-gold text-xs font-medium rounded-xl transition-colors disabled:opacity-50"
                        title="Send approval email via Gmail"
                      >
                        <Mail className="w-3.5 h-3.5" />
                        <span>{sendingEmailId === req.id ? 'Sending...' : 'Send Gmail'}</span>
                      </button>
                    )}

                    <a
                      href={getMailtoLink(req)}
                      className="flex items-center gap-1 px-3 py-1.5 bg-dark-surface-2 hover:bg-dark-border text-gray-300 text-xs font-medium rounded-xl transition-colors"
                      title="Open in your Gmail / Mail App"
                    >
                      <ExternalLink className="w-3.5 h-3.5" />
                      <span>Open Mail App</span>
                    </a>

                    {req.status !== 'rejected' && (
                      <button
                        disabled={updatingId === req.id}
                        onClick={() => handleUpdateStatus(req.id, 'rejected')}
                        className="px-3.5 py-2 bg-yellow-50 hover:bg-yellow-100 text-yellow-700 text-sm font-medium rounded-xl transition-colors disabled:opacity-50"
                      >
                        Reject
                      </button>
                    )}

                    <button
                      onClick={() => {
                        if (confirmDeleteId === req.id) {
                          handleDeleteRequest(req.id);
                          setConfirmDeleteId(null);
                        } else {
                          setConfirmDeleteId(req.id);
                          setTimeout(() => setConfirmDeleteId(null), 3000);
                        }
                      }}
                      className={`p-2 rounded-xl transition-colors ${confirmDeleteId === req.id ? 'bg-red-600 text-white' : 'text-red-500 hover:bg-red-900/20'}`}
                      title={confirmDeleteId === req.id ? "Click to confirm deletion" : "Delete Request"}
                    >
                      {confirmDeleteId === req.id ? <Check className="w-4 h-4" /> : <Trash2 className="w-4 h-4" />}
                    </button>
                  </div>
                </div>

                {/* Email notification status message */}
                {emailStatusMessage && emailStatusMessage.id === req.id && (
                  <div className={`mt-3 p-3 rounded-xl text-xs flex items-center gap-2 border ${
                    emailStatusMessage.success ? 'bg-green-900/20 text-green-300 border-green-200' : 'bg-red-900/20 text-red-300 border-red-200'
                  }`}>
                    {emailStatusMessage.success ? <CheckCircle2 className="w-4 h-4 text-green-400 shrink-0" /> : <X className="w-4 h-4 text-red-400 shrink-0" />}
                    <span>{emailStatusMessage.message}</span>
                  </div>
                )}

                {/* Skills Chips */}
                {skillsList.length > 0 && (
                  <div className="mt-4 pt-4 border-t border-dark-border flex items-center gap-2 flex-wrap">
                    <span className="text-xs font-medium text-gray-400 flex items-center gap-1 mr-1">
                      <Tag className="w-3.5 h-3.5" /> Skills:
                    </span>
                    {skillsList.map((skill: string, idx: number) => (
                      <span key={idx} className="px-2.5 py-1 bg-dark-surface-2 text-gray-300 text-xs font-medium rounded-lg">
                        {skill}
                      </span>
                    ))}
                  </div>
                )}

                {/* Description / Bio */}
                {req.description && (
                  <div className="mt-3 bg-dark-bg rounded-xl p-3.5 border border-dark-border">
                    <div className="flex items-center justify-between text-xs font-semibold text-gray-500 mb-1">
                      <span>ABOUT / DESCRIPTION:</span>
                      {req.description.length > 180 && (
                        <button
                          onClick={() => setExpandedId(isExpanded ? null : req.id)}
                          className="text-gold hover:text-gold flex items-center gap-0.5 text-xs font-medium"
                        >
                          {isExpanded ? (
                            <>Show less <ChevronUp className="w-3.5 h-3.5" /></>
                          ) : (
                            <>Read more <ChevronDown className="w-3.5 h-3.5" /></>
                          )}
                        </button>
                      )}
                    </div>
                    <p className={`text-sm text-gray-300 whitespace-pre-wrap ${!isExpanded && req.description.length > 180 ? 'line-clamp-2' : ''}`}>
                      {req.description}
                    </p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}


