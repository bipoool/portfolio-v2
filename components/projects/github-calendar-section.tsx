'use client'

import dynamic from 'next/dynamic'

const GitHubCalendar = dynamic(
  () => import('react-github-calendar').then(mod => mod.GitHubCalendar),
  { ssr: false }
)

export function GithubCalendarSection() {
  return (
    <section className='py-10'>
      <h2 className='text-2xl md:text-3xl font-bold mb-8 text-center font-jetbrains'>
        Days I <span className='gradient-text'>Code</span>
      </h2>
      <div className='glass-card flex justify-center overflow-x-auto'>
        <GitHubCalendar
          username='bipoool'
          colorScheme='dark'
          theme={{
            dark: ['#161b22', '#0e4a5c', '#0e7490', '#06b6d4', '#67e8f9'],
          }}
          blockSize={14}
          blockMargin={5}
          fontSize={14}
        />
      </div>
    </section>
  )
}
