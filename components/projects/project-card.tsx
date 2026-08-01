import Image from 'next/image'
import Link from 'next/link'
import { Github, ExternalLink, GitPullRequest } from 'lucide-react'
import { Button } from '@/components/ui/button'
import type { Project } from '@/lib/projects-data'

export function ProjectCard({ title, description, image, isOs, ghLink, demoLink }: Project) {
  const DemoIcon = isOs ? GitPullRequest : ExternalLink
  const demoLabel = isOs ? 'Pull Request' : 'Demo'
  const isInternalDemo = demoLink?.startsWith('/')

  return (
    <div className='gradient-border-card flex h-full flex-col overflow-hidden'>
      <div className='relative aspect-video w-full bg-black/40'>
        <Image src={image} alt={title} fill className='object-contain p-2' />
      </div>
      <div className='flex flex-1 flex-col gap-3 p-6'>
        <h3 className='text-lg font-bold text-primary'>{title}</h3>
        <p className='flex-1 text-sm leading-relaxed text-secondary'>{description}</p>
        <div className='flex flex-wrap gap-3 pt-2'>
          <a href={ghLink} target='_blank' rel='noreferrer'>
            <Button size='sm' className='gradient-border-btn'>
              <Github className='h-4 w-4' />
              {isOs ? 'Issue' : 'GitHub'}
            </Button>
          </a>
          {demoLink &&
            (isInternalDemo ? (
              <Link href={demoLink}>
                <Button size='sm' variant='outline' className='gradient-border-btn-outline'>
                  <DemoIcon className='h-4 w-4' />
                  {demoLabel}
                </Button>
              </Link>
            ) : (
              <a href={demoLink} target='_blank' rel='noreferrer'>
                <Button size='sm' variant='outline' className='gradient-border-btn-outline'>
                  <DemoIcon className='h-4 w-4' />
                  {demoLabel}
                </Button>
              </a>
            ))}
        </div>
      </div>
    </div>
  )
}
