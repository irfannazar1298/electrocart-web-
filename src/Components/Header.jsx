import { faCartPlus, faHeart, faTruckFast } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { Badge } from 'react-bootstrap';
import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import { useDispatch, useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import { searchProduct } from '../redux/slices/productSlice';

function Header({insideProduct}) {
  const dispatch = useDispatch()
  const searchQuery = useSelector(state => state.productReducer.searchQuery)
  const wishlistCount = useSelector(state => state.wishlistReducer.length)
  const cartCount = useSelector(state => state.cartReducer.reduce((total, item) => total + item.quantity, 0))
  return (
    <Navbar expand="lg" className="electro-navbar fixed-top" variant="dark">
      <Container>
        <Navbar.Brand><Link to={"/"} className='text-light text-decoration-none fw-bold'><FontAwesomeIcon icon={faTruckFast} /> ElectroCart</Link></Navbar.Brand>
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="ms-auto">
            { insideProduct && <Nav.Item>
              <input value={searchQuery} onChange={e=>dispatch(searchProduct(e.target.value))} type="search" className='form-control search-input' placeholder='Search electronics' aria-label='Search electronics' />
            </Nav.Item>}
            <Link to={"/wishlist"} className='header-link text-light text-decoration-none fw-bold'> <FontAwesomeIcon icon = {faHeart} className='header-icon wishlist-icon'/>Wishlist <Badge pill bg="light" text="dark">{wishlistCount}</Badge> </Link>
            <Link to={"/cart"} className='header-link text-light text-decoration-none fw-bold'> <FontAwesomeIcon icon = {faCartPlus} className='header-icon cart-icon'/>Cart <Badge pill bg="light" text="dark">{cartCount}</Badge> </Link>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  )
}

export default Header
