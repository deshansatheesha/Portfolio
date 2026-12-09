import { useEffect, useState } from 'react'
import { supabase } from '../../lib/supabase'
import './education.css'

const Education = () => {
    const [education, setEducation] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState('')

    useEffect(() => {
        const getEducation = async () => {
            const { data, error } = await supabase
                .from('education')
                .select('*')

            if (error) {
                setError(error.message)
            } else {
                setEducation(data)
            }

            setLoading(false)
        }

        getEducation()
    }, [])

    return (
        <section className="education-section" id="education">

            <div className="education-header">
                <p className="education-subtitle">ACADEMIC JOURNEY</p>
                <h2>My <span>Education</span></h2>
            </div>
            <div className="information">
            {loading && <div className="information-msg">Loading Education Details...</div>}

                {error && <div className="information-msg">{error}</div>}

                {!loading && !error && education.length === 0 && (
                    <div className="information-msg">No Education Details Available.</div>
                )}
            </div>
            <div className="education-timeline">

                {education.map((item) => (
                    <article className="education-card" key={item.id}>

                        <div className="education-icon">
                            <i className={
                                item.education_level.toLowerCase().includes('higher')
                                    ? 'fa-solid fa-graduation-cap'
                                    : 'fa-solid fa-school'
                            }></i>
                        </div>

                        <div className="education-content">

                            <span className="education-period">
                                {item.education_level}
                            </span>

                            <h3>{item.title}</h3>

                            <br />

                            <h4>{item.institution}</h4>

                            <p>{item.description}</p>

                        </div>

                    </article>
                ))}

            </div>
        </section>
    )
}

export default Education