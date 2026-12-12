import PhaseCta from '../cta/PhaseCta';
import PhaseBanner from './PhaseBanner';
import PhaseContent from './PhaseContent';

function Phase() {
    return (<>
        <PhaseBanner />
        <PhaseContent />
        <PhaseCta />
    </>);
}

export default Phase;