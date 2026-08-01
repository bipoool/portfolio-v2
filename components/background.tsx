'use client'
import Squares from '@/components/ui/Squares'

export function Background() {
  return (
    <div className='fixed top-0 left-0 w-full h-full z-0' aria-hidden='true'>
      <Squares
        direction='right'
        speed={0.3}
        squareSize={40}
        borderColor='rgba(255,255,255,0.06)'
        hoverFillColor='rgba(6,182,212,0.15)'
      />
    </div>
  )
}
