import Link from 'next/link'

const AboutMe = () => {
    return (
        <section id='about' className='scroll-mt-12 py-20'>
            <div className='container'>
                <div className='grid lg:grid-cols-2 grid-cols-1 items-center gap-12'>
                    <div>
                        <div className='relative w-full aspect-square max-w-md mx-auto'>
                            <div className='absolute inset-0 bg-primary/20 rounded-full blur-3xl' />
                            <div className='w-full h-full bg-darklight flex items-center justify-center rounded-3xl shadow-2xl relative z-10 overflow-hidden'>
                                <span className='text-9xl text-white opacity-20'>S</span>
                            </div>
                        </div>
                    </div>
                    <div>
                        <h2 className='mb-6'>About Me.</h2>
                        <p className='text-lg mb-6 leading-relaxed'>
                            I am a <strong>Full Stack Developer</strong> and <strong>MERN Stack Expert</strong> with a passion for building scalable, interactive, and high-performance web applications. My journey started over 10 years ago, and since then I&apos;ve been helping startups and enterprises in the USA to innovate through custom software.
                        </p>
                        <p className='text-lg mb-8 leading-relaxed text-darkblue/70 dark:text-white/70'>
                            Whether it&apos;s crafting a pixel-perfect React frontend, developing robust Node.js APIs, or deploying cross-platform React Native apps, I bring a product-first mindset to every project. I hold a <strong>Masters in Computer Science</strong> and continually obsess over clean code architecture and seamless user experiences.
                        </p>
                        <Link href='/#contact'>
                            <button className='px-8 py-3 bg-primary text-white font-semibold rounded-lg hover:bg-transparent hover:text-primary border border-primary transition-colors duration-300'>
                                Let&apos;s Build Together
                            </button>
                        </Link>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default AboutMe
