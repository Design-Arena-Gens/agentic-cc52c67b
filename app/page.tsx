'use client'

import { useState } from 'react'
import { Users, TrendingUp, FileText, Zap, Linkedin, Sparkles } from 'lucide-react'
import LeadGeneration from '@/components/LeadGeneration'
import ViralPostCreator from '@/components/ViralPostCreator'
import Dashboard from '@/components/Dashboard'

export default function Home() {
  const [activeTab, setActiveTab] = useState<'dashboard' | 'leads' | 'posts'>('dashboard')

  return (
    <main className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="bg-linkedin p-2 rounded-lg">
                <Linkedin className="w-8 h-8 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-gray-900">LinkedIn Lead Gen Agent</h1>
                <p className="text-sm text-gray-500">AI-Powered Lead Generation & Viral Content</p>
              </div>
            </div>
            <div className="flex items-center space-x-2">
              <div className="flex items-center space-x-2 px-4 py-2 bg-green-50 rounded-lg border border-green-200">
                <Zap className="w-5 h-5 text-green-600" />
                <span className="text-sm font-medium text-green-700">AI Active</span>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Navigation */}
      <nav className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex space-x-1">
            <button
              onClick={() => setActiveTab('dashboard')}
              className={`flex items-center space-x-2 px-6 py-4 border-b-2 font-medium text-sm transition-colors ${
                activeTab === 'dashboard'
                  ? 'border-linkedin text-linkedin'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              <TrendingUp className="w-5 h-5" />
              <span>Dashboard</span>
            </button>
            <button
              onClick={() => setActiveTab('leads')}
              className={`flex items-center space-x-2 px-6 py-4 border-b-2 font-medium text-sm transition-colors ${
                activeTab === 'leads'
                  ? 'border-linkedin text-linkedin'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              <Users className="w-5 h-5" />
              <span>Lead Generation</span>
            </button>
            <button
              onClick={() => setActiveTab('posts')}
              className={`flex items-center space-x-2 px-6 py-4 border-b-2 font-medium text-sm transition-colors ${
                activeTab === 'posts'
                  ? 'border-linkedin text-linkedin'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              <Sparkles className="w-5 h-5" />
              <span>Viral Post Creator</span>
            </button>
          </div>
        </div>
      </nav>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {activeTab === 'dashboard' && <Dashboard />}
        {activeTab === 'leads' && <LeadGeneration />}
        {activeTab === 'posts' && <ViralPostCreator />}
      </div>
    </main>
  )
}
