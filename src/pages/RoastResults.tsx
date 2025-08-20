
import React, { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Heart, Share2, Download, ArrowLeft, Sparkles } from 'lucide-react'
import toast from 'react-hot-toast'
import RoastCard from '../components/RoastCard'
import MemeModal from '../components/MemeModal'
import { generateRoasts } from '../utils/roastGenerator'
import { saveToHistory, toggleFavorite } from '../utils/storage'
import type { Roast } from '../types'

const RoastResults: React.FC = () => {
  const { topic } = useParams<{ topic: string }>()
  const [roasts, setRoasts] = useState<Roast[]>([])
  const [loading, setLoading] = useState(true)
  const [selectedRoast, setSelectedRoast] = useState<Roast | null>(null)
  const [showMemeModal, setShowMemeModal] = useState(false)

  useEffect(() => {
    if (topic) {
      generateRoastsForTopic(decodeURIComponent(topic))
    }
  }, [topic])

  const generateRoastsForTopic = async (topicText: string) => {
    setLoading(true)
    try {
      const generatedRoasts = await generateRoasts(topicText)
      setRoasts(generatedRoasts)
      
      // Save to history
      saveToHistory({
        topic: topicText,
        roasts: generatedRoasts,
        timestamp: Date.now()
      })
      
      toast.success('🔥 Roasts generated successfully!')
    } catch (error) {
      toast.error('Failed to generate roasts. Please try again!')
      console.error('Error generating roasts:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleFavorite = (roastId: string) => {
    setRoasts(prevRoasts => 
      prevRoasts.map(roast => 
        roast.id === roastId 
          ? { ...roast, isFavorite: !roast.isFavorite }
          : roast
      )
    )
    
    const roast = roasts.find(r => r.id === roastId)
    if (roast) {
      toggleFavorite(roast)
      toast.success(roast.isFavorite ? 'Removed from favorites' : 'Added to favorites!')
    }
  }

  const handleShare = async (roast: Roast) => {
    const text = `${roast.text}\n\n#Roastify #AI #Roasted`
    
    if (navigator.share) {
      try {
        await navigator.share({
          title: 'Check out this roast!',
          text: text,
          url: window.location.href
        })
      } catch (error) {
        console.log('Share cancelled')
      }
    } else {
      // Fallback to clipboard
      await navigator.clipboard.writeText(text)
      toast.success('Roast copied to clipboard!')
    }
  }

  const handleCreateMeme = (roast: Roast) => {
    setSelectedRoast(roast)
    setShowMemeModal(true)
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <motion.div
          className="text-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          <motion.div
            className="w-16 h-16 border-4 border-pink-500 border-t-transparent rounded-full mx-auto mb-4"
            animate={{ rotate: 360 }}
            transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
          />
          <p className="text-xl text-gray-300">Generating epic roasts... 🔥</p>
        </motion.div>
      </div>
    )
  }

  return (
    <div className="min-h-screen py-8 px-4">
      <div className="max-w-6xl mx-auto">
        <motion.div
          className="mb-8"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <Link
            to="/"
            className="inline-flex items-center text-gray-400 hover:text-pink-400 transition-colors mb-4"
          >
            <ArrowLeft className="h-5 w-5 mr-2" />
            Back to Home
          </Link>
          
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-black bg-gradient-to-r from-pink-500 to-purple-600 bg-clip-text text-transparent mb-4">
              Roasting: "{decodeURIComponent(topic || '')}"
            </h1>
            <div className="flex items-center justify-center text-gray-300">
              <Sparkles className="h-5 w-5 mr-2 text-pink-500" />
              <span>Choose your level of destruction</span>
              <Sparkles className="h-5 w-5 ml-2 text-purple-500" />
            </div>
          </div>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {roasts.map((roast, index) => (
            <motion.div
              key={roast.id}
              initial={{ opacity: 0, y: 50, rotateY: -15 }}
              animate={{ opacity: 1, y: 0, rotateY: 0 }}
              transition={{ 
                delay: index * 0.2,
                duration: 0.8,
                type: "spring",
                stiffness: 100
              }}
            >
              <RoastCard
                roast={roast}
                onFavorite={() => handleFavorite(roast.id)}
                onShare={() => handleShare(roast)}
                onCreateMeme={() => handleCreateMeme(roast)}
              />
            </motion.div>
          ))}
        </div>

        {/* Regenerate Button */}
        <motion.div
          className="text-center mt-12"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
        >
          <button
            onClick={() => topic && generateRoastsForTopic(decodeURIComponent(topic))}
            className="px-8 py-4 bg-gradient-to-r from-purple-600 to-pink-600 text-white font-bold rounded-xl hover:from-purple-700 hover:to-pink-700 transition-all shadow-lg hover:shadow-purple-500/25 text-lg"
          >
            🎲 Generate New Roasts
          </button>
        </motion.div>
      </div>

      {/* Meme Modal */}
      {showMemeModal && selectedRoast && (
        <MemeModal
          roast={selectedRoast}
          onClose={() => {
            setShowMemeModal(false)
            setSelectedRoast(null)
          }}
        />
      )}
    </div>
  )
}

export default RoastResults
