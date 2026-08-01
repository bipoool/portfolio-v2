'use client'

import Link from 'next/link'
import Image from 'next/image'
import Typewriter from 'typewriter-effect'
import { ArrowRight, Download } from 'lucide-react'
import { Button } from '@/components/ui/button'

export function HeroSection() {
  return (
    <div className='relative z-20 px-4 sm:px-6 pt-16 pb-20'>
      <div className='max-w-7xl mx-auto'>
        <div className='flex flex-col lg:flex-row items-center justify-between gap-12 lg:gap-x-12'>
          <div className='flex-1 text-center lg:text-left max-w-2xl lg:max-w-none'>
            <h1 className='text-3xl sm:text-4xl md:text-5xl font-bold mb-2'>
              Hi There! <span role='img' aria-label='wave'>👋</span>
            </h1>
            <h1 className='text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold mb-6 font-jetbrains'>
              I&apos;M <span className='gradient-text'>VIPUL GUPTA</span>
            </h1>

            <div className='text-lg sm:text-xl md:text-2xl text-gray-200 mb-6 font-semibold h-10'>
              <Typewriter
                options={{
                  strings: [
                    'Software Engineer',
                    'Entrepreneur',
                    'Open Source Contributor',
                    'Traveller',
                  ],
                  autoStart: true,
                  loop: true,
                  deleteSpeed: 50,
                }}
              />
            </div>

            <div className='flex flex-col sm:flex-row items-center gap-4 justify-center lg:justify-start'>
              <Link href='/projects'>
                <Button size='lg' className='gradient-border-btn px-8 py-5 text-lg'>
                  View Projects
                  <ArrowRight className='ml-1 h-5 w-5' />
                </Button>
              </Link>
              <a href='/resume.pdf' download>
                <Button
                  size='lg'
                  variant='outline'
                  className='gradient-border-btn-outline px-8 py-5 text-lg'
                >
                  <Download className='mr-1 h-5 w-5' />
                  Download Resume
                </Button>
              </a>
            </div>
          </div>

          <div className='flex-1 flex justify-center lg:justify-end w-full max-w-sm sm:max-w-md lg:max-w-lg'>
            <div className='gradient-border-card p-6 sm:p-8 w-full animate-float'>
              <Image
                src='/images/home-main.svg'
                alt='Illustration'
                width={480}
                height={480}
                className='w-full h-auto'
                priority
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
