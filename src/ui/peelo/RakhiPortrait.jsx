import { useState } from 'react'
import { RAKHI_PORTRAIT_SRC } from '../../config/assets'

/** Rakhi promo photo — public URL with img fallback so it never shows broken icon */
export default function RakhiPortrait({ className }) {
  const [failed, setFailed] = useState(false)

  if (failed) {
    return (
      <div
        className={className}
        style={{ backgroundImage: `url('${RAKHI_PORTRAIT_SRC}')` }}
        role="img"
        aria-label="Rakhi Sawant"
      />
    )
  }

  return (
    <img
      className={className}
      src={RAKHI_PORTRAIT_SRC}
      alt=""
      width={128}
      height={148}
      loading="eager"
      decoding="sync"
      onError={() => setFailed(true)}
    />
  )
}
