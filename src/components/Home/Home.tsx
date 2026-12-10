
import Banner from './Banner/Banner';
import WhyChoose from './WhyChoose/WhyChoose';
import ProductionPhases from '../product/ProductionPhases';
import ProductAdvantages from '../product/ProductAdvantages';
import Technology from '../about/Technology';


function Home() {
    return (
        <>
            <Banner />
            <Technology />
            <ProductionPhases />
            <WhyChoose />
            <ProductAdvantages />
        </>
    );
}

export default Home;