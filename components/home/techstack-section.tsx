import { techStack } from '@/lib/techstack-data'

export function TechstackSection() {
  return (
    <section className='relative z-20 px-4 sm:px-6 py-16'>
      <div className='max-w-7xl mx-auto'>
        <h2 className='text-3xl md:text-4xl font-bold mb-10 text-center font-jetbrains'>
          Professional <span className='gradient-text'>Skillset</span>
        </h2>
        <div className='grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-8 gap-4'>
          {techStack.map(({ label, Icon }) => (
            <div
              key={label}
              title={label}
              className='glass-card-hover flex flex-col items-center justify-center gap-2 p-4 aspect-square'
            >
              <Icon className='h-9 w-9 sm:h-10 sm:w-10 text-gray-200' />
              <span className='text-xs text-secondary text-center'>{label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
