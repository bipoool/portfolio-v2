'use client'

import { useEffect, useRef } from 'react'

export default function SnakeGamePage() {
  const iframeRef = useRef<HTMLIFrameElement>(null)

  useEffect(() => {
    const iframe = iframeRef.current
    if (iframe) {
      iframe.onload = () => {
        iframe.contentWindow?.focus()
      }
    }
  }, [])

  return (
    <div className='relative h-[calc(100vh-4rem)] w-full'>
      <iframe
        ref={iframeRef}
        src='/snake-game.html'
        title='Snake Game'
        className='absolute inset-0 h-full w-full border-0'
      />
    </div>
  )
}
