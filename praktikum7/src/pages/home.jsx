import React from 'react';
import { HeroSection } from '../componens/herosection';
import { Content } from '../componens/content';
import { Jadwal } from '../componens/jadwal';
import { Showcase } from '../componens/showcase';
import { Testi } from '../componens/testi';

const HomePage = () => {
  return (
    <>
      <HeroSection />
      <Content />
      <Jadwal />
      <Showcase />
      <Testi />
    </>
  );
};

export default HomePage;