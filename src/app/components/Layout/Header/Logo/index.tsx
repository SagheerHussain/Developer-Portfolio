import Link from 'next/link'

const Logo = () => {
  return (
    <Link href='/'>
      <div className='flex items-center gap-1.5 hover:opacity-80 transition-opacity'>
        <span className='text-3xl font-extrabold tracking-tight text-darkblue dark:text-white'>
          HeerAi
        </span>
        <span className='px-2 py-0.5 rounded-md bg-primary text-white text-sm font-bold tracking-widest'>
          PRO
        </span>
      </div>
    </Link>
  )
}

export default Logo
