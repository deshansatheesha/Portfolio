import './tech.css'
import { useState, useEffect } from 'react'
import { supabase } from '../../lib/supabase'

const Tech = () => {
    const [activeCategory, setActiveCategory] = useState('Frontend');

    const [techStack, setTechStack] = useState([])
        const [loading, setLoading] = useState(true)
        const [error, setError] = useState('')
    
        useEffect(() => {
            const getTechStack = async () => {
                const {data,error} = await supabase
                    .from('techstack')
                    .select('*')
    
                if(error){
                    setError(error.message)
                }
                else{
                    setTechStack(data)
                }
    
                setLoading(false)
            }
    
            getTechStack()
        },[])

    return(
        <section className="tech-stack-section" id="techstack">
        <div className="section-header">
            <p className="section-subtitle">Technologies</p>
            <h2 className="section-title">My <span style={{ color: '#12bdff' }}>Tech Stack</span></h2>
            <p className="section-description">
                Here are the technologies and tools I use to bring ideas to life. From frontend to backend, I work with modern frameworks and languages to build scalable solutions.
            </p>
        </div>
        <br/><br/>

        <div className="information">
            {loading && <div className="information-msg">Loading Tech Stack Details...</div>}

                {error && <div className="information-msg">{error}</div>}

                {!loading && !error && techStack.length === 0 && (
                    <div className="information-msg">No Tech Stack Details Available.</div>
                )}
        </div>

        <div className="category-tabs">
            {[...new Set(techStack.map(tech => tech.category))].map(category => (
                <button
                    key={category}
                    type="button"
                    className={`tab-btn${activeCategory === category ? ' active' : ''}`}
                    onClick={() => setActiveCategory(category)}
                >
                    {category}
                </button>
            ))}
        </div>


            {[...new Set(techStack.map(tech => tech.category))].map(category => (
            <div
                key={category}
                className={`category-section${activeCategory === category ? ' active' : ''}`}
            >
                <div className="category-title">
                     {category === 'Tools' ? 'Tools & Others' : `${category} Technologies`}
                </div>

                <div className="tech-grid">
                    {techStack
                        .filter(tech => tech.category === category)
                        .map(tech => (
                            <div className="tech-card" key={tech.id}>
                                <div className="tech-icon">
                                    {tech.image && <img src={tech.image} alt={tech.title} />}
                                </div>
                                <div className="tech-name">{tech.title}</div>
                                <div className="tech-level">{tech.level}</div>
                            </div>
                        ))}
                </div>
            </div>
        ))}

       
    </section>

    );
}

export default Tech;