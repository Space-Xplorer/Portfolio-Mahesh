'use client'

import { useEffect, useRef, useState } from 'react'
import { motion, AnimatePresence } from 'motion/react'

type ScriptEntry =
  | { type: 'output'; content: string }
  | { type: 'command'; content: string }
  | { type: 'pause'; delay: number }
  | { type: 'EXIT' }

const SCRIPT: ScriptEntry[] = [
  { type: 'output', content: 'mahesh-portfolio [v2.0.0] — loading...' },
  { type: 'pause', delay: 400 },
  { type: 'command', content: 'whoami' },
  { type: 'pause', delay: 300 },
  { type: 'output', content: '> engineering student. startup builder. researcher.' },
  { type: 'pause', delay: 500 },
  { type: 'command', content: 'ls ./projects' },
  { type: 'pause', delay: 300 },
  { type: 'output', content: '> daksha/    sdme/    jansamadhan/    orbimesh/' },
  { type: 'pause', delay: 500 },
  { type: 'command', content: './launch_portfolio.sh' },
  { type: 'pause', delay: 200 },
  { type: 'output', content: '> Initializing  ████████████████████  100%' },
  { type: 'pause', delay: 400 },
  { type: 'output', content: '> Done. Welcome.' },
  { type: 'pause', delay: 600 },
  { type: 'EXIT' },
]

type Line =
  | { kind: 'output'; text: string }
  | { kind: 'command'; text: string }

export default function Terminal() {
  const [visible, setVisible] = useState(true)
  const [exiting, setExiting] = useState(false)
  const [lines, setLines] = useState<Line[]>([])
  const [currentCommand, setCurrentCommand] = useState('')
  const [cursorVisible, setCursorVisible] = useState(true)
  const abortRef = useRef(false)

  const triggerExit = () => {
    abortRef.current = true
    setExiting(true)
  }

  useEffect(() => {
    if (sessionStorage.getItem('intro_seen')) {
      setVisible(false)
      return
    }

    const cursorTimer = setInterval(() => {
      setCursorVisible((v) => !v)
    }, 530)

    const runQueue = (entries: ScriptEntry[], index: number) => {
      if (abortRef.current) return
      if (index >= entries.length) return

      const entry = entries[index]
      const next = () => runQueue(entries, index + 1)

      if (entry.type === 'output') {
        setLines((prev) => [...prev, { kind: 'output', text: entry.content }])
        next()
      } else if (entry.type === 'pause') {
        setTimeout(next, entry.delay)
      } else if (entry.type === 'command') {
        setCurrentCommand('')
        let i = 0
        const typing = setInterval(() => {
          if (abortRef.current) {
            clearInterval(typing)
            return
          }
          i++
          setCurrentCommand(entry.content.slice(0, i))
          if (i >= entry.content.length) {
            clearInterval(typing)
            setTimeout(() => {
              if (abortRef.current) return
              setLines((prev) => [...prev, { kind: 'command', text: entry.content }])
              setCurrentCommand('')
              next()
            }, 80)
          }
        }, 45)
      } else if (entry.type === 'EXIT') {
        triggerExit()
      }
    }

    runQueue(SCRIPT, 0)

    return () => {
      clearInterval(cursorTimer)
      abortRef.current = true
    }
  }, [])

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') triggerExit()
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [])

  if (!visible) return null

  return (
    <AnimatePresence>
      {!exiting ? (
        <motion.div
          key="terminal"
          className="fixed inset-0 z-50 flex items-center justify-center px-6"
          style={{ backgroundColor: 'var(--bg-overlay)' }}
        >
          <div className="w-full max-w-2xl">
            <div className="font-mono text-sm leading-7" style={{ color: 'var(--terminal-green)' }}>
              {lines.map((line, i) => (
                <div key={i}>
                  {line.kind === 'command' ? (
                    <span>
                      <span style={{ color: 'var(--terminal-dim)' }}>mahesh@dev:~$ </span>
                      {line.text}
                    </span>
                  ) : (
                    <span>{line.text}</span>
                  )}
                </div>
              ))}

              {currentCommand !== '' && (
                <div>
                  <span style={{ color: 'var(--terminal-dim)' }}>mahesh@dev:~$ </span>
                  {currentCommand}
                  <span style={{ opacity: cursorVisible ? 1 : 0 }}>█</span>
                </div>
              )}

              {currentCommand === '' && lines.length > 0 && !exiting && (
                <span style={{ opacity: cursorVisible ? 1 : 0 }}>█</span>
              )}
            </div>
          </div>

          <button
            className="fixed bottom-6 right-6 font-mono text-xs px-3 py-1.5 border transition-all duration-150"
            style={{
              color: 'var(--text-tertiary)',
              borderColor: 'var(--border)',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.borderColor = 'var(--border-accent)'
              e.currentTarget.style.color = 'var(--text-secondary)'
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.borderColor = 'var(--border)'
              e.currentTarget.style.color = 'var(--text-tertiary)'
            }}
            onClick={triggerExit}
            aria-label="Skip intro"
          >
            [esc] skip
          </button>
        </motion.div>
      ) : (
        <motion.div
          key="terminal-exit"
          className="fixed inset-0 z-50 flex items-center justify-center"
          style={{ backgroundColor: 'var(--bg-overlay)' }}
          initial={{ opacity: 1, y: 0 }}
          animate={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.6, ease: 'easeInOut' }}
          onAnimationComplete={() => {
            sessionStorage.setItem('intro_seen', 'true')
            setVisible(false)
          }}
        />
      )}
    </AnimatePresence>
  )
}
