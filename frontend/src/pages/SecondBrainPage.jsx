import React from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet';
import { Container, Row, Col } from 'react-bootstrap';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faArrowRight } from '@fortawesome/free-solid-svg-icons';
import Navi from '../components/nav/nav.jsx';
import Footer from '../components/footer/footer.jsx';
import CustomCursor from '../components/CustomCursor/CustomCursor.jsx';
import SecondBrainTabs from '../components/second-brain/SecondBrainTabs';
import '../components/second-brain/second-brain.css';

function SecondBrainPage() {
  return (
    <div>
      <Helmet>
        <title>second brain | nidhi parab</title>
      </Helmet>
      <CustomCursor />
      <Navi alwaysVisible brandHref="/" />
      <div className="second-brain-page">
        <Container>
          <Row className="second-brain-header">
            <Col>
              <Link to="/" className="second-brain-back">
                back to portfolio
                <FontAwesomeIcon className="rotatedarrow" icon={faArrowRight} />
              </Link>
              <h1>second brain.</h1>
              <p>what i read, concepts that shape me, and what i watch.</p>
            </Col>
          </Row>
          <SecondBrainTabs />
        </Container>
      </div>
      <Footer />
    </div>
  );
}

export default SecondBrainPage;
