
import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Zap, Sparkles } from 'lucide-react'

const LandingPage: React.FC = () => {
  const [topic, setTopic] = useState('')
  const navigate = useNavigate()

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (topic.trim()) {
      navigate(`/roast/${encodeURIComponent(topic.trim())}`)
    }
  }

  const exampleTopics = [
    "Pineapple on pizza",
    "People who don't use turn signals",
    "TikTok dances",
    "Monday mornings",
    "Cryptocurrency bros"
  ]

  return (
    <div className="min-h-screen flex items-center justify-center px-4 relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          className="absolute top-20 left-10 w-32 h-32 bg-pink-500/10 rounded-full blur-xl"
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.6, 0.3],
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
        <motion.div
          className="absolute bottom-20 right-10 w-48 h-48 bg-purple-500/10 rounded-full blur-xl"
          animate={{
            scale: [1.2, 1, 1.2],
            opacity: [0.4, 0.7, 0.4],
          }}
          transition={{
            duration: 5,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
      </div>

      <div className="max-w-4xl mx-auto text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="flex items-center justify-center mb-6">
            <Zap className="h-16 w-16 text-pink-500 mr-4" />
            <h1 className="text-6xl md:text-8xl font-black bg-gradient-to-r from-pink-500 via-purple-500 to-cyan-400 bg-clip-text text-transparent">
              Roastify
            </h1>
            <Sparkles className="h-16 w-16 text-purple-500 ml-4" />
          </div>
          
          <motion.p 
            className="text-xl md:text-2xl text-gray-300 mb-12 max-w-2xl mx-auto"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.8 }}
          >
            Get absolutely <span className="text-pink-400 font-bold">roasted</span> by AI! 
            Enter any topic and watch the magic happen ✨
          </motion.p>

          <motion.form
            onSubmit={handleSubmit}
            className="mb-12"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.5, duration: 0.8 }}
          >
            <div className="relative max-w-2xl mx-auto">
              <input
                type="text"
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                placeholder="Enter your topic to get roasted..."
                className="w-full px-8 py-6 text-xl bg-black/40 border-2 border-pink-500/30 rounded-2xl text-white placeholder-gray-400 focus:outline-none focus:border-pink-500 focus:ring-2 focus:ring-pink-500/20 backdrop-blur-sm"
              />
              <motion.button
                type="submit"
                disabled={!topic.trim()}
                className="absolute right-3 top-3 px-8 py-3 bg-gradient-to-r from-pink-500 to-purple-600 text-white font-bold rounded-xl hover:from-pink-600 hover:to-purple-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all shadow-lg hover:shadow-pink-500/25"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Roast Me! 🔥
              </motion.button>
            </div>
          </motion.form>

          <motion.div
            className="text-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7, duration: 0.8 }}
          >
            <p className="text-gray-400 mb-4">Try these examples:</p>
            <div className="flex flex-wrap justify-center gap-3">
              {exampleTopics.map((example, index) => (
                <motion.button
                  key={example}
                  onClick={() => setTopic(example)}
                  className="px-4 py-2 bg-gray-800/50 border border-gray-600 rounded-full text-gray-300 hover:text-pink-400 hover:border-pink-500/50 transition-all text-sm"
                  whileHover={{ scale: 1.05 }}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.8 + index * 0.1 }}
                >
                  {example}
                </motion.button>
              ))}
            </div>
          </motion.div>
        </motion.div>
      </div>
    </div>
  )
}

export default LandingPage
