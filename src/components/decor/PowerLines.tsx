import photo from '../../../image/bg.webp';
import { useOnScreen } from '@/hooks/useOnScreen';
import { Comet } from './Comet';

/** The conductors in the photo, traced in its own 1672×941 pixel space. */
const LINES = [
  'M624 304Q690 385 800 453L863 488Q905 540 950 557L992 582Q1025 615 1062 633L1106 660Q1250 675 1424 582',
  'M628 410Q690 468 778 493L864 543Q900 574 940 583L992 616Q1030 640 1064 655',
  'M630 512Q690 563 778 576L866 599Q900 630 940 636L992 652Q1025 672 1060 678',
];

/**
 * Power station, transmission line and homes, with current running down the
 * photo's real cables. Photo and drawing are cropped the same way ("cover",
 * centred), so the pulses stay on the cables at every screen size.
 */
export function PowerLines() {
  const [ref, onScreen] = useOnScreen<HTMLDivElement>();
  return (
    <div ref={ref} aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
      <div className="hero-drift absolute inset-0">
        <img src={photo} alt="" width={1672} height={941} className="absolute inset-0 h-full w-full object-cover" />
        <div className="hero-shade absolute inset-0" />
        <svg viewBox="0 0 1672 941" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full">
          {LINES.map((d, i) => <Comet key={d} d={d} color="#FFB45C" width={2.2} duration={i === 0 ? 6 : 4.6} delay={1 + i * 1.5} paused={!onScreen} />)}
        </svg>
      </div>
    </div>
  );
}
