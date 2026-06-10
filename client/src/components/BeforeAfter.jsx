import { useState } from 'react';
import { beforeAfter } from '../data/data';
import SectionHeading from './SectionHeading';

const BeforeAfter = () => {
  const [sliderPos, setSliderPos] = useState(50);

  return (
    <section className="section transformation-section">
      <div className="container narrow">
        <SectionHeading title="Hair Transformations" />
        <div className="before-after">
          <img src={beforeAfter.after} alt="After haircut transformation" />
          <div className="before-layer" style={{ width: `${sliderPos}%` }}>
            <img src={beforeAfter.before} alt="Before haircut transformation" />
          </div>
          <div className="divider" style={{ left: `${sliderPos}%` }} />
          <input
            type="range"
            min="0"
            max="100"
            value={sliderPos}
            onChange={(event) => setSliderPos(event.target.value)}
            aria-label="Before and after comparison"
          />
        </div>
        <p className="hint">Drag to compare before and after styling.</p>
      </div>
    </section>
  );
};

export default BeforeAfter;
