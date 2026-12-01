import { faCartPlus, faHeartCircleXmark } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { Card } from 'react-bootstrap'
import Header from '../Components/Header'
import { useDispatch, useSelector } from 'react-redux'
import { removeFromWishlist } from '../redux/slices/wishlistSlice'
import { addToCart } from '../redux/slices/cartSlice'


function Wishlist() {
  const dispatch = useDispatch()
  const wishlist = useSelector(state => state.wishlistReducer)
  return (
    <>
      <Header/>
     
       <div className='container my-5'>
        <h1 className='pt-5 text-primary fw-bold'>My Wishlist</h1>
        {wishlist.length === 0 ? (
          <div className='text-center py-5'><h3>Your wishlist is empty</h3></div>
        ) : (
         <div className="row pt-5">
      {/* Duplicate coulumn according to products */}
      {wishlist.map(product => (
      <div key={product.id} className="col-sm-6 col-md-4 col-lg-3 mb-4">
  
      {/* Cards */}
      <Card className='shadow p-2 h-100'>
        <Card.Img style={{height:"250px"}} variant="top" src={product.thumbnail}
    alt={product.title} />
        <Card.Body className='text-center'>
          <Card.Title>{product.title}</Card.Title>
          <p className='fw-bold text-primary'>$ {product.price}</p>
          <div className='d-flex justify-content-evenly'>
            <button onClick={() => dispatch(removeFromWishlist(product.id))} className='btn text-danger fs-4'><FontAwesomeIcon icon = {faHeartCircleXmark}/></button>
            <button onClick={() => dispatch(addToCart(product))} className='btn text-success fs-4'><FontAwesomeIcon icon = {faCartPlus}/></button>
          </div>
          </Card.Body>
          </Card>
          </div>
      ))}
           </div>
        )}
        </div> 
    </>
  )
}

export default Wishlist
