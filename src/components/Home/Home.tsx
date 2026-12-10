
import Banner from './Banner/Banner';
import WhyChoose from './WhyChoose/WhyChoose';
import ProductionPhases from '../product/ProductionPhases';
import ProductAdvantages from '../product/ProductAdvantages';
import Technology from '../about/Technology';
import Founded from '../Founded/Founded';


function Home() {
    return (
        <>
            <Banner />
            <Technology />
            <ProductionPhases />
            <WhyChoose />
            <Founded />
            <ProductAdvantages />
        </>
    );
}

export default Home;