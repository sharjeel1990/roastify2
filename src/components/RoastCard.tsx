
import React from 'react'
import { motion } from 'framer-motion'
import { Heart, Share2, Image, Flame } from 'lucide-react'
import type { Roast } from '../types'

interface RoastCardProps {
  roast: Roast
  onFavorite: () => void
  onShare: () => void
  onCreateMeme: () => void
  compact?: boolean
}

const RoastCard: React.FC<RoastCardProps> = ({ 
  roast, 
  onFavorite, 
  onShare, 
  onCreateMeme,
  compact = false 
}) => {
  const getLevelConfig = (level: string) => {
    switch (level) {
      case 'light':
        return {
          color: 'from-green-500 to-emerald-500',
          bg: 'bg-green-500/10 border-green-500/30',
          icon: '😄',
          label: 'Light Roast'
        }
      case 'medium':
        return {
          color: 'from-orange-500 to-yellow-500',
          bg: 'bg-orange-500/10 border-orange-500/30',
          icon: '😏',
          label: 'Medium Roast'
        }
      case 'savage':
        return {
          color: 'from-red-500 to-pink-500',
          bg: 'bg-red-500/10 border-red-500/30',
          icon: '🔥',
          label: 'Savage Roast'
        }
      default:
        return {
          color: 'from-gray-500 to-gray-600',
          bg: 'bg-gray-500/10 border-gray-500/30',
          icon: '💭',
          label: 'Roast'
        }
    }
  }

  const config = getLevelConfig(roast.level)

  return (
    <motion.div
      className={`${config.bg} backdrop-blur-sm border rounded-2xl p-6 ${compact ? 'h-auto' : 'h-80'} flex flex-col justify-between`}
      whileHover={{ 
        scale: 1.02,
        rotateY: 2,
        rotateX: 1
      }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
    >
      <div>
        <div className="flex items-center justify-between mb-4">
          <div className={`px-3 py-1 rounded-full bg-gradient-to-r ${config.color} text-white text-sm font-medium flex items-center`}>
            <span className="mr-2">{config.icon}</span>
            {config.label}
          </div>
          <motion.button
            onClick={onFavorite}
            className={`p-2 rounded-full transition-all ${
              roast.isFavorite 
                ? 'text-pink-500 bg-pink-500/20' 
                : 'text-gray-400 hover:text-pink-500 hover:bg-pink-500/10'
            }`}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
          >
            <Heart className={`h-5 w-5 ${roast.isFavorite ? 'fill-current' : ''}`} />
          </motion.button>
        </div>
        
        <p className={`text-white leading-relaxed ${compact ? 'text-sm' : 'text-base'} flex-1`}>
          {roast.text}
        </p>
      </div>

      <div className="flex items-center justify-between mt-4 pt-4 border-t border-gray-700">
        <motion.button
          onClick={onShare}
          className="flex items-center text-gray-400 hover:text-blue-400 transition-colors"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <Share2 className="h-4 w-4 mr-1" />
          Share
        </motion.button>
        
        <motion.button
          onClick={onCreateMeme}
          className="flex items-center text-gray-400 hover:text-purple-400 transition-colors"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <Image className="h-4 w-4 mr-1" />
          Meme
        </motion.button>
      </div>
    </motion.div>
  )
}

export default RoastCard
