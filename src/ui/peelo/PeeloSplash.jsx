import { useState } from 'react'
import { PEELO_VIDEO_SRC } from '../../config/sceneVideos'
import { FASCINO_LOGO_SRC, PEELO_POSTER_SRC } from '../../config/assets'
import './peelo-splash.css'

export default function PeeloSplash({ onStart, onWorkWithRakhi }) {
  const [watchOpen, setWatchOpen] = useState(false)

  return (
    <div className="peelo-splash">
      <img
        className="peelo-splash__poster"
        src={PEELO_POSTER_SRC}
        alt="Peelo Peelo Aur Jee Lo Jee Lo — Featuring Rakhi Sawant and Ritesh Kumar"
      />
      <div className="peelo-splash__shade" aria-hidden />

      <div className="peelo-splash__bottom">
        <p className="peelo-splash__powered">Powered by FascinoAI</p>

        <div className="peelo-splash__logo-wrap">
          <span className="peelo-splash__logo-ring peelo-splash__logo-ring--1" aria-hidden />
          <span className="peelo-splash__logo-ring peelo-splash__logo-ring--2" aria-hidden />
          <span className="peelo-splash__logo-ring peelo-splash__logo-ring--3" aria-hidden />
          <button
            type="button"
            className="peelo-splash__logo-btn"
            onClick={onStart}
            aria-label="Tap logo to start AR experience"
          >
            <img src={FASCINO_LOGO_SRC} alt="Fascino" className="peelo-splash__logo-img" />
          </button>
        </div>

        <p className="peelo-splash__tap-hint">
          Tap logo to <span className="peelo-splash__tap-highlight">start</span>
        </p>

        <nav className="peelo-splash__quick-nav" aria-label="Quick actions">
          <button
            type="button"
            className="peelo-splash__quick-btn"
            onClick={() => setWatchOpen(true)}
            aria-label="Watch video"
          >
            <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden>
              <path d="M8 5v14l11-7L8 5z" />
            </svg>
            Watch
          </button>
          <button
            type="button"
            className="peelo-splash__quick-btn"
            onClick={() => onWorkWithRakhi?.()}
            aria-label="Work with Rakhi"
          >
            <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden>
              <path d="M12 2l2.4 7.4H22l-6 4.4 2.3 7L12 16.9 5.7 20.8 8 13.8 2 9.4h7.6L12 2z" />
            </svg>
            Work with Rakhi
          </button>
        </nav>
      </div>

      {watchOpen && (
        <div className="peelo-splash__watch-overlay" role="dialog" aria-label="Watch video">
          <video className="peelo-splash__watch-video" src={PEELO_VIDEO_SRC} controls autoPlay playsInline />
          <button type="button" className="peelo-splash__watch-close" onClick={() => setWatchOpen(false)}>
            Close
          </button>
        </div>
      )}
    </div>
  )
}
