import {Component} from 'react'
import {Link} from 'react-router-dom'
import Cookies from 'js-cookie'
import {BsPlusSquare, BsDashSquare} from 'react-icons/bs'
import Loader from 'react-loader-spinner'
import SimilarProductItem from '../SimilarProductItem'
import CartContext from '../../context/CartContext'

import 'react-loader-spinner/dist/loader/css/react-spinner-loader.css'
import Header from '../Header'
import './index.css'

const apiStatusCons = {
  initial: 'INITIAL',
  success: 'SUCCESS',
  failure: 'FAILURE',
  inProgress: 'IN_PROGRESS',
}

class ProductItemDetails extends Component {
  static contextType = CartContext

  state = {
    productDetails: {},
    similarProducts: [],
    apiStatus: apiStatusCons.initial,
    orderCount: 1,
  }

  componentDidMount() {
    this.getProductDetails()
  }

  getProductDetails = async () => {
    this.setState({apiStatus: apiStatusCons.inProgress})

    const {match} = this.props
    const {params} = match
    const {id} = params

    const jwtToken = Cookies.get('jwt_token')

    const options = {
      headers: {Authorization: `Bearer ${jwtToken}`},
      method: 'GET',
    }

    const response = await fetch(`https://apis.ccbp.in/products/${id}`, options)
    if (response.ok) {
      const data = await response.json()
      const mainProductDetails = {
        id: data.id,
        imageUrl: data.image_url,
        title: data.title,
        price: data.price,
        description: data.description,
        brand: data.brand,
        totlaReviews: data.total_reviews,
        rating: data.rating,
        availability: data.availability,
      }
      const similarProductsList = data.similar_products.map(each => ({
        id: each.id,
        imageUrl: each.image_url,
        title: each.title,
        style: each.style,
        price: each.price,
        description: each.description,
        brand: each.brand,
        totlaReviews: each.total_reviews,
        rating: each.rating,
        availability: each.availability,
      }))
      this.setState({
        productDetails: mainProductDetails,
        similarProducts: similarProductsList,
        apiStatus: apiStatusCons.success,
      })
    } else {
      this.setState({apiStatus: apiStatusCons.failure})
    }
  }

  increaseCount = () => {
    this.setState(prevState => ({orderCount: prevState.orderCount + 1}))
  }

  decreaseCount = () => {
    const {orderCount} = this.state
    if (orderCount > 1) {
      this.setState(prevState => ({orderCount: prevState.orderCount - 1}))
    }
  }

  onClickAddToCart = () => {
    const {addCartItem} = this.context
    const {productDetails, orderCount} = this.state
    const {id, imageUrl, title, price, brand} = productDetails
    addCartItem({id, imageUrl, title, price, brand, quantity: orderCount})
  }

  renderSuccessView = () => {
    const {productDetails, similarProducts, orderCount} = this.state
    const {imageUrl, title, price, description, brand, totlaReviews, rating, availability} = productDetails

    return (
      <div className="product-details-container">
        <div className="main-product-details-container">
          <img src={imageUrl} alt="product" className="main-product-img" />
          <div className="description-container">
            <h1 className="product-details-heading">{title}</h1>
            <p className="product-price">Rs {price}/-</p>
            <div className="rating-review">
              <div className="rating-container">
                <p className="rating">{rating}</p>
                <img
                  src="https://assets.ccbp.in/frontend/react-js/star-img.png"
                  alt="star"
                  className="star"
                />
              </div>
              <p className="product-reviews">{totlaReviews} Reviews</p>
            </div>
            <p className="product-description">{description}</p>
            <p className="product-availability">
              <span>Available: </span>{availability}
            </p>
            <p className="product-brand">
              <span>Brand: </span>{brand}
            </p>
            <div className="number-of-products-order">
              <button
                className="plus-minus-button"
                type="button"
                onClick={this.decreaseCount}
                data-testid="minus"
              >
                <BsDashSquare />
              </button>
              <p className="order-count">{orderCount}</p>
              <button
                className="plus-minus-button"
                type="button"
                onClick={this.increaseCount}
                data-testid="plus"
              >
                <BsPlusSquare />
              </button>
            </div>
            <button
              type="button"
              className="add-to-cart"
              onClick={this.onClickAddToCart}
            >
              ADD TO CART
            </button>
          </div>
        </div>
        <div className="similar-products-container">
          <h1 className="similar-products-heading">Similar Products</h1>
          <ul className="similar-products-container1">
            {similarProducts.map(each => (
              <SimilarProductItem similarProductDetails={each} key={each.id} />
            ))}
          </ul>
        </div>
      </div>
    )
  }

  renderLoading = () => (
    <div data-testid="loader" className="loader-container">
      <Loader type="ThreeDots" color="#0b69ff" height={80} width={80} />
    </div>
  )

  renderFailureView = () => (
    <div className="error-view-container">
      <img
        src="https://assets.ccbp.in/frontend/react-js/nxt-trendz-error-view-img.png"
        alt="error view"
        className="error-view-img"
      />
      <h1 className="product-not-found">Product Not Found</h1>
      <Link to="/products">
        <button className="continue-shopping" type="button">
          Continue Shopping
        </button>
      </Link>
    </div>
  )

  renderAll = () => {
    const {apiStatus} = this.state
    switch (apiStatus) {
      case apiStatusCons.success: return this.renderSuccessView()
      case apiStatusCons.inProgress: return this.renderLoading()
      case apiStatusCons.failure: return this.renderFailureView()
      default: return null
    }
  }

  render() {
    return (
      <div className="product-item-details-container">
        <Header />
        {this.renderAll()}
      </div>
    )
  }
}

export default ProductItemDetails