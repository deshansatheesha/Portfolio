import { useEffect, useRef } from 'react'
import './experience.css'

const experiences = [
    {
        period: 'Current',
        title: 'Full-Stack Development',
        organization: 'Personal & Academic Projects',
        description: 'Developing full-stack web applications through personal and academic projects, focusing on responsive user interfaces, backend functionality, and database integration.',
        icon: 'fa-solid fa-laptop-code',
    },
    {
        period: '2026',
        title: 'Exhibitor – ICT EXPIRE 2026',
        organization: 'University of Vavuniya',
        description: 'Participated as an exhibitor, showcasing a project and sharing technical ideas with visitors while developing presentation and communication skills.',
        icon: 'fa-solid fa-code',
    },
    {
        period: '2025',
        title: '2nd Place Winner – ICT EXPO 1.0',
        organization: 'University of Vavuniya',
        description: 'Participated in ICT EXPO 1.0 and achieved 2nd place, demonstrating technical knowledge, creativity, and teamwork.',
        icon: 'fa-solid fa-laptop-code',
    },
]

const Experience = () => {
    const timelineRef = useRef(null)
    const trackRef = useRef(null)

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
                experiences.length < 2 ||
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
    }, [])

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

        <div className="experience-timeline" ref={timelineRef}>
            <div className="experience-track" ref={trackRef}>
                {experiences.map((experience, index) => renderCard(experience, index))}
                {experiences.map((experience, index) => renderCard(experience, index, true))}
            </div>
        </div>
    </section>

    );
}

export default Experience;