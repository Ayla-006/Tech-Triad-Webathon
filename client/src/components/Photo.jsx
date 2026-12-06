import { useState } from 'react'

export const slug = (s = '') => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')
export const imgFor = (item) => item.image || `/images/${slug(item.name)}.jpg`

const emojis = { burgers: '🍔', snacks: '🍟', mains: '🍛', drinks: '🥤' }
export const emojiFor = (cat = '') => emojis[cat.toLowerCase()] || '🍽️'

// Shows the photo; if the file does not exist yet, shows a warm placeholder with an emoji.
export default function Photo({ src, emoji = '🍽️', className = '', emojiClass = 'text-6xl' }) {
  const [bad, setBad] = useState(false)
  if (!src || bad) {
    return (
      <div className={`${className} flex items-center justify-center`}
        style={{ background: 'linear-gradient(135deg,#fde7d3,#f9c9a8)' }}>
        <span className={emojiClass}>{emoji}</span>
      </div>
    )
  }
  return <img src={src} alt="" onError={() => setBad(true)} className={`${className} object-cover`} />
}