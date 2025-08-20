
import React, { useState, useRef } from 'react'
import { motion } from 'framer-motion'
import { X, Download, Share2 } from 'lucide-react'
import toast from 'react-hot-toast'
import type { Roast } from '../types'

interface MemeModalProps {
  roast: Roast
  onClose: () => void
}

const memeTemplates = [
  {
    id: 'drake',
    name: 'Drake Pointing',
    url: 'https://images.pexels.com/photos/1040881/pexels-photo-1040881.jpeg?w=500',
    textAreas: [
      { x: 50, y: 25, width: 45, height: 35, align: 'center' },
      { x: 50, y: 65, width: 45, height: 35, align: 'center' }
    ]
  },
  {
    id: 'distracted',
    name: 'Distracted Boyfriend',
    url: 'https://images.pexels.com/photos/1024993/pexels-photo-1024993.jpeg?w=500',
    textAreas: [
      { x: 20, y: 85, width: 25, height: 10, align: 'center' },
      { x: 50, y: 85, width: 25, height: 10, align: 'center' },
      { x: 80, y: 85, width: 25, height: 10, align: 'center' }
    ]
  },
  {
    id: 'woman-yelling',
    name: 'Woman Yelling at Cat',
    url: 'https://images.pexels.com/photos/1181519/pexels-photo-1181519.jpeg?w=500',
    textAreas: [
      { x: 25, y: 10, width: 45, height: 20, align: 'center' },
      { x: 75, y: 80, width: 20, height: 15, align: 'center' }
    ]
  },
  {
    id: 'expanding-brain',
    name: 'Expanding Brain',
    url: 'https://images.pexels.com/photos/3861969/pexels-photo-3861969.jpeg?w=500',
    textAreas: [
      { x: 55, y: 15, width: 40, height: 15, align: 'left' },
      { x: 55, y: 35, width: 40, height: 15, align: 'left' },
      { x: 55, y: 55, width: 40, height: 15, align: 'left' },
      { x: 55, y: 75, width: 40, height: 15, align: 'left' }
    ]
  }
]

const MemeModal: React.FC<MemeModalProps> = ({ roast, onClose }) => {
  const [selectedTemplate, setSelectedTemplate] = useState(memeTemplates[0])
  const [memeText, setMemeText] = useState(roast.text)
  const canvasRef = useRef<HTMLCanvasElement>(null)

  const generateMeme = async () => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    if (!ctx) return

    // Set canvas size
    canvas.width = 800
    canvas.height = 600

    // Load and draw background image
    const img = new Image()
    img.crossOrigin = 'anonymous'
    
    return new Promise<void>((resolve) => {
      img.onload = () => {
        // Draw background
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height)
        
        // Add text overlay
        ctx.fillStyle = 'white'
        ctx.strokeStyle = 'black'
        ctx.lineWidth = 3
        ctx.font = 'bold 36px Arial'
        ctx.textAlign = 'center'
        
        // Split text into lines and draw
        const words = memeText.split(' ')
        const maxWordsPerLine = 6
        const lines = []
        
        for (let i = 0; i < words.length; i += maxWordsPerLine) {
          lines.push(words.slice(i, i + maxWordsPerLine).join(' '))
        }
        
        const startY = canvas.height - (lines.length * 50) - 50
        
        lines.forEach((line, index) => {
          const y = startY + (index * 50)
          ctx.strokeText(line, canvas.width / 2, y)
          ctx.fillText(line, canvas.width / 2, y)
        })
        
        resolve()
      }
      
      img.src = selectedTemplate.url
    })
  }

  const handleDownload = async () => {
    try {
      await generateMeme()
      const canvas = canvasRef.current
      if (!canvas) return

      const link = document.createElement('a')
      link.download = `roastify-meme-${Date.now()}.png`
      link.href = canvas.toDataURL()
      link.click()
      
      toast.success('Meme downloaded! 🎉')
    } catch (error) {
      toast.error('Failed to generate meme')
    }
  }

  const handleShare = async () => {
    try {
      await generateMeme()
      const canvas = canvasRef.current
      if (!canvas) return

      canvas.toBlob(async (blob) => {
        if (!blob) return

        if (navigator.share && navigator.canShare({ files: [new File([blob], 'meme.png', { type: 'image/png' })] })) {
          const file = new File([blob], 'roastify-meme.png', { type: 'image/png' })
          await navigator.share({
            title: 'Check out this roast meme!',
            text: 'Made with Roastify 🔥',
            files: [file]
          })
        } else {
          // Fallback to download
          handleDownload()
        }
      })
    } catch (error) {
      toast.error('Failed to share meme')
    }
  }

  return (
    <motion.div
      className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
    >
      <motion.div
        className="bg-gray-900 rounded-2xl p-6 max-w-4xl w-full max-h-[90vh] overflow-y-auto"
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-white">Create Meme</h2>
          <button
            onClick={onClose}
            className="p-2 text-gray-400 hover:text-white transition-colors"
          >
            <X className="h-6 w-6" />
          </button>
        </div>

        <div className="grid lg:grid-cols-2 gap-6">
          {/* Template Selection */}
          <div>
            <h3 className="text-lg font-semibold text-white mb-4">Choose Template</h3>
            <div className="grid grid-cols-2 gap-3 mb-6">
              {memeTemplates.map((template) => (
                <motion.button
                  key={template.id}
                  onClick={() => setSelectedTemplate(template)}
                  className={`relative rounded-lg overflow-hidden border-2 transition-all ${
                    selectedTemplate.id === template.id
                      ? 'border-pink-500 ring-2 ring-pink-500/30'
                      : 'border-gray-600 hover:border-gray-500'
                  }`}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <img
                    src={template.url}
                    alt={template.name}
                    className="w-full h-24 object-cover"
                  />
                  <div className="absolute bottom-0 left-0 right-0 bg-black/70 text-white text-xs p-2">
                    {template.name}
                  </div>
                </motion.button>
              ))}
            </div>

            {/* Text Editor */}
            <div>
              <h3 className="text-lg font-semibold text-white mb-4">Edit Text</h3>
              <textarea
                value={memeText}
                onChange={(e) => setMemeText(e.target.value)}
                className="w-full h-32 p-3 bg-black/40 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-pink-500 resize-none"
                placeholder="Enter your meme text..."
              />
            </div>
          </div>

          {/* Preview */}
          <div>
            <h3 className="text-lg font-semibold text-white mb-4">Preview</h3>
            <div className="relative bg-black rounded-lg overflow-hidden mb-4">
              <img
                src={selectedTemplate.url}
                alt="Meme preview"
                className="w-full h-64 object-cover"
              />
              <div className="absolute bottom-4 left-4 right-4 text-center">
                <div className="bg-black/70 text-white font-bold text-lg p-2 rounded backdrop-blur-sm">
                  {memeText}
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-3">
              <motion.button
                onClick={handleDownload}
                className="flex-1 flex items-center justify-center px-4 py-3 bg-gradient-to-r from-green-600 to-emerald-600 text-white font-semibold rounded-lg hover:from-green-700 hover:to-emerald-700 transition-all"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <Download className="h-5 w-5 mr-2" />
                Download
              </motion.button>
              
              <motion.button
                onClick={handleShare}
                className="flex-1 flex items-center justify-center px-4 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold rounded-lg hover:from-blue-700 hover:to-purple-700 transition-all"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <Share2 className="h-5 w-5 mr-2" />
                Share
              </motion.button>
            </div>
          </div>
        </div>

        {/* Hidden canvas for meme generation */}
        <canvas ref={canvasRef} className="hidden" />
      </motion.div>
    </motion.div>
  )
}

export default MemeModal
