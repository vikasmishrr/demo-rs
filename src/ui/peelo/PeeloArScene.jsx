import { useCallback, useEffect, useRef, useState } from 'react'
import { PEELO_VIDEO_SRC } from '../../config/sceneVideos'
import { PEELO_POSTER_SRC } from '../../config/assets'
import RakhiPortrait from './RakhiPortrait'
import './peelo-ar-scene.css'

const SONG_TITLE = 'Peelo Peelo Aur Jee Lo Jee Lo'
const ARTIST = 'Rakhi Sawant Ft. Ritesh Kumar'

function formatTime(sec) {
  if (!Number.isFinite(sec)) return '0:00'
  const m = Math.floor(sec / 60)
  const s = Math.floor(sec % 60)
  return `${m}:${s.toString().padStart(2, '0')}`
}

function IconMusic() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M12 3v10.55A4 4 0 1 0 14 17V7h4V3h-6z" />
    </svg>
  )
}

function IconStar() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M12 2l2.4 7.4H22l-6 4.4 2.3 7L12 16.9 5.7 20.8 8 13.8 2 9.4h7.6L12 2z" />
    </svg>
  )
}

function IconPeople() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M16 11c1.66 0 3-1.34 3-3s-1.34-3-3-3-3 1.34-3 3 1.34 3 3 3zm-8 0c1.66 0 3-1.34 3-3S9.66 5 8 5 5 6.34 5 8s1.34 3 3 3zm0 2c-2.33 0-7 1.17-7 3.5V19h14v-2.5C15 14.17 10.33 13 8 13zm8 0c-.29 0-.62.02-.97.05 1.16.84 1.97 1.97 1.97 3.45V19h6v-2.5c0-2.33-4.67-3.5-7-3.5z" />
    </svg>
  )
}

function IconShare() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M18 16.08c-.76 0-1.44.3-1.96.77L8.91 12.7c.05-.23.09-.46.09-.7s-.04-.47-.09-.7l7.05-4.11A2.99 2.99 0 0 0 18 6.5 3 3 0 1 0 15 3.5a3 3 0 0 0 .09.7L8.04 8.31A2.99 2.99 0 0 0 6 7.5 3 3 0 1 0 3 10.5a3 3 0 0 0 3 3c.76 0 1.44-.3 1.96-.77l7.05 4.13c-.05.23-.09.46-.09.7a3 3 0 1 0 3 3 3 3 0 0 0 3-3 3 3 0 0 0-3-3z" />
    </svg>
  )
}

