import {Component} from 'react'
import Popup from 'reactjs-popup'
import 'reactjs-popup/dist/index.css'
import './index.css'

const paymentMethods = [
  {id: 'CARD', label: 'Card', disabled: true},
  {id: 'NET_BANKING', label: 'Net Banking', disabled: true},
  {id: 'UPI', label: 'UPI', disabled: true},
  {id: 'WALLET', label: 'Wallet', disabled: true},
  {id: 'CASH_ON_DELIVERY', label: 'Cash on Delivery', disabled: false},
]

class PaymentPopup extends Component {
  state = {
    selectedPayment: '',
    orderPlaced: false,
  }

  onSelectPayment = event => {
    this.setState({selectedPayment: event.target.value})
  }

  onConfirmOrder = () => {
    this.setState({orderPlaced: true})
  }

  renderOrderSuccess = () => (
    <div className="order-success-container">
      <img
        src="https://assets.ccbp.in/frontend/react-js/nxt-trendz-order-successful-img.png"
        alt="order successful"
        className="order-success-img"
      />
      <p className="order-success-msg">Your order has been placed successfully</p>
    </div>
  )

  renderPaymentContent = (itemsCount, totalPrice) => {
    const {selectedPayment} = this.state
    const isCODSelected = selectedPayment === 'CASH_ON_DELIVERY'

    return (
      <div className="payment-content">
        <h2 className="payment-title">Complete Your Payment</h2>

        <div className="order-summary-section">
          <h3 className="section-heading">Order Summary</h3>
          <div className="summary-row">
            <span className="summary-label">Total Items</span>
            <span className="summary-value">{itemsCount}</span>
          </div>
          <div className="summary-row total-row">
            <span className="summary-label">Total Price</span>
            <span className="summary-value total-price">Rs. {totalPrice}/-</span>
          </div>
        </div>

        <div className="payment-methods-section">
          <h3 className="section-heading">Select Payment Method</h3>
          <div className="payment-options">
            {paymentMethods.map(method => (
              <label
                key={method.id}
                className={`payment-option-label ${method.disabled ? 'disabled-option' : ''}`}
                htmlFor={method.id}
              >
                <input
                  type="radio"
                  id={method.id}
                  name="paymentMethod"
                  value={method.id}
                  disabled={method.disabled}
                  onChange={this.onSelectPayment}
                  className="payment-radio"
                />
                <span className="payment-option-text">{method.label}</span>
                {method.disabled && (
                  <span className="unavailable-badge">Unavailable</span>
                )}
              </label>
            ))}
          </div>
        </div>

        <button
          type="button"
          className={`confirm-order-btn ${!isCODSelected ? 'btn-disabled' : ''}`}
          disabled={!isCODSelected}
          onClick={this.onConfirmOrder}
        >
          Confirm Order
        </button>
      </div>
    )
  }

  render() {
    const {itemsCount, totalPrice} = this.props
    const {orderPlaced} = this.state

    return (
      <Popup
        modal
        trigger={
          <button type="button" className="checkout-btn">
            Checkout
          </button>
        }
        onOpen={() => this.setState({selectedPayment: '', orderPlaced: false})}
      >
        {close => (
          <div className="popup-overlay">
            <div className="popup-container">
              <button
                type="button"
                className="popup-close-btn"
                onClick={close}
                aria-label="Close"
              >
                &times;
              </button>
              {orderPlaced
                ? this.renderOrderSuccess()
                : this.renderPaymentContent(itemsCount, totalPrice)}
            </div>
          </div>
        )}
      </Popup>
    )
  }
}

export default PaymentPopup