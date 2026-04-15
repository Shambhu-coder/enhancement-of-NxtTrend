import {Component} from 'react'
import {Link} from 'react-router-dom'
import Header from '../Header'
import CartItem from '../CartItem'
import PaymentPopup from '../PaymentPopup'
import CartContext from '../../context/CartContext'
import './index.css'

class Cart extends Component {
  static contextType = CartContext

  renderEmptyCart = () => (
    <div className="cart-empty-view-container">
      <img
        src="https://assets.ccbp.in/frontend/react-js/nxt-trendz-empty-cart-img.png"
        alt="cart empty"
        className="cart-empty-img"
      />
      <h1 className="cart-empty-heading">Your Cart Is Empty</h1>
      <Link to="/products">
        <button type="button" className="shop-now-btn">
          Shop Now
        </button>
      </Link>
    </div>
  )

  renderCartItems = () => {
    const {cartList, removeAllCartItems} = this.context
    const totalPrice = cartList.reduce((acc, item) => acc + item.price * item.quantity, 0)
    const totalItems = cartList.length

    return (
      <div className="cart-content-container">
        <div className="cart-header-row">
          <h1 className="cart-heading">My Cart</h1>
          <button type="button" className="remove-all-btn" onClick={removeAllCartItems}>
            Remove All
          </button>
        </div>
        <ul className="cart-list">
          {cartList.map(item => (
            <CartItem key={item.id} cartItemDetails={item} />
          ))}
        </ul>
        <div className="cart-order-total-container">
          <h1 className="order-total-label">Order Total</h1>
          <h1 className="order-total-amount">Rs {totalPrice}/-</h1>
        </div>
        <p className="cart-items-count">
          <span>{totalItems}</span> Items in cart
        </p>
        <PaymentPopup itemsCount={totalItems} totalPrice={totalPrice} />
      </div>
    )
  }

  render() {
    const {cartList} = this.context
    const isEmpty = cartList.length === 0

    return (
      <>
        <Header />
        <div className="cart-page-container">
          {isEmpty ? this.renderEmptyCart() : this.renderCartItems()}
        </div>
      </>
    )
  }
}

export default Cart