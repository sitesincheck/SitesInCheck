"use client";

import { useState, useEffect } from 'react';

export default function Dashboard() {
  const [sites, setSites] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [showAdd, setShowAdd] = useState(false);
  const [name, setName] = useState('');
  const [url, setUrl] = useState('');

  useEffect(() => {
    const saved = localStorage.getItem('sites');
    if (saved) {
      setSites(JSON.parse(saved));
    }
    setLoading(false);
  }, []);

  const saveSites = (newSites: any[]) => {
    setSites(newSites);
    localStorage.setItem('sites', JSON.stringify(newSites));
  };

  const addSite = () => {
    if (!name || !url) return alert('Fill in all fields');
    
    const newSite = {
      id: Date.now(),
      name: name,
      url: url,
      status: 'pending',
      lastChecked: new Date().toLocaleString()
    };
    
    saveSites([...sites, newSite]);
    setName('');
    setUrl('');
    setShowAdd(false);
  };

  const checkSite = async (id: number) => {
    const site = sites.find(s => s.id === id);
    if (!site) return;
    
    try {
      const response = await fetch('/api/check', {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({url: site.url})
      });
      const data = await response.json();
      
      const updated = sites.map(s => 
        s.id === id ? {...s, status: data.status, lastChecked: new Date().toLocaleString()} : s
      );
      saveSites(updated);
    } catch (e) {
      alert('Error checking site');
    }
  };

  const deleteSite = (id: number) => {
    saveSites(sites.filter(s => s.id !== id));
  };

  if (loading) return <div className="p-8">Loading...</div>;

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-4xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold">SitesInCheck Dashboard</h1>
          <button 
            onClick={() => setShowAdd(true)}
            className="bg-blue-600 text-white px-4 py-2 rounded"
          >
            Add Site
          </button>
        </div>

        {sites.length === 0 ? (
          <div className="bg-white p-8 rounded shadow text-center">
            <p className="text-gray-500 mb-4">No sites yet. Add your first client site!</p>
            <button 
              onClick={() => setShowAdd(true)}
              className="bg-blue-600 text-white px-6 py-2 rounded"
            >
              Add Site
            </button>
          </div>
        ) : (
          <div className="bg-white rounded shadow overflow-hidden">
            <table className="min-w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left">Name</th>
                  <th className="px-6 py-3 text-left">URL</th>
                  <th className="px-6 py-3 text-left">Status</th>
                  <th className="px-6 py-3 text-left">Actions</th>
                </tr>
              </thead>
              <tbody>
                {sites.map(site => (
                  <tr key={site.id} className="border-t">
                    <td className="px-6 py-4">{site.name}</td>
                    <td className="px-6 py-4 text-sm text-gray-600">{site.url}</td>
                    <td className="px-6 py-4">
                      <span className={`px-2 py-1 rounded text-xs font-bold ${
                        site.status === 'up' ? 'bg-green-100 text-green-800' :
                        site.status === 'down' ? 'bg-red-100 text-red-800' :
                        'bg-yellow-100 text-yellow-800'
                      }`}>
                        {site.status.toUpperCase()}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <button 
                        onClick={() => checkSite(site.id)}
                        className="text-blue-600 hover:underline mr-3"
                      >
                        Check
                      </button>
                      <button 
                        onClick={() => deleteSite(site.id)}
                        className="text-red-600 hover:underline"
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {showAdd && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
            <div className="bg-white p-6 rounded-lg w-full max-w-md">
              <h3 className="text-lg font-bold mb-4">Add New Site</h3>
              <input
                type="text"
                placeholder="Site Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full p-2 border rounded mb-3"
              />
              <input
                type="url"
                placeholder="https://example.com"
                value={url}
                onChange={(e) => setUrl(e.target.value)}
                className="w-full p-2 border rounded mb-4"
              />
              <div className="flex gap-2">
                <button 
                  onClick={() => setShowAdd(false)}
                  className="flex-1 p-2 border rounded"
                >
                  Cancel
                </button>
                <button 
                  onClick={addSite}
                  className="flex-1 p-2 bg-blue-600 text-white rounded"
                >
                  Add Site
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
