'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';

interface BandMember {
  id: string;
  name: string;
  instrument: string;
  bio?: string;
  image?: string;
}

interface BioData {
  bandName: string;
  description: string;
  foundedYear?: number;
  genre?: string;
  members: BandMember[];
}

export default function BioEditor() {
  const [bioData, setBioData] = useState<BioData>({
    bandName: 'Future Nostalgia',
    description: 'An innovative band blending electronic and acoustic elements.',
    foundedYear: 2020,
    genre: 'Electronic Pop',
    members: []
  });
  
  const [newMember, setNewMember] = useState<Omit<BandMember, 'id'>>({
    name: '',
    instrument: '',
    bio: '',
    image: ''
  });
  
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadBio();
  }, []);

  const loadBio = async () => {
    try {
      const response = await fetch('/api/bio');
      const data = await response.json();
      if (data) {
        setBioData(data);
      }
      setLoading(false);
    } catch (error) {
      console.error('Error loading bio:', error);
      setLoading(false);
    }
  };

  const saveBio = async () => {
    try {
      const response = await fetch('/api/bio', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(bioData),
      });

      if (response.ok) {
        setMessage('✅ Band bio updated successfully!');
        setTimeout(() => setMessage(''), 3000);
      } else {
        throw new Error('Failed to save');
      }
    } catch (error) {
      setMessage('❌ Error saving changes. Please try again.');
    }
  };

  const handleBioChange = (field: keyof Omit<BioData, 'members'>, value: string | number) => {
    setBioData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const addMember = () => {
    if (!newMember.name || !newMember.instrument) {
      setMessage('❌ Please fill in name and instrument');
      return;
    }

    const member: BandMember = {
      ...newMember,
      id: Date.now().toString()
    };

    setBioData(prev => ({
      ...prev,
      members: [...prev.members, member]
    }));
    
    setNewMember({
      name: '',
      instrument: '',
      bio: '',
      image: ''
    });
  };

  const removeMember = (id: string) => {
    setBioData(prev => ({
      ...prev,
      members: prev.members.filter(member => member.id !== id)
    }));
  };

  const updateMember = (id: string, field: keyof BandMember, value: string) => {
    setBioData(prev => ({
      ...prev,
      members: prev.members.map(member =>
        member.id === id ? { ...member, [field]: value } : member
      )
    }));
  };

  if (loading) {
    return <div className="text-center py-8">Loading band bio...</div>;
  }

  return (
    <div className="max-w-4xl mx-auto">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold">Edit Band Bio</h1>
        <Link href="/" className="btn btn-secondary">← Back to Dashboard</Link>
      </div>

      {message && (
        <div className={`p-4 rounded mb-4 ${message.includes('✅') ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
          {message}
        </div>
      )}

      {/* Band Information */}
      <div className="card mb-6">
        <h2 className="text-xl font-semibold mb-4">Band Information</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="form-group">
            <label className="form-label">Band Name</label>
            <input
              type="text"
              className="form-input"
              value={bioData.bandName}
              onChange={(e) => handleBioChange('bandName', e.target.value)}
              placeholder="e.g. Future Nostalgia"
            />
          </div>
          
          <div className="form-group">
            <label className="form-label">Genre</label>
            <input
              type="text"
              className="form-input"
              value={bioData.genre || ''}
              onChange={(e) => handleBioChange('genre', e.target.value)}
              placeholder="e.g. Electronic Pop, Rock, Jazz"
            />
          </div>
          
          <div className="form-group">
            <label className="form-label">Founded Year</label>
            <input
              type="number"
              className="form-input"
              value={bioData.foundedYear || ''}
              onChange={(e) => handleBioChange('foundedYear', parseInt(e.target.value) || 0)}
              placeholder="e.g. 2020"
              min="1900"
              max={new Date().getFullYear()}
            />
          </div>
        </div>
        
        <div className="form-group">
          <label className="form-label">Band Description</label>
          <textarea
            className="form-input"
            rows={4}
            value={bioData.description}
            onChange={(e) => handleBioChange('description', e.target.value)}
            placeholder="Tell the story of your band..."
          />
          <small className="text-gray-500">This appears as the main bio text on your website</small>
        </div>

        <button onClick={saveBio} className="btn btn-primary">
          💾 Save Band Info
        </button>
      </div>

      {/* Add New Member */}
      <div className="card mb-6">
        <h2 className="text-xl font-semibold mb-4">Add Band Member</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="form-group">
            <label className="form-label">Name</label>
            <input
              type="text"
              className="form-input"
              value={newMember.name}
              onChange={(e) => setNewMember({...newMember, name: e.target.value})}
              placeholder="e.g. Alex Johnson"
            />
          </div>
          
          <div className="form-group">
            <label className="form-label">Instrument/Role</label>
            <input
              type="text"
              className="form-input"
              value={newMember.instrument}
              onChange={(e) => setNewMember({...newMember, instrument: e.target.value})}
              placeholder="e.g. Lead Vocals, Guitar, Drums"
            />
          </div>
          
          <div className="form-group md:col-span-2">
            <label className="form-label">Bio (optional)</label>
            <textarea
              className="form-input"
              rows={2}
              value={newMember.bio}
              onChange={(e) => setNewMember({...newMember, bio: e.target.value})}
              placeholder="Short bio about this member..."
            />
          </div>
          
          <div className="form-group md:col-span-2">
            <label className="form-label">Image URL (optional)</label>
            <input
              type="url"
              className="form-input"
              value={newMember.image}
              onChange={(e) => setNewMember({...newMember, image: e.target.value})}
              placeholder="https://example.com/photo.jpg or /uploads/photo.jpg"
            />
          </div>
        </div>
        
        <button onClick={addMember} className="btn btn-primary">
          ➕ Add Member
        </button>
      </div>

      {/* Current Members */}
      <div className="card">
        <h2 className="text-xl font-semibold mb-4">Band Members ({bioData.members.length})</h2>
        
        {bioData.members.length === 0 ? (
          <p className="text-gray-500">No band members added yet. Add your first member above!</p>
        ) : (
          <div className="space-y-4">
            {bioData.members.map((member) => (
              <div key={member.id} className="border rounded p-4">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-4">
                    {member.image && (
                      <img
                        src={member.image}
                        alt={member.name}
                        className="w-16 h-16 rounded-full object-cover"
                      />
                    )}
                    <div>
                      <h3 className="font-semibold text-lg">{member.name}</h3>
                      <p className="text-gray-600">{member.instrument}</p>
                    </div>
                  </div>
                  
                  <button
                    onClick={() => removeMember(member.id)}
                    className="btn btn-secondary text-sm"
                  >
                    🗑️ Remove
                  </button>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="form-group">
                    <label className="form-label text-sm">Name</label>
                    <input
                      type="text"
                      className="form-input text-sm"
                      value={member.name}
                      onChange={(e) => updateMember(member.id, 'name', e.target.value)}
                    />
                  </div>
                  
                  <div className="form-group">
                    <label className="form-label text-sm">Instrument/Role</label>
                    <input
                      type="text"
                      className="form-input text-sm"
                      value={member.instrument}
                      onChange={(e) => updateMember(member.id, 'instrument', e.target.value)}
                    />
                  </div>
                  
                  <div className="form-group md:col-span-2">
                    <label className="form-label text-sm">Bio</label>
                    <textarea
                      className="form-input text-sm"
                      rows={2}
                      value={member.bio || ''}
                      onChange={(e) => updateMember(member.id, 'bio', e.target.value)}
                    />
                  </div>
                  
                  <div className="form-group md:col-span-2">
                    <label className="form-label text-sm">Image URL</label>
                    <input
                      type="url"
                      className="form-input text-sm"
                      value={member.image || ''}
                      onChange={(e) => updateMember(member.id, 'image', e.target.value)}
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
        
        {bioData.members.length > 0 && (
          <div className="mt-4">
            <button onClick={saveBio} className="btn btn-primary">
              💾 Save All Changes
            </button>
          </div>
        )}
      </div>

      <div className="mt-6 text-center">
        <a 
          href="http://localhost:3000" 
          target="_blank" 
          rel="noopener noreferrer"
          className="btn btn-secondary"
        >
          🌐 View Website
        </a>
      </div>
    </div>
  );
}