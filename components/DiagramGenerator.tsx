'use client'

import { useState, useRef, useEffect } from 'react'
import { X, Download, Plus, Trash2 } from 'lucide-react'

interface DiagramNode {
  id: string
  text: string
  x: number
  y: number
  color: string
}

interface DiagramGeneratorProps {
  onClose: () => void
}

export default function DiagramGenerator({ onClose }: DiagramGeneratorProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [diagramType, setDiagramType] = useState<'flowchart' | 'mindmap' | 'pyramid'>('flowchart')
  const [nodes, setNodes] = useState<DiagramNode[]>([])
  const [newNodeText, setNewNodeText] = useState('')

  useEffect(() => {
    drawDiagram()
  }, [nodes, diagramType])

  const drawDiagram = () => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    if (!ctx) return

    // Clear canvas
    ctx.fillStyle = '#ffffff'
    ctx.fillRect(0, 0, canvas.width, canvas.height)

    if (diagramType === 'flowchart') {
      drawFlowchart(ctx)
    } else if (diagramType === 'mindmap') {
      drawMindmap(ctx)
    } else if (diagramType === 'pyramid') {
      drawPyramid(ctx)
    }
  }

  const drawFlowchart = (ctx: CanvasRenderingContext2D) => {
    const steps = ['Start', 'Process', 'Decision', 'Action', 'End']
    const stepHeight = 80
    const startY = 50

    steps.forEach((step, index) => {
      const y = startY + index * stepHeight
      const x = 300

      // Draw box
      ctx.fillStyle = '#0A66C2'
      ctx.fillRect(x - 80, y - 25, 160, 50)

      // Draw text
      ctx.fillStyle = '#ffffff'
      ctx.font = 'bold 14px Arial'
      ctx.textAlign = 'center'
      ctx.textBaseline = 'middle'
      ctx.fillText(step, x, y)

      // Draw arrow
      if (index < steps.length - 1) {
        ctx.strokeStyle = '#0A66C2'
        ctx.lineWidth = 2
        ctx.beginPath()
        ctx.moveTo(x, y + 25)
        ctx.lineTo(x, y + 55)
        ctx.stroke()

        // Arrow head
        ctx.beginPath()
        ctx.moveTo(x - 5, y + 50)
        ctx.lineTo(x, y + 55)
        ctx.lineTo(x + 5, y + 50)
        ctx.stroke()
      }
    })
  }

  const drawMindmap = (ctx: CanvasRenderingContext2D) => {
    const centerX = 300
    const centerY = 250
    const radius = 150

    // Center node
    ctx.fillStyle = '#0A66C2'
    ctx.beginPath()
    ctx.arc(centerX, centerY, 50, 0, Math.PI * 2)
    ctx.fill()

    ctx.fillStyle = '#ffffff'
    ctx.font = 'bold 14px Arial'
    ctx.textAlign = 'center'
    ctx.textBaseline = 'middle'
    ctx.fillText('Main Idea', centerX, centerY)

    // Branch nodes
    const branches = ['Topic 1', 'Topic 2', 'Topic 3', 'Topic 4']
    const colors = ['#F59E0B', '#10B981', '#8B5CF6', '#EF4444']

    branches.forEach((branch, index) => {
      const angle = (Math.PI * 2 * index) / branches.length - Math.PI / 2
      const x = centerX + Math.cos(angle) * radius
      const y = centerY + Math.sin(angle) * radius

      // Draw line
      ctx.strokeStyle = colors[index]
      ctx.lineWidth = 3
      ctx.beginPath()
      ctx.moveTo(centerX, centerY)
      ctx.lineTo(x, y)
      ctx.stroke()

      // Draw node
      ctx.fillStyle = colors[index]
      ctx.beginPath()
      ctx.arc(x, y, 35, 0, Math.PI * 2)
      ctx.fill()

      ctx.fillStyle = '#ffffff'
      ctx.font = 'bold 12px Arial'
      ctx.fillText(branch, x, y)
    })
  }

  const drawPyramid = (ctx: CanvasRenderingContext2D) => {
    const levels = [
      { text: 'Vision', color: '#0A66C2' },
      { text: 'Strategy', color: '#1E88E5' },
      { text: 'Tactics', color: '#42A5F5' },
      { text: 'Execution', color: '#64B5F6' },
    ]

    const startY = 50
    const levelHeight = 80
    const baseWidth = 400

    levels.forEach((level, index) => {
      const y = startY + index * levelHeight
      const width = baseWidth - (index * 80)
      const x = 300

      // Draw trapezoid
      ctx.fillStyle = level.color
      ctx.beginPath()
      ctx.moveTo(x - width / 2, y)
      ctx.lineTo(x + width / 2, y)
      ctx.lineTo(x + (width / 2) - 40, y + levelHeight - 10)
      ctx.lineTo(x - (width / 2) + 40, y + levelHeight - 10)
      ctx.closePath()
      ctx.fill()

      // Draw border
      ctx.strokeStyle = '#ffffff'
      ctx.lineWidth = 2
      ctx.stroke()

      // Draw text
      ctx.fillStyle = '#ffffff'
      ctx.font = 'bold 16px Arial'
      ctx.textAlign = 'center'
      ctx.textBaseline = 'middle'
      ctx.fillText(level.text, x, y + (levelHeight - 10) / 2)
    })
  }

  const downloadDiagram = () => {
    const canvas = canvasRef.current
    if (!canvas) return

    const link = document.createElement('a')
    link.download = `diagram-${Date.now()}.png`
    link.href = canvas.toDataURL()
    link.click()
  }

  return (
    <div className="bg-white rounded-xl shadow-sm p-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-xl font-bold text-gray-900">Diagram Generator</h3>
        <button
          onClick={onClose}
          className="text-gray-400 hover:text-gray-600"
        >
          <X className="w-6 h-6" />
        </button>
      </div>

      <div className="mb-4">
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Diagram Type
        </label>
        <div className="flex space-x-2">
          <button
            onClick={() => setDiagramType('flowchart')}
            className={`px-4 py-2 rounded-lg transition-colors ${
              diagramType === 'flowchart'
                ? 'bg-linkedin text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            Flowchart
          </button>
          <button
            onClick={() => setDiagramType('mindmap')}
            className={`px-4 py-2 rounded-lg transition-colors ${
              diagramType === 'mindmap'
                ? 'bg-linkedin text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            Mind Map
          </button>
          <button
            onClick={() => setDiagramType('pyramid')}
            className={`px-4 py-2 rounded-lg transition-colors ${
              diagramType === 'pyramid'
                ? 'bg-linkedin text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            Pyramid
          </button>
        </div>
      </div>

      <div className="border border-gray-200 rounded-lg overflow-hidden mb-4">
        <canvas
          ref={canvasRef}
          width={600}
          height={500}
          className="w-full"
        />
      </div>

      <button
        onClick={downloadDiagram}
        className="flex items-center space-x-2 bg-linkedin text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors"
      >
        <Download className="w-5 h-5" />
        <span>Download Diagram</span>
      </button>
    </div>
  )
}
