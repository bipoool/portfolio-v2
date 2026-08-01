import type { Metadata } from 'next'
import { ShelfCard } from '@/components/shelf/shelf-card'
import { books } from '@/lib/books-data'
import { papers } from '@/lib/papers-data'

export const metadata: Metadata = {
  title: 'Paper & Book Shelf | Vipul Gupta',
}

export default function PapersAndBooksPage() {
  return (
    <div className='relative z-20 px-4 sm:px-6 py-16'>
      <div className='max-w-7xl mx-auto'>
        <h1 className='text-3xl md:text-4xl font-bold mb-4 font-jetbrains'>
          Book <span className='gradient-text'>Shelf</span>
        </h1>
        <p className='text-secondary mb-10 max-w-3xl'>
          Here are a few books which I&apos;ve read recently.
        </p>
        <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-20'>
          {books.map(book => (
            <ShelfCard key={book.title} title={book.title} description={book.description} link={book.link} image={book.image} />
          ))}
        </div>

        <h2 className='text-3xl md:text-4xl font-bold mb-4 font-jetbrains'>
          <span className='gradient-text'>Paper</span> Shelf
        </h2>
        <p className='text-secondary mb-10 max-w-3xl'>
          Here are a few research papers which I&apos;ve read recently.
        </p>
        <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6'>
          {papers.map(paper => (
            <ShelfCard key={paper.title} title={paper.title} description={paper.description} link={paper.link} isPaper />
          ))}
        </div>
      </div>
    </div>
  )
}
