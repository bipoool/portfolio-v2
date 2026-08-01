import type { Metadata } from 'next'
import { Download } from 'lucide-react'
import { Button } from '@/components/ui/button'

export const metadata: Metadata = {
  title: 'Resume | Vipul Gupta',
}

export default function ResumePage() {
  return (
    <div className='relative z-20 px-4 sm:px-6 py-16'>
      <div className='max-w-4xl mx-auto flex flex-col items-center gap-8'>
        <a href='/resume.pdf' download>
          <Button size='lg' className='gradient-border-btn px-8'>
            <Download className='h-5 w-5' />
            Download CV
          </Button>
        </a>

        <div className='glass-card w-full p-2 sm:p-4'>
          <object
            data='/resume.pdf'
            type='application/pdf'
            className='h-[75vh] w-full rounded-lg'
          >
            <p className='p-6 text-center text-secondary'>
              Your browser can&apos;t preview PDFs inline.{' '}
              <a href='/resume.pdf' className='text-accent-cyan underline' target='_blank' rel='noreferrer'>
                Open the resume in a new tab
              </a>{' '}
              instead.
            </p>
          </object>
        </div>

        <a href='/resume.pdf' download>
          <Button size='lg' className='gradient-border-btn px-8'>
            <Download className='h-5 w-5' />
            Download CV
          </Button>
        </a>
      </div>
    </div>
  )
}
