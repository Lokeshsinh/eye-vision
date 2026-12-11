
import Banner from './Banner/Banner';
import WhyChoose from './WhyChoose/WhyChoose';
import ProductionPhases from '../product/ProductionPhases';
import ProductAdvantages from '../product/ProductAdvantages';
import Technology from '../about/Technology';
import Founded from '../Founded/Founded';
import EyeCapture from '../about/EyeCapture';
import PhaseComparison from '../Comparison/PhaseComparison';
import Responsible from '../Response/Responsible';
// import EyeImage from '../about/EyeImage';


function Home() {
    return (
        <>
            <Banner />
            <Technology />
            <ProductionPhases />
            <WhyChoose />
            <Founded />
            <ProductAdvantages />
            {/* <EyeImage /> */}
            <EyeCapture />
            <PhaseComparison />
            <Responsible />

        </>
    );
}

export default Home;