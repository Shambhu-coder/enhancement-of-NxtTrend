import {Component} from 'react'
import {BsPlusSquare, BsDashSquare} from 'react-icons/bs'
import {AiFillCloseCircle} from 'react-icons/ai'
import CartContext from '../../context/CartContext'
import './index.css'

class CartItem extends Component {
  static contextType = CartContext

  render() {
    const {cartItemDetails} = this.props
    const {id, title, brand, imageUrl, price, quantity} = cartItemDetails
    const {removeCartItem, incrementCartItemQuantity, decrementCartItemQuantity} = this.context

    return (
      <li className="cart-item">
        <img src={imageUrl} alt={title} className="cart-item-img" />
        <div className="cart-item-details">
          <p className="cart-item-title">{title}</p>
          <p className="cart-item-brand">{brand}</p>
          <div className="cart-quantity-container">
            <button
              type="button"
              className="quantity-btn"
              data-testid="minus"
              onClick={() => decrementCartItemQuantity(id)}
            >
              <BsDashSquare color="#52606d" size={20} />
            </button>
            <p className="cart-quantity">{quantity}</p>
            <button
              type="button"
              className="quantity-btn"
              data-testid="plus"
              onClick={() => incrementCartItemQuantity(id)}
            >
              <BsPlusSquare color="#52606d" size={20} />
            </button>
          </div>
          <p className="cart-item-total-price">Rs {price * quantity}/-</p>
        </div>
        <button
          type="button"
          className="remove-btn"
          data-testid="remove"
          onClick={() => removeCartItem(id)}
        >
          <AiFillCloseCircle color="#616e7c" size={24} />
        </button>
      </li>
    )
  }
}

export default CartItem