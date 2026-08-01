import Link from 'next/link'
import { Button } from '@/components/ui/button'

export default function NotFound() {
  return (
    <div className='relative z-20 flex min-h-[60vh] flex-col items-center justify-center gap-6 px-4 text-center'>
      <h1 className='text-4xl font-bold font-jetbrains'>
        <span className='gradient-text'>404</span> — Page not found
      </h1>
      <p className='text-secondary max-w-md'>
        The page you&apos;re looking for doesn&apos;t exist. Let&apos;s get
        you back home.
      </p>
      <Link href='/'>
        <Button className='gradient-border-btn'>Back to Home</Button>
      </Link>
    </div>
  )
}
