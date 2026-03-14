import { useEffect, useState } from 'react'

const EMOJIS = ['💚', '🌊', '🐚', '🌿', '💚', '🌊', '💚']

export default function FloatingHearts() {
  const [hearts, setHearts] = useState([])

  useEffect(() => {
    const items = Array.from({ length: 18 }, (_, i) => ({
      id: i,
      emoji: EMOJIS[i % EMOJIS.length],
      left: `${Math.random() * 100}%`,
      size: `${Math.random() * 1.6 + 1}rem`,
      duration: `${Math.random() * 8 + 6}s`,
      delay: `${Math.random() * 6}s`,
    }))
    setHearts(items)
  }, [])

  return (
    <div className="pointer-events-none fixed inset-0 overflow-hidden z-0">
      {hearts.map((h) => (
        <span
          key={h.id}
          className="absolute bottom-0 select-none"
          style={{
            left: h.left,
            fontSize: h.size,
            animation: `floatUp ${h.duration} ${h.delay} linear infinite`,
          }}
        >
          {h.emoji}
        </span>
      ))}
    </div>
  )
}
