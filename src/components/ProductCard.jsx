import { motion } from 'framer-motion'

function ProductCard({ product, onAddToCart, onOpen }) {
  const discount = Math.round(((product.mrp - product.price) / product.mrp) * 100)

  return (
    <motion.article
      className="product-card"
      whileHover={{ y: -10, rotateX: 2 }}
      transition={{ type: 'spring', stiffness: 260, damping: 20 }}
    >
      <button className="product-media" onClick={() => onOpen(product.slug)} type="button">
        <img src={product.image} alt={product.name} loading="lazy" />
        <span>{product.badge}</span>
      </button>
      <div className="product-copy">
        <p>{product.collection}</p>
        <h3>{product.name}</h3>
        <div className="price-row">
          <strong>₹{product.price.toLocaleString('en-IN')}</strong>
          <s>₹{product.mrp.toLocaleString('en-IN')}</s>
          <em>{discount}% off</em>
        </div>
        <div className="card-footer">
          <span>{product.rating} ★</span>
          <button onClick={() => onAddToCart?.(product)} type="button">
            Add
          </button>
          <button onClick={() => onOpen(product.slug)} type="button">
            Buy Now
          </button>
        </div>
      </div>
    </motion.article>
  )
}

export default ProductCard
