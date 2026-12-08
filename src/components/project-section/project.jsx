import './project.css'
import portfolioProject from './projectData'

const Project = ({ onProjectSelect }) => {
    return (
        <section className="projects-section" id="projects">

        <div className="projects-heading">
            <span className="projects-subtitle">MY PORTFOLIO</span>
            <h2>My <span>Projects</span></h2>
            <p>Explore my projects and discover how they work.</p>
        </div>

        <div className="projects-cards">

            {/* Project 1 */}

            <article className="projects-card-box">

                <div className="project-image-wrapper">
                    <img src={portfolioProject.image}
                        className="img-projects"
                        alt="Personal Portfolio preview"/>

                    <span className="project-open-icon" onClick={(event) => onProjectSelect(portfolioProject, event.currentTarget)}>
                        <i className="fa-solid fa-arrow-up-right-from-square"></i>
                    </span>
                </div>

                <div className="projects-desc">
                    <span className="project-category">Frontend Development</span>

                    <h4>Personal Portfolio</h4>

                    <p>
                        A personal portfolio showcasing my skills,
                        technologies, projects, and contact information.
                    </p>
                </div>

                <div className="project-tech">
                    <span className="tech-tag">HTML</span>
                    <span className="tech-tag">CSS</span>
                    <span className="tech-tag">JavaScript</span>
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
            
        </div>

    </section>
    );
}

export default Project;