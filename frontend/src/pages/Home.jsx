import React from 'react';
import Hero from '../components/layout/Hero';
import Features from '../components/layout/Features';
import PremiumMembership from '../components/layout/PremiumMembership';
import BaseApp from '../components/layout/BaseApp';
import MarketData from '../components/layout/MarketData';
import CryptoBasics from '../components/layout/CryptoBasics';
import CTA from '../components/layout/CTA';
import LegalDisclosure from '../components/layout/LegalDisclosure';

const Home = () => {
    return (
        <>
            <Hero />
            <MarketData />
            <Features />
            <PremiumMembership />
            <BaseApp />
            <CryptoBasics />
            <CTA />
            <LegalDisclosure />
        </>
    );
};

export default Home;
