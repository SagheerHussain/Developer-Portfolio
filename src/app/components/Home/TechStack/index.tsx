'use client'

import { useEffect, useState } from 'react'
import { getDataPath } from '@/app/utils/paths'

type TechStackType = {
    category: string
    skills: string[]
}

const TechStack = () => {
    const [techStack, setTechStack] = useState<TechStackType[]>([])
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        const fetchData = async () => {
            try {
                const res = await fetch(getDataPath('/data.json'))
                if (!res.ok) throw new Error('Failed to fetch')
                const data = await res.json()
                setTechStack(data.TechStackData || [])
            } catch (error) {
                console.error('Error fetching service', error)
            } finally {
                setLoading(false)
            }
        }
        fetchData()
    }, [])

    return (
        <section id='stack' className='scroll-mt-12 py-20'>
            <div className='container'>
                <div className='text-center mb-12'>
                    <h2>My Tech Stack</h2>
                    <p className='text-lg font-normal max-w-2xl mx-auto mt-4'>
                        The core technologies I use to build scalable modern web applications.
                    </p>
                </div>
                <div className='grid lg:grid-cols-3 md:grid-cols-2 grid-cols-1 gap-8'>
                    {!loading && techStack.map((item, i) => (
                        <div key={i} className='bg-white dark:bg-darklight p-8 rounded-2xl shadow-lg border border-darkmode/5 dark:border-white/5 hover:-translate-y-2 transition-transform duration-300'>
                            <h3 className='text-2xl font-bold mb-6 text-primary'>{item.category}</h3>
                            <ul className='flex flex-wrap gap-3'>
                                {item.skills.map((skill, j) => (
                                    <li key={j} className='px-4 py-2 bg-secondary/50 dark:bg-darkmode text-sm font-medium rounded-lg text-darkblue dark:text-white/90'>
                                        {skill}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}

export default TechStack
