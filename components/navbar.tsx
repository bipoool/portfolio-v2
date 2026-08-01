'use client'

import { useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Menu, X, Home, FolderKanban, BookOpen, FileText, Download } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { navLinks } from '@/lib/nav-links'
import { cn } from '@/lib/utils'

const icons = {
  home: Home,
  folder: FolderKanban,
  book: BookOpen,
  file: FileText,
}

export function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const pathname = usePathname()

  return (
    <nav className='border-b border-white/10 bg-black/20 backdrop-blur-md sticky top-0 z-40'>
      <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
        <div className='flex justify-between items-center h-16'>
          <Link href='/' className='flex items-center space-x-2'>
            <span className='text-2xl font-bold gradient-text font-jetbrains'>
              {'<VG />'}
            </span>
          </Link>

          <div className='hidden md:flex items-center space-x-8'>
            {navLinks.map(link => {
              const Icon = icons[link.icon]
              const isActive = pathname === link.href
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={cn(
                    'flex items-center gap-1.5 transition-colors',
                    isActive
                      ? 'text-accent-cyan'
                      : 'text-gray-300 hover:text-accent-cyan'
                  )}
                >
                  <Icon className='h-4 w-4' />
                  {link.label}
                </Link>
              )
            })}
            <a href='/resume.pdf' download>
              <Button className='gradient-border-btn' size='sm'>
                <Download className='h-4 w-4' />
                Resume
              </Button>
            </a>
          </div>

          <div className='md:hidden'>
            <Button
              variant='ghost'
              size='sm'
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className='text-gray-300 hover:text-white'
            >
              {isMenuOpen ? <X className='h-6 w-6' /> : <Menu className='h-6 w-6' />}
            </Button>
          </div>
        </div>

        {isMenuOpen && (
          <div className='md:hidden border-t border-white/10'>
            <div className='px-2 pt-2 pb-3 space-y-1'>
              {navLinks.map(link => {
                const Icon = icons[link.icon]
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setIsMenuOpen(false)}
                    className='flex items-center gap-2 px-3 py-2 text-gray-300 hover:text-accent-cyan transition-colors'
                  >
                    <Icon className='h-4 w-4' />
                    {link.label}
                  </Link>
                )
              })}
              <a
                href='/resume.pdf'
                download
                className='flex items-center gap-2 px-3 py-2 text-accent-cyan font-medium'
              >
                <Download className='h-4 w-4' />
                Download Resume
              </a>
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}
