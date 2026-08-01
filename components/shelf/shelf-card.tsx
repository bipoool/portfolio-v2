import Image from 'next/image'
import { FileText } from 'lucide-react'
import { Button } from '@/components/ui/button'

interface ShelfCardProps {
  title: string
  description: string
  link: string
  image?: string
  isPaper?: boolean
}

export function ShelfCard({ title, description, link, image, isPaper }: ShelfCardProps) {
  return (
    <div className='gradient-border-card flex h-full flex-col overflow-hidden'>
      {image ? (
        <div className='relative aspect-video w-full bg-black/40'>
          <Image src={image} alt={title} fill className='object-contain p-2' />
        </div>
      ) : (
        <div className='flex aspect-video w-full items-center justify-center bg-black/40'>
          <FileText className='h-16 w-16 text-accent-cyan' />
        </div>
      )}
      <div className='flex flex-1 flex-col gap-3 p-6'>
        <h3 className='text-lg font-bold text-primary'>{title}</h3>
        <p className='flex-1 text-sm leading-relaxed text-secondary'>{description}</p>
        <a href={link} target='_blank' rel='noreferrer' className='pt-2'>
          <Button size='sm' className='gradient-border-btn'>
            {isPaper ? 'Paper Link' : 'Amazon Link'}
          </Button>
        </a>
      </div>
    </div>
  )
}
