import Head from 'next/head'
import Image from 'next/image'
import { useEffect, useState } from 'react'
import FloatingHearts from '../components/FloatingHearts'

const MESSAGES = [
  "You are my favourite place in the whole world 🌊",
  "Loving you feels like standing at the ocean — endless, breathtaking, and all mine 💚",
  "Every wave reminds me of you — beautiful, powerful, and impossible to resist 🌿",
  "You didn't just walk into my life… you bloomed into it 🌿💚",
  "You organise the most beautiful events — but the best one was the day you became mine 🎀",
  "I am so wildly, ridiculously, embarrassingly in love with you 🌊💚",
]

export default function Love() {
  const [visible, setVisible] = useState(false)
  const [msgIndex, setMsgIndex] = useState(0)

  useEffect(() => {
    const t = setTimeout(() => setVisible(true), 100)
    return () => clearTimeout(t)
  }, [])

  const nextMessage = () => setMsgIndex((i) => (i + 1) % MESSAGES.length)

  return (
    <>
      <Head>
        <title>For Farah 💚</title>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>

      <FloatingHearts />

      <div
        className="relative min-h-screen flex flex-col items-center justify-center px-4 py-12 overflow-hidden"
        style={{
          background: 'linear-gradient(160deg, #0a3530 0%, #0e4840 40%, #1a927d 100%)',
        }}
      >
        {/* Sea shimmer top line */}
        <div
          className="absolute top-0 left-0 w-full h-1 opacity-70"
          style={{
            background: 'linear-gradient(90deg, transparent, #5ec9b5, #7dc971, #5ec9b5, transparent)',
            backgroundSize: '200% auto',
            animation: 'shimmer 3s linear infinite',
          }}
        />

        {/* Main card */}
        <div
          className={`relative z-10 w-full max-w-2xl rounded-3xl p-8 md:p-12 shadow-2xl transition-all duration-1000
            ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
          style={{
            background: 'rgba(255,255,255,0.06)',
            backdropFilter: 'blur(20px)',
            border: '1px solid rgba(94,201,181,0.2)',
          }}
        >
          {/* Title */}
          <h1
            className="text-center text-sea-100 mb-2"
            style={{ fontFamily: '"Dancing Script", cursive', fontSize: 'clamp(2.2rem, 6vw, 3.5rem)' }}
          >
            Hi, Farah 🌿
          </h1>
          <p
            className="text-center text-sea-300 mb-8 text-base"
            style={{ fontFamily: '"Nunito", sans-serif' }}
          >
            I made this just for you. Because you deserve the whole ocean. 🌊
          </p>

          {/* Photo + Heart row */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-8 mb-8">

            {/* Photo */}
            <div
              className="relative rounded-full overflow-hidden shadow-2xl flex-shrink-0"
              style={{
                width: 220,
                height: 220,
                border: '4px solid rgba(94,201,181,0.5)',
                boxShadow: '0 0 40px rgba(94,201,181,0.25)',
              }}
            >
              <Image
                src="/farah.jpg"
                alt="Farah"
                fill
                style={{ objectFit: 'cover' }}
                priority
              />
            </div>

            {/* Big beating heart */}
            <div
              className="flex flex-col items-center gap-3"
              style={{ animation: 'heartbeat 1.4s ease-in-out infinite' }}
            >
              <span style={{ fontSize: 'clamp(5rem, 18vw, 9rem)', lineHeight: 1 }}>💚</span>
              <span
                className="text-sea-200 font-bold text-xl"
                style={{ fontFamily: '"Dancing Script", cursive' }}
              >
                Always yours
              </span>
            </div>
          </div>

          {/* Rotating message card */}
          <div
            className="rounded-2xl p-6 text-center cursor-pointer select-none group transition-transform hover:scale-[1.02] active:scale-95"
            style={{
              background: 'rgba(94,201,181,0.1)',
              border: '1px solid rgba(94,201,181,0.2)',
            }}
            onClick={nextMessage}
            title="Tap for more love 💚"
          >
            <p
              className="text-sea-100 leading-relaxed"
              style={{ fontFamily: '"Dancing Script", cursive', fontSize: 'clamp(1.2rem, 4vw, 1.6rem)' }}
            >
              {MESSAGES[msgIndex]}
            </p>
            <p
              className="text-sea-400 text-xs mt-3 group-hover:text-sea-300 transition-colors"
              style={{ fontFamily: '"Nunito", sans-serif' }}
            >
              tap for more 🌊
            </p>
          </div>

          {/* Reasons grid */}
          <div className="mt-8 grid grid-cols-2 gap-3">
            {[
              { icon: '🌿', text: 'Your smile lights up any room' },
              { icon: '🌊', text: 'You make every moment special' },
              { icon: '💚', text: 'Your heart is pure gold' },
              { icon: '🐚', text: 'You are my calm and my storm' },
              { icon: '🌿', text: 'You make chaos look beautiful' },
              { icon: '🌊', text: 'I fall for you every single day' },
            ].map((r, i) => (
              <div
                key={i}
                className="rounded-xl p-3 text-center"
                style={{
                  background: 'rgba(255,255,255,0.04)',
                  border: '1px solid rgba(94,201,181,0.15)',
                  animation: `fadeIn 0.6s ease-out ${i * 0.1 + 0.3}s both`,
                }}
              >
                <div className="text-2xl mb-1">{r.icon}</div>
                <p
                  className="text-sea-200 text-sm leading-snug"
                  style={{ fontFamily: '"Nunito", sans-serif' }}
                >
                  {r.text}
                </p>
              </div>
            ))}
          </div>

          {/* Closing */}
          <p
            className="text-center mt-10 text-sea-200"
            style={{ fontFamily: '"Dancing Script", cursive', fontSize: '1.8rem' }}
          >
            I love you, Farah 🌊💚🌿
          </p>
          <p
            className="text-center text-sea-400 text-xs mt-1"
            style={{ fontFamily: '"Nunito", sans-serif' }}
          >
            — Made with every heartbeat, just for you
          </p>
        </div>
      </div>

      <style jsx global>{`
        @keyframes shimmer {
          0%   { background-position: -200% center; }
          100% { background-position:  200% center; }
        }
        @keyframes heartbeat {
          0%, 100% { transform: scale(1);    }
          14%       { transform: scale(1.15); }
          28%       { transform: scale(1);    }
          42%       { transform: scale(1.10); }
          70%       { transform: scale(1);    }
        }
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(20px); }
          to   { opacity: 1; transform: translateY(0);    }
        }
        @keyframes floatUp {
          0%   { transform: translateY(0)      rotate(0deg);  opacity: 0.9; }
          100% { transform: translateY(-100vh) rotate(20deg); opacity: 0;   }
        }
      `}</style>
    </>
  )
}
