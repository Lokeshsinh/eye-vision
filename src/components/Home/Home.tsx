import React from 'react'
import Banner from './Banner/Banner';
import WhyChoose from './WhyChoose/WhyChoose';
import ProductionPhases from '../product/ProductionPhases';


function Home() {
    return (
        <>
            <Banner />
            <ProductionPhases />
            <WhyChoose />
        </>
    );
}

export default Home;