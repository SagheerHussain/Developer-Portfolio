import Link from 'next/link'

const BlogSection = () => {
    const blogs = [
        {
            title: "Optimizing React Performance for Large Scale Apps",
            date: "Oct 10, 2025",
            category: "Frontend"
        },
        {
            title: "Architecting Microservices with Node.js & Docker",
            date: "Sep 25, 2025",
            category: "Backend"
        },
        {
            title: "Mastering SEO in Next.js 15: A Deep Dive",
            date: "Sep 05, 2025",
            category: "SEO"
        }
    ]

    return (
        <section id='blog' className='bg-secondary dark:bg-darklight py-20 scroll-mt-12'>
            <div className='container'>
                <div className='mb-12 text-center'>
                    <h2>Latest Insights & Articles</h2>
                    <p className='text-lg font-normal max-w-2xl mx-auto mt-4'>
                        Thoughts on scalable architectures, frontend performance, and navigating the MERN stack.
                    </p>
                </div>
                <div className='grid lg:grid-cols-3 md:grid-cols-2 grid-cols-1 gap-6'>
                    {blogs.map((blog, i) => (
                        <div key={i} className='p-6 bg-white dark:bg-lightdarkblue rounded-xl shadow-sm border border-darkmode/5 dark:border-white/5 hover:shadow-lg transition-shadow cursor-pointer group'>
                            <div className='text-sm text-primary font-semibold mb-2'>{blog.category}</div>
                            <h3 className='text-xl font-bold mb-4 line-clamp-2 group-hover:text-primary transition-colors'>{blog.title}</h3>
                            <div className='text-sm text-darkblue/60 dark:text-white/60 mb-6'>{blog.date}</div>
                            <Link href='/#blog'>
                                <span className='text-primary hover:underline font-medium inline-flex items-center gap-1'>
                                    Read More
                                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M12 5l7 7-7 7" /></svg>
                                </span>
                            </Link>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}

export default BlogSection
