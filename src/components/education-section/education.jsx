import './education.css';

const Eduation = () => {
    return(
        <section className="education-section" id="education">
        <div className="education-header">
            <p className="education-subtitle">ACADEMIC JOURNEY</p>
            <h2>My <span>Education</span></h2>
        </div>

        <div className="education-timeline">
            <article className="education-card">
                <div className="education-icon">
                    <i className="fa-solid fa-graduation-cap"></i>
                </div>
                <div className="education-content">
                    <span className="education-period">Higher Education</span>
                    <h3>BICT (Hons) — Information & Communication Technology</h3><br/>
                    <h4>University of Vavuniya, Faculty of Technological Studies</h4>
                    <p>Pursuing a BICT degree at the University of Vavuniya (2025–2029), aiming to build a successful career in Software Development.</p>
                </div>
            </article>

            <article className="education-card">
                <div className="education-icon">
                    <i className="fa-solid fa-school"></i>
                </div>
                <div className="education-content">
                    <span className="education-period">Secondary Education</span>
                    <h3>G.C.E. Advanced Level — Technology Stream</h3>
                    <h4>Dammissara National School</h4>
                    <p>Completed G.C.E. Advanced Level (A/L) in the Technology Stream (2023–2024), studying Engineering Technology (ET), Information & Communication Technology (IT), and Science for Technology (SFT).</p>
                </div>
            </article>

        </div>
    </section>
    );
}

export default Eduation;