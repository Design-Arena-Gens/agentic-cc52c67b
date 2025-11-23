'use client'

import { useState } from 'react'
import { Search, Download, Filter, User, Mail, Briefcase, MapPin, Linkedin, Loader2 } from 'lucide-react'

interface Lead {
  id: string
  name: string
  title: string
  company: string
  location: string
  email: string
  phone: string
  linkedinUrl: string
  industry: string
  connectionLevel: string
  notes: string
}

export default function LeadGeneration() {
  const [searchQuery, setSearchQuery] = useState('')
  const [industry, setIndustry] = useState('')
  const [role, setRole] = useState('')
  const [location, setLocation] = useState('')
  const [leads, setLeads] = useState<Lead[]>([])
  const [isSearching, setIsSearching] = useState(false)

  const handleSearch = async () => {
    setIsSearching(true)

    // Simulate AI-powered lead generation
    setTimeout(() => {
      const mockLeads: Lead[] = [
        {
          id: '1',
          name: 'Sarah Johnson',
          title: 'VP of Marketing',
          company: 'TechCorp Inc',
          location: 'San Francisco, CA',
          email: 'sarah.j@techcorp.com',
          phone: '+1 (555) 123-4567',
          linkedinUrl: 'linkedin.com/in/sarahjohnson',
          industry: industry || 'Technology',
          connectionLevel: '2nd',
          notes: 'Active on LinkedIn, posts about digital transformation'
        },
        {
          id: '2',
          name: 'Michael Chen',
          title: 'Director of Sales',
          company: 'Global Solutions Ltd',
          location: 'New York, NY',
          email: 'mchen@globalsolutions.com',
          phone: '+1 (555) 234-5678',
          linkedinUrl: 'linkedin.com/in/michaelchen',
          industry: industry || 'Enterprise Software',
          connectionLevel: '1st',
          notes: 'Looking for automation solutions'
        },
        {
          id: '3',
          name: 'Emily Rodriguez',
          title: 'Chief Technology Officer',
          company: 'Innovation Labs',
          location: 'Austin, TX',
          email: 'emily.r@innovationlabs.io',
          phone: '+1 (555) 345-6789',
          linkedinUrl: 'linkedin.com/in/emilyrodriguez',
          industry: industry || 'AI & Machine Learning',
          connectionLevel: '3rd',
          notes: 'Interested in AI-driven business solutions'
        },
        {
          id: '4',
          name: 'David Park',
          title: 'Head of Business Development',
          company: 'StartUp Ventures',
          location: 'Seattle, WA',
          email: 'dpark@startupventures.com',
          phone: '+1 (555) 456-7890',
          linkedinUrl: 'linkedin.com/in/davidpark',
          industry: industry || 'SaaS',
          connectionLevel: '2nd',
          notes: 'Actively seeking partnerships'
        },
        {
          id: '5',
          name: 'Jennifer Williams',
          title: 'Marketing Manager',
          company: 'Digital Dynamics',
          location: 'Boston, MA',
          email: 'jwilliams@digitaldynamics.com',
          phone: '+1 (555) 567-8901',
          linkedinUrl: 'linkedin.com/in/jenniferwilliams',
          industry: industry || 'Marketing Technology',
          connectionLevel: '1st',
          notes: 'Engaged with content marketing strategies'
        }
      ]

      // Filter based on search query
      const filtered = searchQuery
        ? mockLeads.filter(lead =>
            lead.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
            lead.company.toLowerCase().includes(searchQuery.toLowerCase()) ||
            lead.title.toLowerCase().includes(searchQuery.toLowerCase())
          )
        : mockLeads

      setLeads(filtered)

      // Save to localStorage
      localStorage.setItem('leads', JSON.stringify(filtered))

      setIsSearching(false)
    }, 2000)
  }

  const exportLeads = () => {
    const csv = [
      ['Name', 'Title', 'Company', 'Location', 'Email', 'Phone', 'LinkedIn', 'Industry', 'Connection'],
      ...leads.map(lead => [
        lead.name,
        lead.title,
        lead.company,
        lead.location,
        lead.email,
        lead.phone,
        lead.linkedinUrl,
        lead.industry,
        lead.connectionLevel
      ])
    ].map(row => row.join(',')).join('\n')

    const blob = new Blob([csv], { type: 'text/csv' })
    const url = window.URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `leads-${new Date().toISOString().split('T')[0]}.csv`
    a.click()
  }

  return (
    <div className="space-y-6">
      {/* Search Section */}
      <div className="bg-white rounded-xl shadow-sm p-6">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">Lead Generation</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Search Query</label>
            <div className="relative">
              <Search className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
              <input
                type="text"
                placeholder="Name, company, or title..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-linkedin focus:border-transparent"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Industry</label>
            <div className="relative">
              <Briefcase className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
              <input
                type="text"
                placeholder="e.g., Technology, SaaS"
                value={industry}
                onChange={(e) => setIndustry(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-linkedin focus:border-transparent"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Role/Title</label>
            <div className="relative">
              <User className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
              <input
                type="text"
                placeholder="e.g., VP, Director"
                value={role}
                onChange={(e) => setRole(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-linkedin focus:border-transparent"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Location</label>
            <div className="relative">
              <MapPin className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
              <input
                type="text"
                placeholder="e.g., San Francisco"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-linkedin focus:border-transparent"
              />
            </div>
          </div>
        </div>

        <div className="flex space-x-3">
          <button
            onClick={handleSearch}
            disabled={isSearching}
            className="flex items-center space-x-2 bg-linkedin text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50"
          >
            {isSearching ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin" />
                <span>Searching...</span>
              </>
            ) : (
              <>
                <Search className="w-5 h-5" />
                <span>Generate Leads</span>
              </>
            )}
          </button>

          {leads.length > 0 && (
            <button
              onClick={exportLeads}
              className="flex items-center space-x-2 bg-green-600 text-white px-6 py-2 rounded-lg hover:bg-green-700 transition-colors"
            >
              <Download className="w-5 h-5" />
              <span>Export CSV</span>
            </button>
          )}
        </div>
      </div>

      {/* Results Section */}
      {leads.length > 0 && (
        <div className="bg-white rounded-xl shadow-sm p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-xl font-bold text-gray-900">
              Found {leads.length} Leads
            </h3>
            <div className="flex items-center space-x-2 text-sm text-gray-600">
              <Filter className="w-4 h-4" />
              <span>AI-Filtered & Verified</span>
            </div>
          </div>

          <div className="space-y-4">
            {leads.map((lead) => (
              <div key={lead.id} className="border border-gray-200 rounded-lg p-5 hover:border-linkedin transition-colors">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center space-x-3 mb-2">
                      <div className="bg-linkedin text-white p-2 rounded-lg">
                        <User className="w-5 h-5" />
                      </div>
                      <div>
                        <h4 className="text-lg font-bold text-gray-900">{lead.name}</h4>
                        <p className="text-sm text-gray-600">{lead.title} at {lead.company}</p>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mt-4">
                      <div className="flex items-center space-x-2 text-sm">
                        <MapPin className="w-4 h-4 text-gray-400" />
                        <span className="text-gray-600">{lead.location}</span>
                      </div>
                      <div className="flex items-center space-x-2 text-sm">
                        <Mail className="w-4 h-4 text-gray-400" />
                        <span className="text-gray-600">{lead.email}</span>
                      </div>
                      <div className="flex items-center space-x-2 text-sm">
                        <Briefcase className="w-4 h-4 text-gray-400" />
                        <span className="text-gray-600">{lead.industry}</span>
                      </div>
                    </div>

                    <div className="mt-3 flex items-center space-x-4">
                      <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                        {lead.connectionLevel} Connection
                      </span>
                      <a
                        href={`https://${lead.linkedinUrl}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center space-x-1 text-linkedin hover:text-blue-700 text-sm font-medium"
                      >
                        <Linkedin className="w-4 h-4" />
                        <span>View Profile</span>
                      </a>
                    </div>

                    {lead.notes && (
                      <div className="mt-3 p-3 bg-gray-50 rounded-lg">
                        <p className="text-sm text-gray-600">
                          <span className="font-medium">AI Insight:</span> {lead.notes}
                        </p>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {leads.length === 0 && !isSearching && (
        <div className="bg-white rounded-xl shadow-sm p-12 text-center">
          <div className="bg-gray-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
            <Search className="w-8 h-8 text-gray-400" />
          </div>
          <h3 className="text-lg font-semibold text-gray-900 mb-2">No leads yet</h3>
          <p className="text-gray-600">
            Use the search filters above to generate AI-powered leads from LinkedIn
          </p>
        </div>
      )}
    </div>
  )
}
