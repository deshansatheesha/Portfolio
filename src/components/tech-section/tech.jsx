import './tech.css'
import { useState } from 'react'

const Tech = () => {
    const [activeCategory, setActiveCategory] = useState('frontend');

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
        <div className="category-tabs">
            
            <button type="button" className={`tab-btn${activeCategory === 'frontend' ? ' active' : ''}`} onClick={() => setActiveCategory('frontend')}>Frontend</button>
            <button type="button" className={`tab-btn${activeCategory === 'backend' ? ' active' : ''}`} onClick={() => setActiveCategory('backend')}>Backend</button>
            <button type="button" className={`tab-btn${activeCategory === 'database' ? ' active' : ''}`} onClick={() => setActiveCategory('database')}>Database</button>
            <button type="button" className={`tab-btn${activeCategory === 'tools' ? ' active' : ''}`} onClick={() => setActiveCategory('tools')}>Tools</button>
        </div>

        <div id="frontend" className={`category-section${activeCategory === 'frontend' ? ' active' : ''}`}>
            <div className="category-title">Frontend Technologies</div>
            <div className="tech-grid">
                <div className="tech-card">
                    <div className="tech-icon">
                        <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg" alt="React"/>
                    </div>
                    <div className="tech-name">React.js</div>
                    <div className="tech-level">Intermediate</div>
                </div>

                {/*<div className="tech-card">
                    <div className="tech-icon">
                        <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.svg" alt="Next.js" style="filter: invert(1);">
                    </div>
                    <div className="tech-name">Next.js</div>
                    <div className="tech-level">Intermediate</div>
                </div>*/ }

                <div className="tech-card">
                    <div className="tech-icon">
                        <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg" alt="HTML5"/>
                    </div>
                    <div className="tech-name">HTML5</div>
                    <div className="tech-level">Expert</div>
                </div>

                <div className="tech-card">
                    <div className="tech-icon">
                        <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg" alt="CSS3"/>
                    </div>
                    <div className="tech-name">CSS3</div>
                    <div className="tech-level">Expert</div>
                </div>

                <div className="tech-card">
                    <div className="tech-icon">
                        <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg" alt="JavaScript"/>
                    </div>
                    <div className="tech-name">JavaScript</div>
                    <div className="tech-level">Advanced</div>
                </div>

                <div className="tech-card">
                    <div className="tech-icon">
                        <svg viewBox="0 0 128 128"><path fill="#38bdf8" d="M64.004 25.602c-17.067 0-27.73 8.53-32 25.597 6.398-8.531 13.867-11.73 22.398-9.597 4.871 1.214 8.352 4.746 12.207 8.66C72.883 56.629 80.145 64 96.004 64c17.066 0 27.73-8.531 32-25.602-6.399 8.536-13.867 11.735-22.399 9.602-4.87-1.215-8.347-4.746-12.207-8.66-6.27-6.367-13.53-13.738-29.394-13.738zM32.004 64c-17.066 0-27.73 8.531-32 25.602C6.402 81.066 13.87 77.867 22.402 80c4.871 1.215 8.352 4.746 12.207 8.66 6.274 6.367 13.536 13.738 29.395 13.738 17.066 0 27.73-8.53 32-25.597-6.399 8.531-13.867 11.73-22.399 9.597-4.87-1.214-8.347-4.746-12.207-8.66C55.128 71.371 47.868 64 32.004 64zm0 0"/></svg>
                    </div>
                    <div className="tech-name">Tailwind CSS</div>
                    <div className="tech-level">Intermediate</div>
                </div>
             </div>
        </div>

        <div id="backend" className={`category-section${activeCategory === 'backend' ? ' active' : ''}`}>
            <div className="category-title">Backend Technologies</div>
            <div className="tech-grid">
                {/*<div className="tech-card">
                    <div className="tech-icon">
                        <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg" alt="Node.js">
                    </div>
                    <div className="tech-name">Node.js</div>
                    <div className="tech-level">Advanced</div>
                </div>

                <div className="tech-card">
                    <div className="tech-icon">
                        <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/express/express-original.svg" alt="Express.js" style="filter: invert(1);">
                    </div>
                    <div className="tech-name">Express.js</div>
                    <div className="tech-level">Advanced</div>
                </div> */}

                <div className="tech-card">
                    <div className="tech-icon">
                        <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/php/php-original.svg" alt="PHP"/>
                    </div>
                    <div className="tech-name">PHP</div>
                    <div className="tech-level">Intermediate</div>
                </div>
            </div>
        </div>

        <div id="database" className={`category-section${activeCategory === 'database' ? ' active' : ''}`}>
            <div className="category-title">Database Technologies</div>
            <div className="tech-grid">
                {/* <div className="tech-card">
                    <div className="tech-icon">
                        <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg" alt="MongoDB">
                    </div>
                    <div className="tech-name">MongoDB</div>
                    <div className="tech-level">Advanced</div>
                </div>*/}

                <div className="tech-card">
                    <div className="tech-icon">
                        <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg" alt="MySQL"/>
                    </div>
                    <div className="tech-name">MySQL</div>
                    <div className="tech-level">Advanced</div>
                </div>
            </div>
        </div>

        <div id="tools" className={`category-section${activeCategory === 'tools' ? ' active' : ''}`}>
            <div className="category-title">Tools & Others</div>
            <div className="tech-grid">
                <div className="tech-card">
                    <div className="tech-icon">
                        <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg" alt="Git"/>
                    </div>
                    <div className="tech-name">Git</div>
                    <div className="tech-level">Intermediate</div>
                </div>

                <div className="tech-card">
                    <div className="tech-icon">
                        <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg" alt="GitHub" style={{filter: "invert(1)"}}/>
                    </div>
                    <div className="tech-name">GitHub</div>
                    <div className="tech-level">Intermediate</div>
                </div>

                <div className="tech-card">
                    <div className="tech-icon">
                        <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vscode/vscode-original.svg" alt="VS Code"/>
                    </div>
                    <div className="tech-name">VS Code</div>
                    <div className="tech-level">Expert</div>
                </div>

                {/* <div className="tech-card">
                    <div className="tech-icon">
                        <img src="https://www.svgrepo.com/show/354202/postman-icon.svg" alt="Postman">
                    </div>
                    <div className="tech-name">Postman</div>
                    <div className="tech-level">Intermediate</div>
                </div> */}

                <div className="tech-card">
                    <div className="tech-icon">
                        <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/figma/figma-original.svg" alt="Figma"/>
                    </div>
                    <div className="tech-name">Figma</div>
                    <div className="tech-level">Intermediate</div>
                </div>
            </div>
        </div>
    </section>
    );
}

export default Tech;