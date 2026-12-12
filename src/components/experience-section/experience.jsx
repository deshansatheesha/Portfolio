import { useEffect, useRef, useState } from 'react'
import './experience.css'
import { supabase } from '../../lib/supabase'

const Experience = () => {
    const timelineRef = useRef(null)
    const trackRef = useRef(null)

    const [experience, setExperience] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState('')

    useEffect(() => {
        const getExperience = async () => {
            const {data,error} = await supabase
                .from('experience')
                .select('*')
                .order('display_order', { ascending: true });

            if(error){
                setError(error.message)
            }
            else{
                setExperience(data)
            }

            setLoading(false)
        }

        getExperience()
    },[])

    useEffect(() => {
        const timeline = timelineRef.current
        const track = trackRef.current
        if (!timeline || !track) return

        const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
        let resizeTimer
        let activeAnimation = null
        let dragStartX = 0
        let dragStartTime = 0
        let loopDistance = 0
        let animationDuration = 0

        const configureLoop = () => {
            timeline.classList.remove('is-autoplaying')
            timeline.classList.remove('is-paused')
            timeline.classList.remove('is-dragging')

            if (
                reducedMotion.matches ||
                experience.length < 2 ||
                track.scrollWidth <= timeline.clientWidth
            ) {
                return
            }

            timeline.classList.add('is-autoplaying')
        }

        const handlePointerDown = (event) => {
            activeAnimation = track
                .getAnimations()
                .find((animation) => animation.animationName === 'experienceAutoScroll')

            if (!activeAnimation) return

            if (event.pointerType === 'mouse') event.preventDefault()
            timeline.classList.add('is-paused')
            timeline.classList.add('is-dragging')
            timeline.setPointerCapture(event.pointerId)

            activeAnimation.pause()
            const timelineStyles = window.getComputedStyle(timeline)
            loopDistance =
                track.scrollWidth / 2 +
                parseFloat(timelineStyles.getPropertyValue('--experience-loop-adjust')) ||
                track.scrollWidth / 2
            animationDuration = activeAnimation.effect.getTiming().duration
            dragStartX = event.clientX
            dragStartTime = Number(activeAnimation.currentTime) || 0
        }

        const handlePointerMove = (event) => {
            if (!activeAnimation || !loopDistance) return

            const dragDistance = event.clientX - dragStartX
            activeAnimation.currentTime =
                dragStartTime -
                (dragDistance * animationDuration) / loopDistance
        }

        const resumeAnimation = () => {
            if (!activeAnimation) return

            activeAnimation.play()
            activeAnimation = null
            timeline.classList.remove('is-paused')
            timeline.classList.remove('is-dragging')
        }

        const handleResize = () => {
            window.clearTimeout(resizeTimer)
            resizeTimer = window.setTimeout(configureLoop, 100)
        }

        timeline.addEventListener('pointerdown', handlePointerDown)
        timeline.addEventListener('pointermove', handlePointerMove)
        window.addEventListener('pointerup', resumeAnimation)
        window.addEventListener('pointercancel', resumeAnimation)
        window.addEventListener('resize', handleResize)
        reducedMotion.addEventListener('change', configureLoop)

        const resizeObserver = new ResizeObserver(configureLoop)
        resizeObserver.observe(timeline)
        configureLoop()

        return () => {
            window.clearTimeout(resizeTimer)
            resizeObserver.disconnect()
            timeline.removeEventListener('pointerdown', handlePointerDown)
            timeline.removeEventListener('pointermove', handlePointerMove)
            window.removeEventListener('pointerup', resumeAnimation)
            window.removeEventListener('pointercancel', resumeAnimation)
            window.removeEventListener('resize', handleResize)
            reducedMotion.removeEventListener('change', configureLoop)
        }
    })

    const renderCard = (experience, index, isClone = false) => (
            <article
                    className={`experience-card${isClone ? ' experience-card-clone' : ''}`}
                    key={isClone ? `clone-${index}` : `original-${index}`}
                    aria-hidden={isClone ? 'true' : undefined}
                >
                    <div className="experience-icon" aria-hidden="true">
                        <i className={experience.icon}></i>
                    </div>
                    <div className="experience-content">
                        <span className="experience-period">{experience.period}</span>
                        <h3>{experience.title}</h3>
                        <h4>{experience.organization}</h4>
                        <p>{experience.description}</p>
                    </div>
            </article>
    )

    return(
         <section className="experience-section" id="experience">
        <div className="experience-header">
            <p className="experience-subtitle">PROFESSIONAL JOURNEY</p>
            <h2>My <span>Experience</span></h2>
        </div>
        <div className="information">
            {loading && <div className="information-msg">Loading Experience Details...</div>}

                {error && <div className="information-msg">{error}</div>}

                {!loading && !error && experience.length === 0 && (
                    <div className="information-msg">No Experience Details Available.</div>
                )}
        </div>
        <div className="experience-timeline" ref={timelineRef}>
            <div className="experience-track" ref={trackRef}>
                {experience.map((experience, index) => renderCard(experience, index))}
                {experience.map((experience, index) => renderCard(experience, index, true))}
            </div>
        </div>
    </section>

    );
}

export default Experience;