import './tech.css'
import { useState, useEffect } from 'react'
import { supabase } from '../../lib/supabase'

const Tech = () => {
    const [activeCategory, setActiveCategory] = useState('Frontend');

    const [techStack, setTechStack] = useState([])
    const [techStack_categories, setTechStack_categories] = useState([])
        const [loading, setLoading] = useState(true)
        const [error, setError] = useState('')
    
        useEffect(() => {
            const getTechStack = async () => {
                const {data,error} = await supabase
                    .from('tech_stack')
                    .select('*')
                    .order('display_order', { ascending: true });
                    
    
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

         useEffect(() => {
            const getTechStack_categories = async () => {
                const {data,error} = await supabase
                    .from('techstack_categories')
                    .select('*')
                    .order('display_order', { ascending: true });
                    
    
                if(error){
                    setError(error.message)
                }
                else{
                    setTechStack_categories(data)
                }
    
                setLoading(false)
            }
    
            getTechStack_categories()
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
            {techStack_categories.map(category => (
                <button
                    key={category.category}
                    type="button"
                    className={`tab-btn${activeCategory === category.category ? ' active' : ''}`}
                    onClick={() => setActiveCategory(category.category)}
                >
                    {category.category}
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
                                    {tech.image && <img src={tech.image} style={{filter:tech.title === 'GitHub' ? 'invert(1)' : 'none'}} alt={tech.title} />}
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