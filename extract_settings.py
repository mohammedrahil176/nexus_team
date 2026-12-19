import re

with open('src/pages/Admin.tsx', 'r') as f:
    content = f.read()

# The editors start with "function ThemeSettingsEditor() {"
theme_idx = content.find("function ThemeSettingsEditor() {")
about_idx = content.find("function AboutSettingsEditor() {")
# They go all the way to the end of the file.
editors_code = content[theme_idx:]
# We will just write this out to a new file along with imports.

imports = """import React, { useState, useEffect } from 'react';
import { useAuth } from '../AuthContext';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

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

"""

with open('src/pages/Settings.tsx', 'w') as f:
    f.write(imports + editors_code)
