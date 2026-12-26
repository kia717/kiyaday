import { useCallback, useEffect, useRef, useState } from 'react'
import { GiCrossMark } from 'react-icons/gi'
import { bigLetter, person } from '../data/siteData'

const BookCanvas = ({ active, setActive }) => {
  const dropdownRef = useRef(null)
  const [bookOpen, setBookOpen] = useState(false)

  const close = useCallback(() => {
    setBookOpen(false)
    setActive(true)
  }, [setActive])

  useEffect(() => {
    if (active) return undefined

    const handlePointerDown = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        close()
      }
    }

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') close()
    }

    // pointerdown covers mouse, touch and pen with one listener.
    document.addEventListener('pointerdown', handlePointerDown)
    document.addEventListener('keydown', handleKeyDown)
    return () => {
      document.removeEventListener('pointerdown', handlePointerDown)
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [active, close])

  return (
    <div
      className={`boxMail ${active ? 'hidden opacity-0 pointer-events-none' : 'opacity-100 visible'}`}
      role="dialog"
      aria-modal="true"
      aria-label={`Birthday letter for ${person.name}`}
      aria-hidden={active}
      inert={active}
    >
      <button
        type="button"
        onClick={close}
        className="crossAll"
        aria-label="Close letter"
      >
        <GiCrossMark className="text-white" aria-hidden="true" />
      </button>

      <div ref={dropdownRef} className={`boxMail-container duration-500 -translate-y-1/2 ${bookOpen ? 'book-open' : ''} ${active ? 'top-0' : ' top-1/2'}`}>
        <div
          className="card1"
          role="button"
          tabIndex={0}
          aria-label={bookOpen ? 'Close the notebook cover' : 'Open the notebook cover'}
          onClick={() => setBookOpen((open) => !open)}
          onKeyDown={(event) => {
            if (event.key === 'Enter' || event.key === ' ') {
              event.preventDefault()
              setBookOpen((open) => !open)
            }
          }}
        >
          {/* Notebook spine */}
          <div className="notebook-spine" aria-hidden="true">
            <span />
            <span />
            <span />
            <span />
            <span />
          </div>

          {/* Inner notebook border */}
          <div className="notebook-inner-border" aria-hidden="true" />

          {/* Cover content */}
          <div className="cover-text-wrapper">
            <span className="cover-eyebrow">A LITTLE BOOK OF MEMORIES</span>

            <h4 className="username">
              {bigLetter.coverTo}
              <span className="underline" />
            </h4>

            <h3 className="cover-title">{bigLetter.coverTitle}</h3>

            <p className="cover-subtitle">{bigLetter.coverSubtitle}</p>
          </div>

          {/* Photo frame */}
          <div className="userImg">
            <img src={person.photo} alt={person.photoAlt} />
          </div>

          {/* Decorations */}
          <div className="card1-decoration-sparkle" />

          <span className="notebook-tape" aria-hidden="true" />
          <span className="notebook-label" aria-hidden="true">
            MADE WITH LOVE ♥
          </span>

          <svg className="deco-shape top-right-star" viewBox="0 0 100 100" aria-hidden="true">
            <polygon
              points="50,0 61,35 98,35 68,57 79,91 50,70 21,91 32,57 2,35 39,35"
              fill="currentColor"
            />
          </svg>

          <svg className="deco-shape bottom-left-ring" viewBox="0 0 100 100" aria-hidden="true">
            <circle cx="50" cy="50" r="45" stroke="currentColor" strokeWidth="5" fill="none" />
            <circle cx="50" cy="50" r="20" fill="currentColor" opacity=".3" />
          </svg>

          <span className="cover-page-number" aria-hidden="true">01</span>
        </div>

        <div className="card2">
          <div className="card2-content">
            <h3 className="card2-recipient">
              {bigLetter.heading}
            </h3>

            <div className="card2-message-text italic">
              {bigLetter.paragraphs.map((paragraph, index) => {
                const isLast = index === bigLetter.paragraphs.length - 1
                const splitPoint = isLast ? paragraph.indexOf('you’re the reason') : -1

                return (
                  <article key={index} style={{ marginBottom: isLast ? '8px' : '10px' }}>
                    {splitPoint > -1 ? (
                      <>
                        {paragraph.slice(0, splitPoint)}
                        <br />
                        {paragraph.slice(splitPoint)}
                      </>
                    ) : paragraph}
                  </article>
                )
              })}
            </div>

            <div className="card2-decoration"></div>

            <div className="corner-ribbon top-left">
              <svg className="w-14 h-14 absolute -top-4 -left-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" aria-hidden="true">
                <circle cx="32" cy="32" r="26" fill="#7d161e" />
                <circle cx="32" cy="32" r="21" fill="none" stroke="#a3262f" strokeWidth="2" />
                <path fill="#f3ead6" d="M32 44s-11-6.6-11-15a6.2 6.2 0 0 1 11-3.9A6.2 6.2 0 0 1 43 29c0 8.4-11 15-11 15z" />
              </svg>
            </div>
            <div className="corner-ribbon bottom-right"></div>
            <div className="confetti-dots"></div>

            <p className="signature">
              {bigLetter.signature}
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default BookCanvas
