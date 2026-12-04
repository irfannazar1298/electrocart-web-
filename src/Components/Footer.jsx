import Container from 'react-bootstrap/Container'
import Row from 'react-bootstrap/Row'
import Col from 'react-bootstrap/Col'
import Form from 'react-bootstrap/Form'
import { faTruckFast } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { Link } from 'react-router-dom'


function Footer() {
  return (
    <div>
     
    <footer className="electro-footer text-white py-5">
      <Container>
        <Row className="g-4">
          <Col md={5}>
            <h2><FontAwesomeIcon icon={faTruckFast} /> ElectroCart</h2>
            <p>
              Discover smartphones, laptops, tablets and mobile accessories
              at prices made for everyday life.
            </p>
            <p>Secure checkout. Fast delivery.</p>
            <p>Powered by React and Redux.</p>
          </Col>

          <Col xs={6} md={2}>
            <h2>Links</h2>
            <p><Link className="text-white" to="/">Home</Link></p>
            <p><Link className="text-white" to="/wishlist">Wishlist</Link></p>
            <p><Link className="text-white" to="/cart">Cart</Link></p>
          </Col>

          <Col xs={6} md={2}>
            <h2>Guides</h2>
            <p><a className="text-white" href="https://react.dev/">React</a></p>
            <p><a className="text-white" href="https://react-bootstrap.netlify.app/">React Bootstrap</a></p>
            <p><a className="text-white" href="https://reactrouter.com/">React Router</a></p>
          </Col>

          <Col md={3}>
            <h2>Contact Us</h2>
            <Form.Control type="email" placeholder="Email Here" />
            <div className="d-flex justify-content-between mt-3">
              <a className="text-white" href="https://facebook.com">Facebook</a>
              <a className="text-white" href="https://twitter.com">Twitter</a>
              <a className="text-white" href="https://instagram.com">Instagram</a>
            </div>
          </Col>
        </Row>

        <p className="text-center fw-bold mt-5 mb-0">
          Copyright © 2026 ElectroCart. Built with React Redux.
        </p>
      </Container>
    </footer>
  
    </div>
  )
}

export default Footer
