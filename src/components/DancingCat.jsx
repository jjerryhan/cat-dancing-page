import { useState } from 'react'
import CatSVG from './CatSVG'
import '../styles/animations.css'

function DancingCat() {
  const [isAnimating, setIsAnimating] = useState(true)

  const toggleAnimation = () => {
    setIsAnimating(!isAnimating)
  }

  return (
    <div className="dancing-cat-container">
      <div className={`cat-wrapper ${isAnimating ? 'dancing' : 'paused'}`}>
        <div className="cat-image">
          <CatSVG />
        </div>
      </div>

      <div className="controls">
        <button
          onClick={toggleAnimation}
          className="control-button"
          aria-label={isAnimating ? 'Pause animation' : 'Start animation'}
        >
          {isAnimating ? 'Pause Dance' : 'Start Dance'}
        </button>
      </div>
    </div>
  )
}

export default DancingCat
