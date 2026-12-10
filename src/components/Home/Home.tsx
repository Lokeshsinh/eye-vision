
import Banner from './Banner/Banner';
import WhyChoose from './WhyChoose/WhyChoose';
import ProductionPhases from '../product/ProductionPhases';
import ProductAdvantages from '../product/ProductAdvantages';


function Home() {
    return (
        <>
            <Banner />
            <ProductionPhases />
            <WhyChoose />
            <ProductAdvantages />
        </>
    );
}

export default Home;