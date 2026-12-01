import { faStar } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import Header from '../Components/Header'
import { useEffect } from 'react'
import { useParams } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { addToCart } from '../redux/slices/cartSlice'
import { addToWishlist } from '../redux/slices/wishlistSlice'
import { getAllProducts } from '../redux/slices/productSlice'
import { Link } from 'react-router-dom'

function View() {

  const { id } = useParams()
  const dispatch = useDispatch()
  const { dummyAllProducts, loading, status, error } = useSelector(state => state.productReducer)
  const product = dummyAllProducts.find(item => item.id === Number(id))
  const reviews = product?.reviews || []

  useEffect(() => {
    if (status === 'idle') dispatch(getAllProducts())
  }, [dispatch, status])
  

  return (
   <>
      <Header/>
      <div className='container my-5 pt-5'>
       {loading ? (
         <div className='text-center py-5' role='status'>Loading product...</div>
       ) : error ? (
         <div className='alert alert-danger' role='alert'>
           <p>Product details could not be loaded: {error}</p>
           <button onClick={() => dispatch(getAllProducts())} className='btn btn-outline-danger'>Try again</button>
         </div>
       ) : !product ? (
         <div className='text-center py-5'>
           <h2>Product not found</h2>
           <Link to='/' className='btn btn-primary mt-3'>Back to products</Link>
         </div>
       ) : (
       <div className='row align-items-center product-detail'>
        <div className='col-lg-6 text-center'>
          <img className='img-fluid rounded shadow-sm p-4 bg-white' src={product?.thumbnail} alt={product?.title} />
          <div className='d-flex justify-content-evenly mt-5'>
            <button onClick={() => dispatch(addToWishlist(product))} className='btn btn-outline-danger'>Add to wishlist</button>
            <button onClick={() => dispatch(addToCart(product))} className='btn btn-primary'>Add to cart</button>
  
          </div>
        </div>
        <div className='col-lg-6'>
          <h3 className='fw-bold'>{product?.title}</h3>
          <h2 className='fw-bold text-primary'>$ {product?.price}</h2>
          <h5 className='fw-bold'>Brand: {product?.brand || 'ElectroCart'}</h5>
          <p className='fs-5'>{product?.description}</p>
          <h5 className='fw-bold'>Client Reviews</h5>
          {reviews.slice(0, 2).map((review, index) => (
            <div key={index} className='border rounded p-3 shadow-sm my-3'>
              <p><span className='fw-bolder'>{review.reviewerName || 'Customer'}:</span> {review.comment}</p>
              <p className='mb-0'>Rating: {review.rating} <FontAwesomeIcon icon={faStar} className='text-warning'/></p>
            </div>
          ))}
          </div>
        </div> 
       )}
      </div>
   </>
  )
}

export default View
