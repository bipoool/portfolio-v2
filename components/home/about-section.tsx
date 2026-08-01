import Image from 'next/image'
import { Github, Twitter, Linkedin, Instagram } from 'lucide-react'
import { socialLinks } from '@/lib/social-links'

const socialIcons = {
  github: Github,
  twitter: Twitter,
  linkedin: Linkedin,
  instagram: Instagram,
}

export function AboutSection() {
  return (
    <section className='relative z-20 px-4 sm:px-6 py-16'>
      <div className='max-w-7xl mx-auto'>
        <div className='grid grid-cols-1 lg:grid-cols-3 gap-8 items-start'>
          <div className='lg:col-span-2 space-y-6'>
            <h2 className='text-3xl md:text-4xl font-bold font-jetbrains'>
              Let me <span className='gradient-text'>introduce</span> myself
            </h2>

            <div className='glass-card space-y-4 text-secondary leading-relaxed'>
              <p>
                I&apos;m a person who is passionate about learning &amp;
                developing new technologies. I&apos;m fluent in classics like{' '}
                <b className='text-accent-purple'>Go, Java &amp; JavaScript</b>
                , and I explore modern{' '}
                <b className='text-accent-purple'>
                  DevOps practices, infrastructure management
                </b>{' '}
                and <b className='text-accent-purple'>database internals</b>{' '}
                in my free time.
              </p>
              <p>
                Hi Everyone, I am{' '}
                <span className='text-accent-cyan'>Vipul Gupta</span> from{' '}
                <span className='text-accent-cyan'>Delhi, India</span>. I am
                currently employed as a Senior Software Engineer at
                AdPushup. I completed my B.Tech from Delhi Technological
                University.
              </p>
              <p>Apart from coding, some other activities that I love to do:</p>
              <ul className='list-disc list-inside space-y-1 text-gray-300'>
                <li>Gymming</li>
                <li>Reading Tech Blogs</li>
                <li>Travelling</li>
              </ul>
              <p className='text-purple-400 italic'>
                &ldquo;Life is a bug, don&apos;t fix it.&rdquo;{' '}
                <span className='not-italic text-secondary'>— Vipul</span>
              </p>
            </div>

            <div>
              <h3 className='text-xl font-semibold mb-3'>
                Find me <span className='gradient-text'>on</span>
              </h3>
              <p className='text-secondary mb-4'>
                Feel free to <span className='text-accent-purple'>connect</span> with me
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
                      className='glass-btn glow-hover text-gray-300 hover:text-accent-cyan'
                    >
                      <Icon className='h-5 w-5' />
                    </a>
                  )
                })}
              </div>
            </div>
          </div>

          <div className='flex justify-center lg:justify-end'>
            <div className='gradient-border-card p-6 w-full max-w-xs animate-float'>
              <Image
                src='/images/avatar.svg'
                alt='Vipul Gupta avatar'
                width={320}
                height={320}
                className='w-full h-auto'
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
