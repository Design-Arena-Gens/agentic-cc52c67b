'use client'

import { useState, useEffect } from 'react'
import { Users, TrendingUp, FileText, Eye, Heart, MessageCircle, Share2 } from 'lucide-react'

export default function Dashboard() {
  const [stats, setStats] = useState({
    totalLeads: 0,
    postsCreated: 0,
    totalEngagement: 0,
    conversionRate: 0,
  })

  useEffect(() => {
    // Load stats from localStorage
    const leads = JSON.parse(localStorage.getItem('leads') || '[]')
    const posts = JSON.parse(localStorage.getItem('posts') || '[]')

    const totalEngagement = posts.reduce((acc: number, post: any) =>
      acc + (post.likes || 0) + (post.comments || 0) + (post.shares || 0), 0
    )

    setStats({
      totalLeads: leads.length,
      postsCreated: posts.length,
      totalEngagement,
      conversionRate: leads.length > 0 ? ((leads.filter((l: any) => l.status === 'converted').length / leads.length) * 100).toFixed(1) as any : 0,
    })
  }, [])

  const statCards = [
    {
      title: 'Total Leads',
      value: stats.totalLeads,
      icon: Users,
      color: 'bg-blue-500',
      textColor: 'text-blue-600',
      bgColor: 'bg-blue-50',
    },
    {
      title: 'Posts Created',
      value: stats.postsCreated,
      icon: FileText,
      color: 'bg-green-500',
      textColor: 'text-green-600',
      bgColor: 'bg-green-50',
    },
    {
      title: 'Total Engagement',
      value: stats.totalEngagement,
      icon: TrendingUp,
      color: 'bg-purple-500',
      textColor: 'text-purple-600',
      bgColor: 'bg-purple-50',
    },
    {
      title: 'Conversion Rate',
      value: `${stats.conversionRate}%`,
      icon: Eye,
      color: 'bg-orange-500',
      textColor: 'text-orange-600',
      bgColor: 'bg-orange-50',
    },
  ]

  return (
    <div className="space-y-8">
      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {statCards.map((stat, index) => (
          <div key={index} className="bg-white rounded-xl shadow-sm p-6 card-hover">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">{stat.title}</p>
                <p className="text-3xl font-bold text-gray-900 mt-2">{stat.value}</p>
              </div>
              <div className={`${stat.bgColor} p-3 rounded-lg`}>
                <stat.icon className={`w-6 h-6 ${stat.textColor}`} />
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Welcome Section */}
      <div className="bg-gradient-to-r from-linkedin to-blue-700 rounded-xl shadow-lg p-8 text-white">
        <h2 className="text-3xl font-bold mb-4">Welcome to Your LinkedIn Command Center</h2>
        <p className="text-lg mb-6 text-blue-100">
          Generate high-quality leads and create viral content that engages your audience
        </p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4">
            <div className="flex items-center space-x-3 mb-2">
              <Users className="w-6 h-6" />
              <h3 className="font-semibold">Smart Lead Gen</h3>
            </div>
            <p className="text-sm text-blue-100">
              AI-powered lead discovery and enrichment from LinkedIn profiles
            </p>
          </div>
          <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4">
            <div className="flex items-center space-x-3 mb-2">
              <FileText className="w-6 h-6" />
              <h3 className="font-semibold">Viral Content</h3>
            </div>
            <p className="text-sm text-blue-100">
              Create engaging posts with AI-generated diagrams and images
            </p>
          </div>
          <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4">
            <div className="flex items-center space-x-3 mb-2">
              <TrendingUp className="w-6 h-6" />
              <h3 className="font-semibold">Analytics</h3>
            </div>
            <p className="text-sm text-blue-100">
              Track engagement and optimize your content strategy
            </p>
          </div>
        </div>
      </div>

      {/* Recent Activity */}
      <div className="bg-white rounded-xl shadow-sm p-6">
        <h3 className="text-xl font-bold text-gray-900 mb-4">Getting Started</h3>
        <div className="space-y-3">
          <div className="flex items-start space-x-3 p-4 bg-gray-50 rounded-lg">
            <div className="bg-linkedin text-white p-2 rounded-lg">
              <Users className="w-5 h-5" />
            </div>
            <div>
              <h4 className="font-semibold text-gray-900">Generate Leads</h4>
              <p className="text-sm text-gray-600">
                Search LinkedIn profiles by industry, role, or company to build your prospect list
              </p>
            </div>
          </div>
          <div className="flex items-start space-x-3 p-4 bg-gray-50 rounded-lg">
            <div className="bg-green-600 text-white p-2 rounded-lg">
              <FileText className="w-5 h-5" />
            </div>
            <div>
              <h4 className="font-semibold text-gray-900">Create Viral Posts</h4>
              <p className="text-sm text-gray-600">
                Use AI to generate engaging content with custom diagrams and visuals
              </p>
            </div>
          </div>
          <div className="flex items-start space-x-3 p-4 bg-gray-50 rounded-lg">
            <div className="bg-purple-600 text-white p-2 rounded-lg">
              <TrendingUp className="w-5 h-5" />
            </div>
            <div>
              <h4 className="font-semibold text-gray-900">Track Performance</h4>
              <p className="text-sm text-gray-600">
                Monitor engagement metrics and refine your strategy
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
