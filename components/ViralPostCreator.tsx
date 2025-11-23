'use client'

import { useState, useRef, useEffect } from 'react'
import { Sparkles, Image as ImageIcon, BarChart3, Download, Copy, Loader2, Eye } from 'lucide-react'
import DiagramGenerator from './DiagramGenerator'
import ImageGenerator from './ImageGenerator'

interface Post {
  id: string
  content: string
  hasImage: boolean
  hasDiagram: boolean
  createdAt: string
  likes: number
  comments: number
  shares: number
}

export default function ViralPostCreator() {
  const [topic, setTopic] = useState('')
  const [tone, setTone] = useState('professional')
  const [includeHashtags, setIncludeHashtags] = useState(true)
  const [includeEmojis, setIncludeEmojis] = useState(true)
  const [postContent, setPostContent] = useState('')
  const [isGenerating, setIsGenerating] = useState(false)
  const [showDiagramTool, setShowDiagramTool] = useState(false)
  const [showImageTool, setShowImageTool] = useState(false)
  const [generatedImage, setGeneratedImage] = useState<string | null>(null)
  const [posts, setPosts] = useState<Post[]>([])

  useEffect(() => {
    // Load posts from localStorage
    const savedPosts = localStorage.getItem('posts')
    if (savedPosts) {
      setPosts(JSON.parse(savedPosts))
    }
  }, [])

  const generatePost = async () => {
    setIsGenerating(true)

    // Simulate AI-powered content generation
    setTimeout(() => {
      const templates = {
        professional: [
          `🎯 ${topic ? topic.toUpperCase() : 'INNOVATION'}: A Game-Changer\n\nIn today's rapidly evolving business landscape, ${topic || 'innovation'} isn't just an advantage—it's a necessity.\n\nHere are 3 key insights:\n\n1️⃣ Strategic Implementation\nSuccess requires more than just adoption. It demands a comprehensive strategy aligned with your business goals.\n\n2️⃣ Team Empowerment\nYour people are your greatest asset. Invest in training and development to unlock their full potential.\n\n3️⃣ Measurable Results\nData-driven decisions lead to sustainable growth. Track, analyze, and optimize continuously.\n\n💡 What's your experience with ${topic || 'innovation'}? Share in the comments!\n\n${includeHashtags ? `#${topic?.replace(/\s+/g, '') || 'Innovation'} #BusinessStrategy #Leadership #Growth` : ''}`,
        ],
        casual: [
          `Hey everyone! 👋\n\nLet's talk about ${topic || 'something amazing'} ${includeEmojis ? '🚀' : ''}\n\nI've been diving deep into this lately, and here's what I've learned:\n\n✨ It's not as complicated as you think\n✨ Small steps lead to big results\n✨ Community support makes all the difference\n\nThe best part? You can start TODAY.\n\nWho's with me? Drop a 🙌 in the comments if you're ready to take action!\n\n${includeHashtags ? `#${topic?.replace(/\s+/g, '') || 'Inspiration'} #Community #GrowthMindset` : ''}`,
        ],
        inspirational: [
          `${includeEmojis ? '✨' : ''} Transform Your Approach to ${topic || 'Success'}\n\nEvery great achievement starts with a decision to try.\n\nThink about it:\n\n→ The obstacles you face today are preparing you for tomorrow\n→ Every setback is a setup for a comeback\n→ Your unique perspective is your superpower\n\nI've learned that ${topic || 'success'} isn't about perfection—it's about progress.\n\nRemember:\n🎯 Start where you are\n🎯 Use what you have\n🎯 Do what you can\n\nYour journey is uniquely yours. Embrace it.\n\nWhat's one thing you're working on right now? Let's inspire each other! ${includeEmojis ? '💪' : ''}\n\n${includeHashtags ? `#${topic?.replace(/\s+/g, '') || 'Motivation'} #Inspiration #PersonalGrowth #Success` : ''}`,
        ],
      }

      const selectedTemplate = templates[tone as keyof typeof templates][0]
      setPostContent(selectedTemplate)
      setIsGenerating(false)
    }, 1500)
  }

  const savePost = () => {
    const newPost: Post = {
      id: Date.now().toString(),
      content: postContent,
      hasImage: !!generatedImage,
      hasDiagram: false,
      createdAt: new Date().toISOString(),
      likes: Math.floor(Math.random() * 500),
      comments: Math.floor(Math.random() * 100),
      shares: Math.floor(Math.random() * 50),
    }

    const updatedPosts = [newPost, ...posts]
    setPosts(updatedPosts)
    localStorage.setItem('posts', JSON.stringify(updatedPosts))

    // Reset form
    setPostContent('')
    setTopic('')
    setGeneratedImage(null)
  }

  const copyToClipboard = () => {
    navigator.clipboard.writeText(postContent)
    alert('Post copied to clipboard!')
  }

  return (
    <div className="space-y-6">
      {/* Generator Section */}
      <div className="bg-white rounded-xl shadow-sm p-6">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">Create Viral LinkedIn Post</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Topic or Theme
            </label>
            <input
              type="text"
              placeholder="e.g., Digital Transformation, Leadership, AI"
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-linkedin focus:border-transparent"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Tone
            </label>
            <select
              value={tone}
              onChange={(e) => setTone(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-linkedin focus:border-transparent"
            >
              <option value="professional">Professional</option>
              <option value="casual">Casual & Friendly</option>
              <option value="inspirational">Inspirational</option>
            </select>
          </div>
        </div>

        <div className="flex items-center space-x-6 mb-6">
          <label className="flex items-center space-x-2">
            <input
              type="checkbox"
              checked={includeHashtags}
              onChange={(e) => setIncludeHashtags(e.target.checked)}
              className="w-4 h-4 text-linkedin border-gray-300 rounded focus:ring-linkedin"
            />
            <span className="text-sm text-gray-700">Include Hashtags</span>
          </label>

          <label className="flex items-center space-x-2">
            <input
              type="checkbox"
              checked={includeEmojis}
              onChange={(e) => setIncludeEmojis(e.target.checked)}
              className="w-4 h-4 text-linkedin border-gray-300 rounded focus:ring-linkedin"
            />
            <span className="text-sm text-gray-700">Include Emojis</span>
          </label>
        </div>

        <div className="flex flex-wrap gap-3">
          <button
            onClick={generatePost}
            disabled={isGenerating}
            className="flex items-center space-x-2 bg-linkedin text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50"
          >
            {isGenerating ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin" />
                <span>Generating...</span>
              </>
            ) : (
              <>
                <Sparkles className="w-5 h-5" />
                <span>Generate Post</span>
              </>
            )}
          </button>

          <button
            onClick={() => setShowDiagramTool(!showDiagramTool)}
            className="flex items-center space-x-2 bg-purple-600 text-white px-6 py-2 rounded-lg hover:bg-purple-700 transition-colors"
          >
            <BarChart3 className="w-5 h-5" />
            <span>Add Diagram</span>
          </button>

          <button
            onClick={() => setShowImageTool(!showImageTool)}
            className="flex items-center space-x-2 bg-green-600 text-white px-6 py-2 rounded-lg hover:bg-green-700 transition-colors"
          >
            <ImageIcon className="w-5 h-5" />
            <span>Add Image</span>
          </button>
        </div>
      </div>

      {/* Diagram Tool */}
      {showDiagramTool && (
        <DiagramGenerator onClose={() => setShowDiagramTool(false)} />
      )}

      {/* Image Tool */}
      {showImageTool && (
        <ImageGenerator
          onClose={() => setShowImageTool(false)}
          onImageGenerated={(img) => setGeneratedImage(img)}
        />
      )}

      {/* Preview Section */}
      {postContent && (
        <div className="bg-white rounded-xl shadow-sm p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-xl font-bold text-gray-900">Preview</h3>
            <div className="flex space-x-2">
              <button
                onClick={copyToClipboard}
                className="flex items-center space-x-2 bg-gray-100 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-200 transition-colors"
              >
                <Copy className="w-4 h-4" />
                <span>Copy</span>
              </button>
              <button
                onClick={savePost}
                className="flex items-center space-x-2 bg-linkedin text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors"
              >
                <Download className="w-4 h-4" />
                <span>Save Post</span>
              </button>
            </div>
          </div>

          <div className="border border-gray-200 rounded-lg p-6 bg-gray-50">
            <div className="flex items-start space-x-3 mb-4">
              <div className="bg-linkedin text-white p-2 rounded-full">
                <Eye className="w-5 h-5" />
              </div>
              <div>
                <p className="font-semibold text-gray-900">Your Company</p>
                <p className="text-xs text-gray-500">Just now</p>
              </div>
            </div>

            <div className="whitespace-pre-wrap text-gray-800 mb-4">
              {postContent}
            </div>

            {generatedImage && (
              <div className="mb-4">
                <img
                  src={generatedImage}
                  alt="Generated content"
                  className="w-full rounded-lg"
                />
              </div>
            )}

            <div className="flex items-center space-x-6 pt-4 border-t border-gray-200 text-sm text-gray-600">
              <span>👍 Like</span>
              <span>💬 Comment</span>
              <span>↗️ Share</span>
              <span>📤 Send</span>
            </div>
          </div>
        </div>
      )}

      {/* Saved Posts */}
      {posts.length > 0 && (
        <div className="bg-white rounded-xl shadow-sm p-6">
          <h3 className="text-xl font-bold text-gray-900 mb-4">Your Posts ({posts.length})</h3>
          <div className="space-y-4">
            {posts.slice(0, 5).map((post) => (
              <div key={post.id} className="border border-gray-200 rounded-lg p-4 hover:border-linkedin transition-colors">
                <div className="flex items-start justify-between mb-2">
                  <p className="text-sm text-gray-600">
                    {new Date(post.createdAt).toLocaleDateString('en-US', {
                      month: 'short',
                      day: 'numeric',
                      year: 'numeric'
                    })}
                  </p>
                  <div className="flex items-center space-x-4 text-xs text-gray-500">
                    <span>❤️ {post.likes}</span>
                    <span>💬 {post.comments}</span>
                    <span>↗️ {post.shares}</span>
                  </div>
                </div>
                <p className="text-gray-800 line-clamp-3">{post.content}</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
