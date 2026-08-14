import Link from 'next/link'
import { Github, Twitter, Linkedin, Instagram, Heart, Code } from 'lucide-react'
import { navLinks } from '@/lib/nav-links'
import { socialLinks } from '@/lib/social-links'

const socialIcons = {
  github: Github,
  twitter: Twitter,
  linkedin: Linkedin,
  instagram: Instagram,
}

export function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className='relative mt-20 z-20'>
      <div className='background-element inset-0 bg-gradient-to-t from-black/50 to-transparent' />

      <div className='relative z-30 glass-card mx-6 mb-6 p-8'>
        <div className='max-w-6xl mx-auto'>
          <div className='grid grid-cols-1 md:grid-cols-3 gap-8 mb-8'>
            <div className='space-y-4'>
              <div className='text-2xl font-bold gradient-text interactive-element font-jetbrains'>
                {'<VG />'}
              </div>
              <p className='text-secondary text-sm leading-relaxed'>
                Software Engineer who likes building infrastructure &amp;
                databases, contributing to open source, and occasionally
                flying quadcopters.
              </p>
              <div className='flex items-center gap-4'>
                {socialLinks.map(social => {
                  const Icon = socialIcons[social.icon]
                  return (
                    <a
                      key={social.label}
                      href={social.href}
                      target='_blank'
                      rel='noreferrer'
                      aria-label={social.label}
                      className='text-secondary hover:text-accent-cyan transition-colors interactive-element glow-hover'
                    >
                      <Icon className='h-5 w-5' />
                    </a>
                  )
                })}
              </div>
            </div>

            <div className='space-y-4'>
              <h3 className='text-primary font-semibold'>Quick Links</h3>
              <div className='space-y-2'>
                {navLinks.map(link => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className='block text-secondary hover:text-accent-cyan transition-colors text-sm interactive-element'
                  >
                    {link.label}
                  </Link>
                ))}
              </div>
            </div>

            <div className='space-y-4'>
              <h3 className='text-primary font-semibold'>About</h3>
              <p className='text-secondary text-sm leading-relaxed'>
                Bengaluru, India. Currently a Member of Technical Staff at
                Packed, Inc. B.Tech from Delhi Technological University.
              </p>
              <p className='text-sm text-purple-400 italic'>
                &ldquo;Life is a bug, don&apos;t fix it.&rdquo;
              </p>
            </div>
          </div>

          <div className='pt-8 border-t border-white/10'>
            <div className='flex flex-col md:flex-row items-center justify-between gap-4'>
              <div className='flex items-center gap-2 text-secondary text-sm'>
                <span>&copy; {year} Vipul Gupta. Built with</span>
                <Heart className='h-4 w-4 text-accent-orange' />
                <span>using Next.js &amp; Tailwind</span>
                <Code className='h-4 w-4 text-accent-cyan' />
              </div>
              <div className='flex items-center gap-2 text-sm'>
                <div className='w-2 h-2 bg-green-400 rounded-full animate-pulse-soft' />
                <span className='text-status-success font-medium'>
                  Open to opportunities
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
