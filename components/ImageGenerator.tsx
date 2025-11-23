'use client'

import { useState } from 'react'
import { X, Wand2, Download, Loader2 } from 'lucide-react'

interface ImageGeneratorProps {
  onClose: () => void
  onImageGenerated: (imageUrl: string) => void
}

export default function ImageGenerator({ onClose, onImageGenerated }: ImageGeneratorProps) {
  const [prompt, setPrompt] = useState('')
  const [style, setStyle] = useState('professional')
  const [generatedImage, setGeneratedImage] = useState<string | null>(null)
  const [isGenerating, setIsGenerating] = useState(false)

  const generateImage = async () => {
    setIsGenerating(true)

    // Simulate AI image generation with a gradient placeholder
    setTimeout(() => {
      // Create a canvas-based gradient image
      const canvas = document.createElement('canvas')
      canvas.width = 1200
      canvas.height = 630
      const ctx = canvas.getContext('2d')

      if (ctx) {
        // Create gradient background
        const gradient = ctx.createLinearGradient(0, 0, canvas.width, canvas.height)

        if (style === 'professional') {
          gradient.addColorStop(0, '#0A66C2')
          gradient.addColorStop(1, '#004182')
        } else if (style === 'creative') {
          gradient.addColorStop(0, '#667eea')
          gradient.addColorStop(1, '#764ba2')
        } else if (style === 'modern') {
          gradient.addColorStop(0, '#f093fb')
          gradient.addColorStop(1, '#f5576c')
        } else {
          gradient.addColorStop(0, '#4facfe')
          gradient.addColorStop(1, '#00f2fe')
        }

        ctx.fillStyle = gradient
        ctx.fillRect(0, 0, canvas.width, canvas.height)

        // Add text overlay
        ctx.fillStyle = 'rgba(255, 255, 255, 0.95)'
        ctx.font = 'bold 60px Arial'
        ctx.textAlign = 'center'
        ctx.textBaseline = 'middle'

        const text = prompt || 'Your LinkedIn Post'
        const words = text.split(' ')
        let line = ''
        let y = canvas.height / 2 - 40
        const lineHeight = 70

        words.forEach((word, index) => {
          const testLine = line + word + ' '
          const metrics = ctx.measureText(testLine)

          if (metrics.width > canvas.width - 100 && index > 0) {
            ctx.fillText(line, canvas.width / 2, y)
            line = word + ' '
            y += lineHeight
          } else {
            line = testLine
          }
        })
        ctx.fillText(line, canvas.width / 2, y)

        // Add decorative elements
        ctx.fillStyle = 'rgba(255, 255, 255, 0.2)'
        ctx.beginPath()
        ctx.arc(100, 100, 50, 0, Math.PI * 2)
        ctx.fill()
        ctx.beginPath()
        ctx.arc(canvas.width - 100, canvas.height - 100, 70, 0, Math.PI * 2)
        ctx.fill()

        const imageUrl = canvas.toDataURL('image/png')
        setGeneratedImage(imageUrl)
        onImageGenerated(imageUrl)
      }

      setIsGenerating(false)
    }, 2000)
  }

  const downloadImage = () => {
    if (!generatedImage) return

    const link = document.createElement('a')
    link.download = `linkedin-image-${Date.now()}.png`
    link.href = generatedImage
    link.click()
  }

  return (
    <div className="bg-white rounded-xl shadow-sm p-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-xl font-bold text-gray-900">Image Generator</h3>
        <button
          onClick={onClose}
          className="text-gray-400 hover:text-gray-600"
        >
          <X className="w-6 h-6" />
        </button>
      </div>

      <div className="space-y-4 mb-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Image Description
          </label>
          <textarea
            placeholder="Describe the image you want to create..."
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            rows={3}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-linkedin focus:border-transparent"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Style
          </label>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
            {['professional', 'creative', 'modern', 'vibrant'].map((s) => (
              <button
                key={s}
                onClick={() => setStyle(s)}
                className={`px-4 py-2 rounded-lg transition-colors capitalize ${
                  style === s
                    ? 'bg-linkedin text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {s}
              </button>
            ))}
          </div>
        </div>
      </div>

      <button
        onClick={generateImage}
        disabled={isGenerating}
        className="flex items-center space-x-2 bg-linkedin text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50 mb-6"
      >
        {isGenerating ? (
          <>
            <Loader2 className="w-5 h-5 animate-spin" />
            <span>Generating...</span>
          </>
        ) : (
          <>
            <Wand2 className="w-5 h-5" />
            <span>Generate Image</span>
          </>
        )}
      </button>

      {generatedImage && (
        <div>
          <div className="border border-gray-200 rounded-lg overflow-hidden mb-4">
            <img src={generatedImage} alt="Generated" className="w-full" />
          </div>
          <button
            onClick={downloadImage}
            className="flex items-center space-x-2 bg-green-600 text-white px-6 py-2 rounded-lg hover:bg-green-700 transition-colors"
          >
            <Download className="w-5 h-5" />
            <span>Download Image</span>
          </button>
        </div>
      )}
    </div>
  )
}