export default function PeeloArScene({ visible = true, onOpenForm }) {
  const videoRef = useRef(null)
  const [playing, setPlaying] = useState(false)
  const [currentTime, setCurrentTime] = useState(0)
  const [duration, setDuration] = useState(0)
  const [infoOpen, setInfoOpen] = useState(false)
  const [btsOpen, setBtsOpen] = useState(false)

  const togglePlay = useCallback(() => {
    const v = videoRef.current
    if (!v) return
    if (v.paused) {
      v.play().then(() => setPlaying(true)).catch(() => {})
    } else {
      v.pause()
      setPlaying(false)
    }
  }, [])

  useEffect(() => {
    if (!visible) return
    const v = videoRef.current
    if (!v) return
    const start = () => {
      v.play().then(() => setPlaying(true)).catch(() => {})
    }
    if (v.readyState >= 2) start()
    else v.addEventListener('loadeddata', start, { once: true })
  }, [visible])

  const onTimeUpdate = () => {
    const v = videoRef.current
    if (!v) return
    setCurrentTime(v.currentTime)
    if (v.duration && Number.isFinite(v.duration)) setDuration(v.duration)
  }

  const seekTo = (pct) => {
    const v = videoRef.current
    if (!v || !v.duration) return
    v.currentTime = (pct / 100) * v.duration
  }

  const requestFullscreen = () => {
    const v = videoRef.current
    if (!v) return
    const fn = v.requestFullscreen || v.webkitRequestFullscreen
    fn?.call(v).catch(() => {})
  }

  const handleShare = async () => {
    const url = window.location.href
    try {
      if (navigator.share) {
        await navigator.share({ title: SONG_TITLE, text: ARTIST, url })
      } else {
        await navigator.clipboard.writeText(url)
        alert('Link copied to clipboard')
      }
    } catch {
      /* cancelled */
    }
  }

  const progressPct = duration > 0 ? (currentTime / duration) * 100 : 0

  if (!visible) return null

  return (
    <div className="peelo-scene-ui">
      <header className="peelo-scene-ui__header">
        <div className="peelo-scene-ui__papa-logo">
          <span className="peelo-scene-ui__papa-wing" aria-hidden>
            P
          </span>
          <span className="peelo-scene-ui__papa-text">PAPA ENTERTAINMENT</span>
        </div>
        <div className="peelo-scene-ui__desi-badge">DESI TADKA MUSIC</div>
      </header>

      <div className="peelo-scene-ui__body">
        <div className="peelo-scene-ui__player peelo-neon-box">
          <video
            ref={videoRef}
            className="peelo-scene-ui__video"
            src={PEELO_VIDEO_SRC}
            poster={PEELO_POSTER_SRC}
            playsInline
            onTimeUpdate={onTimeUpdate}
            onLoadedMetadata={() => {
              if (videoRef.current?.duration) setDuration(videoRef.current.duration)
            }}
            onEnded={() => setPlaying(false)}
            onClick={togglePlay}
          />
          <button
            type="button"
            className="peelo-scene-ui__expand"
            onClick={requestFullscreen}
            aria-label="Expand video"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7" />
            </svg>
          </button>
          <div className="peelo-scene-ui__player-bar">
            <button type="button" className="peelo-scene-ui__play-sm" onClick={togglePlay} aria-label={playing ? 'Pause' : 'Play'}>
              {playing ? '⏸' : '▶'}
            </button>
            <span className="peelo-scene-ui__time">{formatTime(currentTime)}</span>
            <div
              className="peelo-scene-ui__progress"
              role="slider"
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={Math.round(progressPct)}
              onClick={(e) => {
                const rect = e.currentTarget.getBoundingClientRect()
                seekTo(((e.clientX - rect.left) / rect.width) * 100)
              }}
              onKeyDown={() => {}}
            >
              <div className="peelo-scene-ui__progress-fill" style={{ width: `${progressPct}%` }} />
            </div>
            <span className="peelo-scene-ui__time">{formatTime(duration)}</span>
            <button type="button" className="peelo-scene-ui__fs-sm" onClick={requestFullscreen} aria-label="Fullscreen">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M8 3H5a2 2 0 0 0-2 2v3m18 0V5a2 2 0 0 0-2-2h-3m0 18h3a2 2 0 0 0 2-2v-3M3 16v3a2 2 0 0 0 2 2h3" />
              </svg>
            </button>
          </div>
        </div>

        <div className="peelo-scene-ui__meta peelo-glass">
          <div className="peelo-scene-ui__meta-text">
            <p className="peelo-scene-ui__song-title">{SONG_TITLE}</p>
            <p className="peelo-scene-ui__artist">{ARTIST}</p>
          </div>
          <button type="button" className="peelo-scene-ui__watch-btn" onClick={requestFullscreen}>
            Watch Full Video
            <span aria-hidden>›</span>
          </button>
        </div>

        <div className="peelo-scene-ui__grid">
          {[
            { id: 'info', label: 'Song Info', Icon: IconMusic, action: () => setInfoOpen(true) },
            { id: 'bts', label: 'Behind The Scenes', Icon: IconStar, action: () => setBtsOpen(true) },
            { id: 'work', label: 'Work With Rakhi', Icon: IconPeople, action: () => onOpenForm?.() },
            { id: 'share', label: 'Share', Icon: IconShare, action: handleShare },
          ].map(({ id, label, Icon, action }) => (
            <button key={id} type="button" className="peelo-scene-ui__grid-btn peelo-neon-box" onClick={action}>
              <Icon />
              <span>{label}</span>
            </button>
          ))}
        </div>

        <div className="peelo-scene-ui__promo peelo-neon-box peelo-neon-box--pink">
          <RakhiPortrait className="peelo-scene-ui__promo-img" />
          <div className="peelo-scene-ui__promo-copy">
            <h3>Work With Rakhi Sawant!</h3>
            <p>Fill the form and get a chance to be part of our next music project.</p>
            <button type="button" className="peelo-scene-ui__form-btn" onClick={() => onOpenForm?.()}>
              Fill Up Form
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
                <path d="M7 17L17 7M17 7H9M17 7v8" />
              </svg>
            </button>
          </div>
        </div>
      </div>

      {infoOpen && (
        <div className="peelo-scene-ui__sheet" role="dialog" aria-label="Song info">
          <div className="peelo-scene-ui__sheet-card peelo-glass">
            <h3>{SONG_TITLE}</h3>
            <p>{ARTIST}</p>
            <p className="peelo-scene-ui__sheet-muted">PAPA Presents · Desi Tadka Music</p>
            <button type="button" className="peelo-scene-ui__sheet-close" onClick={() => setInfoOpen(false)}>
              Close
            </button>
          </div>
        </div>
      )}

      {btsOpen && (
        <div className="peelo-scene-ui__sheet" role="dialog" aria-label="Behind the scenes">
          <div className="peelo-scene-ui__sheet-card peelo-glass">
            <h3>Behind The Scenes</h3>
            <p>Exclusive BTS from the Peelo Peelo music video shoot with Rakhi Sawant &amp; Ritesh Kumar.</p>
            <button type="button" className="peelo-scene-ui__sheet-close" onClick={() => setBtsOpen(false)}>
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
