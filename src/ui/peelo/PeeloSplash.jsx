import { FASCINO_LOGO_SRC, PEELO_POSTER_SRC } from '../../config/assets'
import './peelo-splash.css'

export default function PeeloSplash({ onStart }) {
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
      </div>
    </div>
  )
}
