export default function Stepper({ steps, currentStep }) {
  // steps: array of strings e.g. ['Shipping','Payment','Confirm']
  // currentStep: 0-indexed
  return (
    <div className="stepper">
      {steps.map((label, i) => {
        const isDone = i < currentStep
        const isActive = i === currentStep
        return (
          <div key={label} style={{ display:'flex', alignItems:'center' }}>
            <div className="step-item">
              <div className={`step-circle ${isDone ? 'done' : isActive ? 'active' : ''}`}>
                {isDone ? <i className="fa-solid fa-check" style={{ fontSize:'0.65rem' }}></i> : i + 1}
              </div>
              <span className={`step-label ${isDone ? 'done' : isActive ? 'active' : ''}`}>{label}</span>
            </div>
            {i < steps.length - 1 && (
              <div className={`step-line ${isDone ? 'done' : ''}`}></div>
            )}
          </div>
        )
      })}
    </div>
  )
}
