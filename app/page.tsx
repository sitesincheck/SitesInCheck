"use client";

import { useState, useEffect } from 'react';
import { toast } from 'react-hot-toast';

interface Site {
  id: string;
  name: string;
  url: string;
  status: string;
  lastChecked: string;
}

export default function Dashboard() {
  const [sites, setSites] = useState<Site[]>([]);
  const [loading, setLoading] = useState(true);
  const [showAddSite, setShowAddSite] = useState(false);
  const [newSite, setNewSite] = useState({ name: '', url: '' });
  const [checking, setChecking] = useState<string | null>(null);

  // Load sites from localStorage on mount
  useEffect(() => {
    const savedSites = localStorage.getItem('sites');
    if (savedSites) {
      setSites(JSON.parse(savedSites));
    } else {
      // Add default test sites
      const defaultSites = [
        { id: '1', name: 'Google', url: 'https://google.com', status: 'up', lastChecked: new Date().toISOString() },
        { id: '2', name: 'GitHub', url: 'https://github.com', status: 'up', lastChecked: new Date().toISOString() },
      ];
      setSites(defaultSites);
      localStorage.setItem('sites', JSON.stringify(defaultSites));
    }
    setLoading(false);
  }, []);

  const saveSites = (updatedSites: Site[]) => {
    setSites(updatedSites);
    localStorage.setItem('sites', JSON.stringify(updatedSites));
  };

  const addSite = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!newSite.name || !newSite.url) {
      toast.error('Please fill in all fields');
      return;
    }

    // Validate URL
    try {
      new URL(newSite.url);
    } catch {
      toast.error('Please enter a valid URL (include https://)');
      return;
    }

    const site: Site = {
      id: Date.now().toString(),
      name: newSite.name,
      url: newSite.url,
      status: 'pending',
      lastChecked: new Date().toISOString()
    };

    const updatedSites = [...sites, site];
    saveSites(updatedSites);
    
    toast.success('Site added! Checking now...');
    setNewSite({ name: '', url: '' });
    setShowAddSite(false);
    
    // Auto-check the new site
    checkSite(site.id, newSite.url);
  };

  const checkSite = async (siteId: string, url: string) => {
    setChecking(siteId);
    
    try {
      const response = await fetch('/api/check', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ url })
      });
      
      const data = await response.json();
      
      const updatedSites = sites.map(site => 
        site.id === siteId 
          ? { ...site, status: data.status || 'up', lastChecked: new Date().toISOString() }
          : site
      );
      
      saveSites(updatedSites);
      
      if (data.status === 'up') {
        toast.success('Site is up!');
      } else {
        toast.error('Site appears to be down');
      }
    } catch (error) {
      // If API fails, mark as unknown
      const updatedSites = sites.map(site => 
        site.id === siteId 
          ? { ...site, status: 'unknown', lastChecked: new Date().toISOString() }
          : site
      );
      saveSites(updatedSites);
      toast.error('Could not check site');
    } finally {
      setChecking(null);
    }
  };

  const deleteSite = (siteId: string) => {
    const updatedSites = sites.filter(site => site.id !== siteId);
    saveSites(updatedSites);
    toast.success('Site removed');
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'up': return 'bg-green-100 text-green-800';
      case 'down': return 'bg-red-100 text-red-800';
      case 'pending': return 'bg-yellow-100 text-yellow-800';
      case 'unknown': return 'bg-gray-100 text-gray-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'up': return '✅';
      case 'down': return '🔴';
      case 'pending': return '⏳';
      case 'unknown': return '❓';
      default: return '❓';
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-xl">Loading your sites...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">SitesInCheck</h1>
            <p className="text-sm text-gray-500">Keep
