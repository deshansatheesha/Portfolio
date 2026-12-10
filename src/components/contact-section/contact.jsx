import './contact.css'
import ContactImage from '../../assets/contact-us.png'
import { useState } from 'react'
import { supabase } from '../../lib/supabase'

const Contact = ({socialLinks}) => {

    const [error, setError] = useState('')
    const [success, setSuccess] = useState('')
    const [loading, setLoading] = useState(false)
    const [formData, setFormData] = useState({
            name: '',
            email: '',
            subject: '',
            message: ''
        })

    const handleChange = (e) => {
        const { name, value } = e.target

        setFormData((previousData) => ({
            ...previousData,
            [name]: value
        }))
    }
    
     const handleSubmit = async (e) => {
            e.preventDefault()
            setError('')
            setSuccess('')
            setLoading(true)

            let result = await supabase
                    .from('contact')
                    .insert([formData])

            setLoading(false)
    
            if (result.error) {
                setError(result.error.message)
                setTimeout(() => {
                    setError('')
                }, 3000)
                return
            }

            setSuccess('Your message has been sent successfully!')

            setTimeout(() => {
                setSuccess('')
            }, 3000)
    
            setFormData({
                name: '',
                email: '',
                subject: '',
                message: ''
            })
    
        }

    return(
        <section className="contact-section" id="contact">

        <div className="contact-container">

            <div className="contact-header">
                <span className="section-tag">GET IN TOUCH</span>
                <h2>Let's Work <span>Together</span></h2>
                <p>
                    Have a project in mind or want to work together?
                    Feel free to contact me.
                </p>
            </div>

            <div className="contact-content">
                
                <div className="contact-info">

                    <img src={ContactImage} alt="Contact" className="contact-image"/>
                    <div className="contact-details">
                        <h2>Get in Touch</h2>
                        <p>I am available for Software/Web related works. Connect with me via and call in to my account.</p>
                        
                        <div className="email-info">
                            <div className="email-label">Email:</div>
                            <a href={`mailto:${socialLinks.find(link => link.name === 'email')?.url}`} className="email-link">
                                {socialLinks.find(link => link.name === 'email')?.url}
                            </a>
                        </div>

                        <div className="social-header">FIND WITH ME</div>
                        <div className="social-links">
                            <div className="icon-group">
                                <a href={socialLinks.find(link => link.name === 'linkedin')?.url} target="_blank" className="icon"><i className="fab fa-linkedin-in"></i></a>
                                <a href={socialLinks.find(link => link.name === 'github')?.url} target="_blank" className="icon"><i className="fab fa-github"></i></a>
                                <a href={socialLinks.find(link => link.name === 'website')?.url} target="_blank" className="icon"><i className="fa-solid fa-earth-americas"></i></a>
                            </div>
                        </div>
                    </div>

                </div>

                <div className="contact-form-container">

                    <h3>Send Me a Message</h3>

                    <form onSubmit={handleSubmit}>

                        <div className="form-row">

                            <div className="form-group">
                                <label htmlFor="name">Your Name</label>
                                <input
                                    type="text"
                                    id="name"
                                    name="name"
                                    placeholder="Enter your name"
                                    value={formData.name}
                                    onChange={handleChange}
                                    required/>
                                </div>

                            <div className="form-group">
                                <label htmlFor="email">Your Email</label>
                                <input
                                    type="email"
                                    id="email"
                                    name="email"
                                    placeholder="Enter your email"
                                    value={formData.email}
                                    onChange={handleChange}
                                    required/>
                            </div>

                        </div>

                        <div className="form-group">
                            <label htmlFor="subject">Subject</label>
                            <input
                                type="text"
                                id="subject"
                                name="subject"
                                placeholder="What is this about?"
                                value={formData.subject}
                                onChange={handleChange}
                                required/>
                        </div>

                        <div className="form-group">
                            <label htmlFor="message">Your Message</label>
                            <textarea
                                id="message"
                                name="message"
                                rows="5"
                                placeholder="Tell me about your project..."
                                value={formData.message}
                                onChange={handleChange}
                                required></textarea>
                        </div>

                        <button type="submit" className="submit-btn">
                            Send Message
                        </button>

                        {error && <p className="submit-error">{error}</p>}
                        {loading && <p className="submit-success">Sending...</p>}
                        {!loading && success && <p className="submit-success">{success}</p>}

                    </form>

                </div>
            </div>
        </div>

    </section>
    );
}

export default Contact;