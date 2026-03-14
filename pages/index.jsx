import { useState } from 'react'
import { useRouter } from 'next/router'
import Head from 'next/head'
import FloatingHearts from '../components/FloatingHearts'

export default function Login() {
  const router = useRouter()
  const [name, setName] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [shaking, setShaking] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    const cleanName = name.trim().toLowerCase()
    const cleanPass = password.trim().toLowerCase()

    if (cleanName === 'farah' && cleanPass === 'i love you') {
      router.push('/love')
    } else {
      setError(
        cleanName !== 'farah'
          ? 'Hmm… only one person is allowed in here 🌊'
          : 'Wrong password… think with your heart 💚'
      )
      setShaking(true)
      setTimeout(() => setShaking(false), 600)
    }
  }

  return (
    <>
      <Head>
        <title>A Secret Place Just For You 💚</title>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>

      <FloatingHearts />

      {/* Deep sea-green gradient background */}
      <div className="wave-bg relative min-h-screen flex flex-col items-center justify-center px-4"
        style={{
          background: 'linear-gradient(160deg, #0a3530 0%, #114840 40%, #1a927d 100%)',
        }}
      >
        {/* Card */}
        <div
          className={`relative z-10 w-full max-w-md rounded-3xl p-8 md:p-10 shadow-2xl
            ${shaking ? 'animate-[shake_0.5s_ease-in-out]' : ''}`}
          style={{
            background: 'rgba(255,255,255,0.06)',
            backdropFilter: 'blur(18px)',
            border: '1px solid rgba(94,201,181,0.25)',
          }}
        >
          {/* Top decoration */}
          <div className="flex justify-center mb-6 gap-2 text-3xl">
            <span>🌊</span>
            <span>🌿</span>
            <span>💚</span>
            <span>🌿</span>
            <span>🌊</span>
          </div>

          <h1
            className="text-center mb-1 text-sea-200"
            style={{ fontFamily: '"Dancing Script", cursive', fontSize: '2.4rem', lineHeight: 1.2 }}
          >
            A Secret Place
          </h1>
          <p
            className="text-center mb-8 text-sea-300"
            style={{ fontFamily: '"Dancing Script", cursive', fontSize: '1.2rem' }}
          >
            just for you, love 🌊
          </p>

          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Name */}
            <div>
              <label
                className="block mb-1 text-sea-200 text-sm font-semibold tracking-wide"
                style={{ fontFamily: '"Nunito", sans-serif' }}
              >
                Your name 🌿
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => { setName(e.target.value); setError('') }}
                placeholder="Who are you, beautiful?"
                className="love-input w-full rounded-xl px-4 py-3 text-white placeholder-sea-400 text-base transition-all"
                style={{
                  background: 'rgba(255,255,255,0.08)',
                  border: '1px solid rgba(94,201,181,0.3)',
                  fontFamily: '"Nunito", sans-serif',
                }}
                autoComplete="off"
              />
            </div>

            {/* Password */}
            <div>
              <label
                className="block mb-1 text-sea-200 text-sm font-semibold tracking-wide"
                style={{ fontFamily: '"Nunito", sans-serif' }}
              >
                The magic words 💚
              </label>
              <input
                type="text"
                value={password}
                onChange={(e) => { setPassword(e.target.value); setError('') }}
                placeholder="Say it from the heart…"
                className="love-input w-full rounded-xl px-4 py-3 text-white placeholder-sea-400 text-base transition-all"
                style={{
                  background: 'rgba(255,255,255,0.08)',
                  border: '1px solid rgba(94,201,181,0.3)',
                  fontFamily: '"Nunito", sans-serif',
                }}
                autoComplete="off"
              />
            </div>

            {/* Error */}
            {error && (
              <p
                className="text-center text-red-300 text-sm animate-fadeIn"
                style={{ fontFamily: '"Nunito", sans-serif' }}
              >
                {error}
              </p>
            )}

            {/* Submit */}
            <button
              type="submit"
              className="shimmer-btn w-full rounded-xl py-3 text-white font-bold text-lg mt-2 shadow-lg hover:shadow-sea-500/40 active:scale-95 transition-transform"
              style={{ fontFamily: '"Dancing Script", cursive', fontSize: '1.4rem' }}
            >
              Open my heart 💚
            </button>
          </form>

          <p
            className="text-center mt-6 text-sea-400 text-xs"
            style={{ fontFamily: '"Nunito", sans-serif' }}
          >
            Made with every wave of love 🌊
          </p>
        </div>
      </div>

      <style jsx global>{`
        @keyframes shake {
          0%, 100% { transform: translateX(0); }
          20%       { transform: translateX(-10px); }
          40%       { transform: translateX(10px); }
          60%       { transform: translateX(-8px); }
          80%       { transform: translateX(8px); }
        }
      `}</style>
    </>
  )
}
