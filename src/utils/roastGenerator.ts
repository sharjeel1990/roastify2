
import type { Roast } from '../types'

// Mock AI roast generation (replace with actual OpenAI API in production)
export const generateRoasts = async (topic: string): Promise<Roast[]> => {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 2000))

  const roastTemplates = {
    light: [
      `${topic}? More like ${topic.toLowerCase()}-not! 😄`,
      `I've seen more excitement in a library book about ${topic.toLowerCase()}.`,
      `${topic} is like a participation trophy - everyone gets one but nobody really wants it.`,
      `If ${topic.toLowerCase()} was a spice, it would be flour.`,
      `${topic}? That's cute. My grandmother's knitting circle has more edge.`
    ],
    medium: [
      `${topic} is the reason aliens won't visit us anymore.`,
      `I'd explain why ${topic.toLowerCase()} is overrated, but I don't have all day.`,
      `${topic}? Even my phone's autocorrect tries to change it to something better.`,
      `If ${topic.toLowerCase()} was a movie, it would be straight to streaming... on a platform nobody uses.`,
      `${topic} has the same energy as asking for the manager at a self-checkout.`
    ],
    savage: [
      `${topic} is what happens when mediocrity gets a participation trophy and thinks it's special.`,
      `I've seen more personality in a Windows error message than in ${topic.toLowerCase()}.`,
      `${topic}? That's not a topic, that's a cry for help wrapped in delusion.`,
      `If ${topic.toLowerCase()} was a person, they'd be the one who reminds the teacher about homework.`,
      `${topic} is like that friend who peaked in high school and never got the memo.`
    ]
  }

  const getRandomRoast = (level: keyof typeof roastTemplates): string => {
    const templates = roastTemplates[level]
    return templates[Math.floor(Math.random() * templates.length)]
  }

  return [
    {
      id: `light-${Date.now()}`,
      text: getRandomRoast('light'),
      level: 'light',
      isFavorite: false
    },
    {
      id: `medium-${Date.now()}`,
      text: getRandomRoast('medium'),
      level: 'medium',
      isFavorite: false
    },
    {
      id: `savage-${Date.now()}`,
      text: getRandomRoast('savage'),
      level: 'savage',
      isFavorite: false
    }
  ]
}

// For production, replace with actual OpenAI API call:
/*
export const generateRoasts = async (topic: string): Promise<Roast[]> => {
  const response = await fetch('/api/generate-roasts', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ topic }),
  })
  
  if (!response.ok) {
    throw new Error('Failed to generate roasts')
  }
  
  return response.json()
}
*/
