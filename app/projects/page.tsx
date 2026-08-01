import type { Metadata } from 'next'
import { ProjectCard } from '@/components/projects/project-card'
import { GithubCalendarSection } from '@/components/projects/github-calendar-section'
import { projects } from '@/lib/projects-data'

export const metadata: Metadata = {
  title: 'Projects & OS | Vipul Gupta',
}

export default function ProjectsPage() {
  return (
    <div className='relative z-20 px-4 sm:px-6 py-16'>
      <div className='max-w-7xl mx-auto'>
        <h1 className='text-3xl md:text-4xl font-bold mb-4 font-jetbrains'>
          My Recent <span className='gradient-text'>Work</span>
        </h1>
        <p className='text-secondary mb-10 max-w-3xl'>
          Here are a few projects and open source contributions I&apos;ve
          worked on recently.
        </p>

        <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-16'>
          {projects.map(project => (
            <ProjectCard key={project.title} {...project} />
          ))}
        </div>

        <GithubCalendarSection />
      </div>
    </div>
  )
}
