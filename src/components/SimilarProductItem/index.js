// Write your code here
import './index.css'

const SimilarProductItem = props => {
  const {similarProductDetails} = props
  const {title, imageUrl, brand, price, rating} = similarProductDetails
  return (
    <li className="similar-product-item-container">
      <img
        src={imageUrl}
        alt={`similar product ${title}`}
        className="similar-product-img"
      />
      <h1 className="similar-product-heading">{title}</h1>
      <p className="similar-product-brand">by {brand}</p>
      <div className="price-rating-container">
        <h1 className="price">Rs {price}/-</h1>
        <div className="rating-container">
          <p className="rating">{rating}</p>
          <img
            src="https://assets.ccbp.in/frontend/react-js/star-img.png"
            alt="star"
            className="star"
          />
        </div>
      </div>
    </li>
  )
}

export default SimilarProductItem
