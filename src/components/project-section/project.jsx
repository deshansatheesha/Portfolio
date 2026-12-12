import './project.css'
import { useEffect, useState } from 'react'
import { supabase } from '../../lib/supabase'

const Project = ({onProjectSelect}) => {
    const [projects, setProjects] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState('')

    useEffect(() => {
        const getProjects = async () => {
            const {data,error} = await supabase
                .from('projects')
                .select('*')
                .order('display_order', { ascending: true });

            if(error){
                setError(error.message)
            }
            else{
                setProjects(data)
            }

            setLoading(false)
        }

        getProjects()
    },[])

    return (
        <section className="projects-section" id="projects">

        <div className="projects-heading">
            <span className="projects-subtitle">MY PORTFOLIO</span>
            <h2>My <span>Projects</span></h2>
            <p>Explore my projects and discover how they work.</p>
        </div>

         <div className="information">
            {loading && <div className="information-msg">Loading Projects...</div>}

                {error && <div className="information-msg">{error}</div>}

                {!loading && !error && projects.length === 0 && (
                    <div className="information-msg">No Projects Available.</div>
                )}
        </div>

        <div className="projects-cards">

            {projects.map((portfolioProject) => (
                   <article className="projects-card-box" key={portfolioProject.id}>

                <div className="project-image-wrapper">
                    <img src={portfolioProject.front_image}
                        className="img-projects"
                        alt={portfolioProject.title}/>

                    <span className="project-open-icon" onClick={(event) => onProjectSelect(portfolioProject, event.currentTarget)}>
                        <i className="fa-solid fa-arrow-up-right-from-square"></i>
                    </span>
                </div>

                <div className="projects-desc">
                    <span className="project-category">{portfolioProject.category}</span>

                    <h4>{portfolioProject.title}</h4>

                    <p>
                       {portfolioProject.front_description}
                    </p>
                </div>

                <div className="project-tech">
                    {portfolioProject.technologies.map((tech, index) => (
                        <span className="tech-tag" key={index}>{tech}</span>
                    ))}
                </div>
                    

                <div className="projects-buttons">
                    <button
                        type="button"
                        className="btn view-btn"
                        onClick={(event) => onProjectSelect(portfolioProject, event.currentTarget)}>
                        View Details
                        <i className="fa-solid fa-arrow-right"></i>
                    </button>
                </div>

            </article>
            ))} 
            
        </div>

    </section>
    );
}

export default Project;