import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet';
import Header from '../components/header/header.jsx';
import Navi from '../components/nav/nav.jsx';
import Preload from '../components/preload/preload.jsx';
import Skill from '../components/skills/skill.jsx';
import Experience from '../components/experience/Experience.jsx';
import Banner from '../components/banner/Banner.jsx';
import Certification from '../components/certification/Certification.jsx';
import MultipleItems from '../components/myprojects/myprojects.jsx';
import Footer from '../components/footer/footer.jsx';
import CustomCursor from '../components/CustomCursor/CustomCursor.jsx';

function PortfolioPage() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    setTimeout(() => {
      setIsLoading(false);
    }, 0);
  });

  return (
    <div>
      <Helmet>
        <title>Nidhi Parab</title>
      </Helmet>
      {isLoading ? (
        <Preload />
      ) : (
        <div>
          <CustomCursor />
          <Navi />
          <Header />
          <Banner />
          <Skill />
          <MultipleItems />
          <Experience />
          <Certification />
          <Footer />
        </div>
      )}
    </div>
  );
}

export default PortfolioPage;
