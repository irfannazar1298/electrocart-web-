import { useEffect, useState } from 'react'
import Card from 'react-bootstrap/Card';
import { useDispatch, useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import { getAllProducts } from '../redux/slices/productSlice';
import Header from '../Components/Header'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faBackward, faForward } from '@fortawesome/free-solid-svg-icons';
import { addToCart } from '../redux/slices/cartSlice';

function Products() {

  const {loading, status, error, allProducts} = useSelector(state=>state.productReducer)
  const dispatch = useDispatch()

  //pagination simple logic
  const [currentPage,setCurrentPage] = useState(1)
  const productPerPage = 8
  const totalPages = Math.ceil(allProducts.length / productPerPage)
  const page = Math.min(currentPage, Math.max(totalPages, 1))
  const currentPageLastIndex = page * productPerPage
  const currentPageFirstIndex = currentPageLastIndex - productPerPage
  const visibleProductArray = allProducts?.slice(currentPageFirstIndex,currentPageLastIndex)
  const navigateNextPage = () =>{
    page < totalPages && setCurrentPage(page + 1)
  }
  const navigatePrevPage = () =>{
    page > 1 && setCurrentPage(page - 1)
  }
  

  useEffect(()=>{
    if (status === 'idle') dispatch(getAllProducts())
  },[dispatch, status])

  return (
    <>
      <Header insideProduct/>
      <div className='container py-4'>
      <div className='electronics-hero rounded-4 p-4 p-lg-5 mb-4'>
        <span className='badge text-bg-warning mb-3'>NEW TECHNOLOGY</span>
        <h1 className='display-5 fw-bold mb-3'>Power up your everyday</h1>
        <p className='lead mb-0'>Shop smartphones, laptops, tablets and mobile accessories.</p>
      </div>
      {loading ? (
        <div className='text-center py-5 fw-bolder' role='status'>Loading electronics...</div>
      ) : error ? (
        <div className='alert alert-danger mt-4' role='alert'>
          <p className='mb-2'>Products could not be loaded: {error}</p>
          <button onClick={() => dispatch(getAllProducts())} className='btn btn-outline-danger'>Try again</button>
        </div>
      ) : (
        <>
        <div className="row pt-3">
      {/* Duplicate coulumn according to products */}
      {allProducts.length > 0 ? (
        visibleProductArray.map(product=>(
  
        
      <div key={product?.id} className="col-sm-6 col-md-4 col-lg-3 mb-4">
  
      {/* Cards */}
      <Card className='product-card shadow-sm p-2 h-100'>
        <Card.Img loading='lazy' style={{height:"250px"}} variant="top" src={product?.thumbnail} alt={product?.title} />
        <Card.Body className='text-center'>
          <Card.Title className='fs-6'>{product?.title}</Card.Title>
          <p className='fw-bold text-primary mb-3'>$ {product?.price}</p>
          <div className='d-flex gap-2 justify-content-center'>
            <Link to={`/products/${product?.id}`} className='btn btn-outline-dark btn-sm'>Details</Link>
            <button onClick={() => dispatch(addToCart(product))} className='btn btn-primary btn-sm'>Add to cart</button>
          </div>
          
              
        </Card.Body>
      </Card>
      </div>
        ))
      ) : (
        <div className='col-12 text-center fw-bolder py-5'>No products found. Try another search.</div>
      )}
      </div>
      {totalPages > 1 && (
        <div className='text-center my-4 fs-5 fw-bolder'>
          <button onClick={navigatePrevPage} disabled={page === 1} aria-label='Previous page' className='btn'><FontAwesomeIcon icon={faBackward}/></button>
          {page} of {totalPages}
          <button onClick={navigateNextPage} disabled={page === totalPages} aria-label='Next page' className='btn'><FontAwesomeIcon icon={faForward}/></button>
        </div>
      )}
      </>
      )}
      </div>
    </>
  )
}

export default Products
