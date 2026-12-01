import { Link } from 'react-router-dom'
import Header from '../Components/Header'
import { useDispatch, useSelector } from 'react-redux'
import { clearCart, decreaseQuantity, increaseQuantity, removeFromCart } from '../redux/slices/cartSlice'
import Swal from 'sweetalert2'

function Cart() {
  const dispatch = useDispatch()
  const cart = useSelector(state => state.cartReducer)
  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0)
  const checkout = async () => {
    const result = await Swal.fire({
      title: 'Demo order confirmed!',
      html: `Your order total is <strong>$${total.toFixed(2)}</strong>.<br><small>This demo does not process a real payment.</small>`,
      icon: 'success',
      confirmButtonText: 'Continue shopping'
    })

    if (result.isConfirmed) dispatch(clearCart())
  }
  return (
    <>
      <Header/>
      <div className='container my-5'>
        <h1 className='pt-5 text-primary fw-bold'>My Cart</h1>
        {cart.length === 0 ? (
          <div className='text-center py-5'>
            <h3>Your cart is empty</h3>
            <Link to="/" className='btn btn-primary mt-3'>Explore electronics</Link>
          </div>
        ) : (
        <div className='row'>
          <div className="col-lg-8 border shadow rounded">
            <div className='table-responsive'>
            <table className='table align-middle mb-0'>
              <thead>
                <tr>
                  <th>#</th>
                  <th>Product</th>
                  <th>Image</th>
                  <th>Quantity</th>
                  <th>Price</th>
                  <th>...</th>
                </tr>
              </thead>
              <tbody>
                {cart.map((item, index) => (
                <tr key={item.id}>
                  <td>{index + 1}</td>
                  <td>{item.title}</td>
                  <td><img height={"50px"} width={"50px"} src={item.thumbnail} alt={item.title} /></td>
                  <td>
                    <div className='d-flex'>
                      <button aria-label={`Decrease ${item.title} quantity`} onClick={() => dispatch(decreaseQuantity(item.id))} className='btn fs-5'>-</button>
                      <input aria-label={`${item.title} quantity`} style={{width:"50px"}} value={item.quantity} type="text" className='form-control' readOnly/>
                      <button aria-label={`Increase ${item.title} quantity`} onClick={() => dispatch(increaseQuantity(item.id))} className='btn fs-5'>+</button>
                    </div>
                  </td>
                  <td>$ {(item.price * item.quantity).toFixed(2)}</td>
                  <td><button aria-label={`Remove ${item.title} from cart`} onClick={() => dispatch(removeFromCart(item.id))} className='btn text-danger fw-bold'>Remove</button></td>
                </tr>
                ))}
              </tbody>
            </table>
            </div>
            <div className='float-end p-3'>
              <button onClick={() => dispatch(clearCart())} className='btn btn-danger'>EMPTY CART</button>
              <Link to={"/"} className='btn btn-info ms-3'>SHOP MORE</Link>
            </div>
          </div>
          <div className="col-lg-4">
            <div className='border shadow p-5 rounded text-center'>
              <h3>Total Amount : <span className='text-danger'> $ {total.toFixed(2)}</span></h3>
              <hr />
              <button onClick={checkout} className='btn btn-success w-75'>CHECKOUT</button>
  
            </div>
          </div>
        </div>
        )}
      </div>
    </>
  )
}
export default Cart
