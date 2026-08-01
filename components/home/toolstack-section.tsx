import { toolStack } from '@/lib/techstack-data'

export function ToolstackSection() {
  return (
    <section className='relative z-20 px-4 sm:px-6 py-16'>
      <div className='max-w-7xl mx-auto'>
        <h2 className='text-3xl md:text-4xl font-bold mb-10 text-center font-jetbrains'>
          <span className='gradient-text'>Tools</span> I Use
        </h2>
        <div className='flex flex-wrap justify-center gap-4'>
          {toolStack.map(({ label, Icon }) => (
            <div
              key={label}
              title={label}
              className='glass-card-hover flex flex-col items-center justify-center gap-2 p-4 w-28 aspect-square'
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
