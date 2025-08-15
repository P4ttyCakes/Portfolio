import React from 'react';
import { Container, Button } from 'react-bootstrap';

const ContactSection = () => {
  return (
    <section id="contact" className="section-dark">
      <Container>
        <h3 className="section-title">Contact</h3>
        <p>Reach out anytime — let's build something great.</p>
        <Button variant="light" href="mailto:you@example.com">Email me</Button>
      </Container>
    </section>
  );
};

export default ContactSection;
