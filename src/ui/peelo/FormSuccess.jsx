import './peelo-ar.css'

export default function FormSuccess({ onContinue }) {
  return (
    <div className="peelo-success">
      <div className="peelo-success__check" aria-hidden>
        ✓
      </div>
      <h2>Thank You!</h2>
      <p>Your form has been submitted successfully. Our team will contact you soon.</p>
      <button type="button" className="peelo-success__btn" onClick={onContinue}>
        Back to Experience
      </button>
    </div>
  )
}
