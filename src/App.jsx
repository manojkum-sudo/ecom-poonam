import { useEffect, useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import AnimatedSection from './components/AnimatedSection.jsx'
import ProductCard from './components/ProductCard.jsx'
import { categories, initialProducts, testimonials } from './data/products.js'

const getRoute = () => window.location.pathname || '/'

const navigateTo = (path) => {
  window.history.pushState({}, '', path)
  window.dispatchEvent(new PopStateEvent('popstate'))
  window.scrollTo({ top: 0, behavior: 'smooth' })
}

const loadCart = () => {
  try {
    return JSON.parse(localStorage.getItem('buyingkart-cart') || '[]')
  } catch {
    return []
  }
}

const getCartTotal = (cart) =>
  cart.reduce((total, item) => total + Number(item.price) * Number(item.quantity || 1), 0)

const categoryLandingPages = [
  {
    slug: 'massagers',
    title: 'Massagers',
    collection: 'Massagers',
    description: 'Comfort-first massagers for relaxation, recovery, and daily body relief.',
    image:
      'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&w=1200&q=80',
    promise: 'Relax faster with premium comfort products and secure prepaid delivery.',
  },
  {
    slug: 'kitchen-items',
    title: 'Kitchen Items',
    collection: 'Kitchen items',
    description: 'Smart kitchen tools that make prep, cooking, and cleanup feel effortless.',
    image:
      'https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&w=1200&q=80',
    promise: 'Cook smarter with high-utility products and prepaid-only fast dispatch.',
  },
  {
    slug: 'home-utility',
    title: 'Home Utility',
    collection: 'Home utility',
    description: 'Organized, useful, and premium products for smoother everyday living.',
    image:
      'https://images.unsplash.com/photo-1583847268964-b28dc8f51f92?auto=format&fit=crop&w=1200&q=80',
    promise: 'Make your home work better with practical products customers understand instantly.',
  },
  {
    slug: 'daily-use-products',
    title: 'Daily-use Products',
    collection: 'Daily-use',
    description: 'Reliable daily essentials that save time, reduce effort, and look premium.',
    image:
      'https://images.unsplash.com/photo-1582735689369-4fe89db7114c?auto=format&fit=crop&w=1200&q=80',
    promise: 'Upgrade ordinary routines with trusted prepaid-only shopping.',
  },
  {
    slug: 'clothes',
    title: 'Clothes',
    collection: 'Clothes',
    description: 'Clean, comfortable fashion drops for daily wear, travel, and occasions.',
    image:
      'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=1200&q=80',
    promise: 'Find ready-to-style pieces with clear product pages and secure checkout.',
  },
  {
    slug: 'jewelry',
    title: 'Jewelry',
    collection: 'Jewelry',
    description: 'Gift-ready, skin-friendly jewelry pieces that add instant polish.',
    image:
      'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&w=1200&q=80',
    promise: 'Shop shine, style, and confidence with prepaid-only secure payment.',
  },
  {
    slug: 'accessories',
    title: 'Accessories',
    collection: 'Accessories',
    description: 'Functional fashion accessories that complete everyday looks.',
    image:
      'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=1200&q=80',
    promise: 'Small upgrades, strong style impact, and faster prepaid dispatch.',
  },
  {
    slug: 'lifestyle-products',
    title: 'Lifestyle Products',
    collection: 'Lifestyle',
    description: 'Easy, comfortable lifestyle picks for home, errands, and travel.',
    image:
      'https://images.unsplash.com/photo-1603487742131-4160ec999306?auto=format&fit=crop&w=1200&q=80',
    promise: 'Everyday comfort products with premium presentation and trusted checkout.',
  },
]

const policyPages = [
  {
    slug: 'terms',
    title: 'Terms and Conditions',
    intro:
      'These terms explain how customers use BuyingKart, place prepaid orders, and interact with our product pages.',
    sections: [
      {
        title: 'Prepaid-only orders',
        text: 'BuyingKart accepts only prepaid orders. Orders can be paid using UPI, cards, net banking, or wallets through Razorpay once live payment keys are connected.',
      },
      {
        title: 'Product information',
        text: 'We aim to show accurate product names, pricing, discounts, images, features, inventory, delivery details, and usage information. Minor visual differences may occur because of lighting, device screens, or product batches.',
      },
      {
        title: 'Order acceptance',
        text: 'An order is confirmed only after successful prepaid payment authorization. BuyingKart may cancel an order if inventory is unavailable, product details are incorrect, or a transaction is flagged for review.',
      },
      {
        title: 'Customer responsibility',
        text: 'Customers must provide correct name, phone, email, delivery address, city, and pincode. Delays caused by incorrect information are the customer’s responsibility.',
      },
    ],
  },
  {
    slug: 'privacy',
    title: 'Privacy Policy',
    intro:
      'This policy explains what information BuyingKart collects and how customer data is handled for prepaid e-commerce orders.',
    sections: [
      {
        title: 'Information we collect',
        text: 'We collect customer name, phone number, email, address, order details, product selections, and payment status required to process prepaid orders and provide support.',
      },
      {
        title: 'Payment data',
        text: 'BuyingKart does not store card numbers, UPI credentials, CVV, net banking passwords, wallet credentials, or other payment instrument data. Payment processing is handled by Razorpay or another authorized payment gateway.',
      },
      {
        title: 'How data is used',
        text: 'Customer data is used for order confirmation, delivery coordination, customer support, fraud prevention, refunds/replacements, and legal or compliance obligations.',
      },
      {
        title: 'Support contact',
        text: 'For privacy or order-related requests, contact support@buyingkart.store with your order ID and registered contact details.',
      },
    ],
  },
  {
    slug: 'refunds',
    title: 'Refund, Replacement and Cancellation Policy',
    intro:
      'This policy explains timelines for cancellations, replacements, and refunds for prepaid BuyingKart orders.',
    sections: [
      {
        title: 'Cancellation before dispatch',
        text: 'Customers can request cancellation before dispatch by contacting support. If approved, the prepaid amount is refunded to the original payment method through the payment gateway.',
      },
      {
        title: 'Replacement window',
        text: 'Replacement requests must be raised within 48 hours of delivery for damaged, defective, missing, or wrong items. Unboxing photos or videos may be required for verification.',
      },
      {
        title: 'Refund timeline',
        text: 'Approved refunds are initiated through Razorpay or the active payment gateway to the original payment method. Bank or payment-provider processing timelines may vary after initiation.',
      },
      {
        title: 'Non-returnable cases',
        text: 'Products may not be eligible for replacement if used, damaged after delivery, missing original packaging/accessories, or outside the stated replacement window.',
      },
    ],
  },
  {
    slug: 'shipping',
    title: 'Shipping and Delivery Policy',
    intro:
      'This policy explains how BuyingKart handles delivery for prepaid orders across serviceable locations.',
    sections: [
      {
        title: 'Dispatch timeline',
        text: 'Most prepaid orders are packed and dispatched within 24-48 hours after successful payment confirmation, subject to inventory and courier availability.',
      },
      {
        title: 'Delivery timeline',
        text: 'Estimated delivery is usually 3-7 business days depending on pincode, courier route, weather, and operational conditions.',
      },
      {
        title: 'Delivery attempts',
        text: 'Customers should keep their phone reachable for courier calls and provide accurate address details. Failed delivery due to incorrect details may cause delays.',
      },
      {
        title: 'Shipping charges',
        text: 'Free shipping may be offered on prepaid orders during promotions. Any applicable shipping fees will be shown before payment.',
      },
    ],
  },
  {
    slug: 'payment',
    title: 'Razorpay Payment Policy',
    intro:
      'BuyingKart is designed for secure prepaid payment using Razorpay as the payment gateway.',
    sections: [
      {
        title: 'Accepted prepaid methods',
        text: 'Once Razorpay is connected, customers can pay using supported methods such as UPI, cards, net banking, and wallets. Cash on Delivery is not available.',
      },
      {
        title: 'Payment security',
        text: 'Payment collection happens through Razorpay-hosted or Razorpay-secured payment flow. BuyingKart does not store payment instrument credentials.',
      },
      {
        title: 'Payment confirmation',
        text: 'Orders are processed only after successful payment confirmation from Razorpay. Failed, pending, or abandoned payments do not confirm an order.',
      },
      {
        title: 'Refund route',
        text: 'Approved refunds are routed to the same payment method used for the original prepaid transaction, subject to gateway and bank timelines.',
      },
    ],
  },
]

const loadProducts = () => {
  try {
    const saved = JSON.parse(
      localStorage.getItem('buyingkart-products') ||
        localStorage.getItem('ganeshji-products') ||
        '[]',
    )
    if (!saved.length) return initialProducts

    const savedSlugs = new Set(saved.map((product) => product.slug))
    const newSeedProducts = initialProducts.filter((product) => !savedSlugs.has(product.slug))
    return [...saved, ...newSeedProducts]
  } catch {
    return initialProducts
  }
}

const splitLines = (value) =>
  String(value || '')
    .split('\n')
    .map((item) => item.trim())
    .filter(Boolean)

const parseFaqs = (value) =>
  splitLines(value).map((line) => {
    const [question, ...answerParts] = line.split('|')
    return {
      question: question?.trim() || 'Product question',
      answer: answerParts.join('|').trim() || 'Our support team can help with this product.',
    }
  })

const parseReviews = (value) =>
  splitLines(value).map((line) => {
    const [name, text, image] = line.split('|')
    return {
      name: name?.trim() || 'Verified customer',
      text: text?.trim() || 'Loved the product quality and prepaid delivery experience.',
      image: image?.trim() || '',
      rating: 5,
    }
  })

const getProductStory = (product) => ({
  headline:
    product.headline ||
    `Upgrade your ${product.collection?.toLowerCase() || 'daily routine'} with a product customers understand in seconds.`,
  problem:
    product.problem ||
    `Most shoppers hesitate when they cannot clearly see how a product fits into daily life. ${product.name} removes that doubt with simple benefits, strong visuals, and clear prepaid delivery.`,
  solution:
    product.solution ||
    `${product.name} is positioned as a practical, premium choice that solves the exact use case customers care about: ${product.useCase}`,
})

const getProductFaqs = (product) =>
  product.faqs?.length
    ? product.faqs
    : [
        {
          question: 'What is the delivery time?',
          answer: 'Most prepaid orders are packed faster and dispatched within 24-48 hours.',
        },
        {
          question: 'Which payment methods are accepted?',
          answer: 'UPI, cards, net banking, and wallets are supported through prepaid checkout.',
        },
        {
          question: 'How do I use this product?',
          answer: product.useCase || 'Use it as shown in the product benefits and demo section.',
        },
        {
          question: 'What about return or replacement?',
          answer: 'Replacement support is available for damaged, defective, or wrong items after verification.',
        },
      ]

const getProductReviews = (product) =>
  product.customerReviews?.length
    ? product.customerReviews
    : [
        {
          name: 'Verified Buyer',
          rating: 5,
          text: `The ${product.name} looks premium and the prepaid delivery updates felt reliable.`,
          image: product.gallery?.[0] || product.image,
        },
        {
          name: 'Happy Customer',
          rating: 5,
          text: 'Clear offer, smooth checkout, and the product matched the landing page.',
          image: product.gallery?.[1] || product.image,
        },
        {
          name: 'Repeat Shopper',
          rating: 4,
          text: 'The demo-style page helped me decide quickly before placing a prepaid order.',
          image: product.gallery?.[2] || product.image,
        },
      ]

const getProductReels = (product) => {
  const savedReels = product.reels?.filter((reel) => reel.url)
  if (savedReels?.length) return savedReels.slice(0, 3)

  return [product.image, ...(product.gallery || [])].slice(0, 3).map((image, index) => ({
    url: image,
    type: 'image',
    title: ['See It in Action', 'Real Product Demo', 'Watch Before You Buy'][index],
  }))
}

function App() {
  const [route, setRoute] = useState(getRoute())
  const [products, setProducts] = useState(loadProducts)
  const [cart, setCart] = useState(loadCart)
  const cartCount = cart.reduce((total, item) => total + Number(item.quantity || 1), 0)

  useEffect(() => {
    const onRouteChange = () => setRoute(getRoute())
    window.addEventListener('popstate', onRouteChange)
    return () => window.removeEventListener('popstate', onRouteChange)
  }, [])

  useEffect(() => {
    localStorage.setItem('buyingkart-products', JSON.stringify(products))
  }, [products])

  useEffect(() => {
    localStorage.setItem('buyingkart-cart', JSON.stringify(cart))
  }, [cart])

  const product = useMemo(() => {
    if (!route.startsWith('/product/')) return null
    return products.find((item) => item.slug === route.replace('/product/', ''))
  }, [products, route])

  const categoryPage = useMemo(() => {
    if (!route.startsWith('/category/')) return null
    return categoryLandingPages.find((item) => item.slug === route.replace('/category/', ''))
  }, [route])

  const policyPage = useMemo(() => {
    if (!route.startsWith('/policy/')) return null
    return policyPages.find((item) => item.slug === route.replace('/policy/', ''))
  }, [route])

  useEffect(() => {
    const title = product
      ? `${product.name} | Prepaid Secure Shopping`
      : categoryPage
        ? `${categoryPage.title} | BuyingKart Premium Store`
        : policyPage
          ? `${policyPage.title} | BuyingKart`
      : 'BuyingKart | Premium Prepaid E-commerce Store'
    document.title = title
    document
      .querySelector('meta[name="description"]')
      ?.setAttribute(
        'content',
        product
          ? `${product.name} with secure prepaid checkout, fast delivery, reviews, features, and offers.`
          : categoryPage
            ? `${categoryPage.title} products with premium product pages, secure prepaid checkout, and fast delivery.`
            : policyPage
              ? `${policyPage.title} for BuyingKart prepaid orders and Razorpay payments.`
          : 'Modern prepaid-only e-commerce website for household items, fashion, jewelry, accessories, and lifestyle products.',
      )
  }, [categoryPage, policyPage, product])

  const openProduct = (slug) => {
    navigateTo(`/product/${slug}`)
  }

  const addToCart = (product, goToCheckout = false) => {
    setCart((current) => {
      const existing = current.find((item) => item.id === product.id)
      if (existing) {
        return current.map((item) =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item,
        )
      }

      return [
        ...current,
        {
          id: product.id,
          slug: product.slug,
          name: product.name,
          image: product.image,
          price: product.price,
          mrp: product.mrp,
          quantity: 1,
        },
      ]
    })

    if (goToCheckout) navigateTo('/checkout')
  }

  const updateCartQuantity = (id, quantity) => {
    setCart((current) =>
      current
        .map((item) => (item.id === id ? { ...item, quantity: Math.max(1, quantity) } : item))
        .filter((item) => item.quantity > 0),
    )
  }

  const removeFromCart = (id) => {
    setCart((current) => current.filter((item) => item.id !== id))
  }

  if (route === '/admin') {
    return <Admin products={products} setProducts={setProducts} />
  }

  if (route === '/checkout') {
    return (
      <CheckoutPage
        cart={cart}
        cartCount={cartCount}
        onRemove={removeFromCart}
        onUpdateQuantity={updateCartQuantity}
        onClearCart={() => setCart([])}
      />
    )
  }

  if (route === '/categories') {
    return <CategoriesPage cartCount={cartCount} />
  }

  if (route === '/trending') {
    return (
      <TrendingPage
        cartCount={cartCount}
        products={products}
        onAddToCart={addToCart}
        openProduct={openProduct}
      />
    )
  }

  if (route === '/search') {
    return (
      <SearchPage
        cartCount={cartCount}
        products={products}
        onAddToCart={addToCart}
        openProduct={openProduct}
      />
    )
  }

  if (policyPage) {
    return <PolicyPage cartCount={cartCount} policyPage={policyPage} />
  }

  if (product) {
    return (
      <ProductLanding
        cartCount={cartCount}
        product={product}
        onAddToCart={addToCart}
        openProduct={openProduct}
      />
    )
  }

  if (categoryPage) {
    return (
      <CategoryLanding
        categoryPage={categoryPage}
        cartCount={cartCount}
        products={products}
        onAddToCart={addToCart}
        openProduct={openProduct}
      />
    )
  }

  return (
    <Home
      cartCount={cartCount}
      products={products}
      onAddToCart={addToCart}
      openProduct={openProduct}
    />
  )
}

function Header({ cartCount = 0 }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')

  const submitSearch = (event) => {
    event.preventDefault()
    const query = searchQuery.trim()
    if (!query) return
    navigateTo(`/search?q=${encodeURIComponent(query)}`)
    setIsMenuOpen(false)
  }

  return (
    <header className="site-header">
      <a className="brand" href="/">
        <BuyingKartLogo showWordmark />
      </a>
      <nav className="nav-menu">
        <a href="/">Home</a>
        <div className="nav-dropdown">
          <a href="/categories">Categories</a>
          <div className="dropdown-panel">
            {categoryLandingPages.map((categoryPage) => (
              <a href={`/category/${categoryPage.slug}`} key={categoryPage.slug}>
                {categoryPage.title}
              </a>
            ))}
          </div>
        </div>
        <a href="/trending">Trending</a>
        <a href="/checkout">Checkout</a>
      </nav>
      <form className="header-search" onSubmit={submitSearch}>
        <input
          aria-label="Search products"
          type="search"
          value={searchQuery}
          placeholder="Search products"
          onChange={(event) => setSearchQuery(event.target.value)}
        />
        <button type="submit">Search</button>
      </form>
      <div className="header-actions">
        <a className="cart-link" href="/checkout" aria-label={`${cartCount} cart items`}>
          Cart <span>{cartCount}</span>
        </a>
        <a className="header-cta" href="/checkout">
          Checkout
        </a>
        <button
          className="menu-toggle"
          type="button"
          aria-expanded={isMenuOpen}
          onClick={() => setIsMenuOpen((open) => !open)}
        >
          Menu
        </button>
      </div>
      {isMenuOpen && (
        <nav className="mobile-nav">
          <a href="/">Home</a>
          <a href="/categories">Categories</a>
          {categoryLandingPages.map((categoryPage) => (
            <a href={`/category/${categoryPage.slug}`} key={categoryPage.slug}>
              {categoryPage.title}
            </a>
          ))}
          <a href="/trending">Trending</a>
          <a href="/checkout">Checkout</a>
          <form className="mobile-search" onSubmit={submitSearch}>
            <input
              aria-label="Search products"
              type="search"
              value={searchQuery}
              placeholder="Search products"
              onChange={(event) => setSearchQuery(event.target.value)}
            />
            <button type="submit">Search</button>
          </form>
        </nav>
      )}
    </header>
  )
}

function BuyingKartLogo({ showWordmark = false }) {
  return (
    <span className="logo-lockup" aria-label="BuyingKart">
      <span className="logo-mark" aria-hidden="true">
        <svg viewBox="0 0 64 64" role="img">
          <defs>
            <linearGradient id="buyingkart-logo-gradient" x1="10" y1="8" x2="56" y2="58">
              <stop offset="0" stopColor="#ffc247" />
              <stop offset="0.42" stopColor="#ff8a00" />
              <stop offset="1" stopColor="#e63218" />
            </linearGradient>
          </defs>
          <path
            d="M12 16h8l5.2 25.6c.7 3.4 3.7 5.8 7.1 5.8h14.3c3 0 5.7-1.9 6.8-4.7L58 29.9H25.8"
            fill="none"
            stroke="url(#buyingkart-logo-gradient)"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="5.2"
          />
          <path
            d="M28 17.5h12.2c6.2 0 10 3.1 10 7.7 0 3.3-1.9 5.6-5.2 6.7 4.2.9 6.8 3.7 6.8 7.6 0 5.2-4.2 8.4-10.9 8.4H28V17.5Z"
            fill="#ffffff"
            opacity="0.96"
          />
          <path
            d="M35.5 24.6h4.2c2.1 0 3.2.9 3.2 2.4s-1.1 2.4-3.2 2.4h-4.2v-4.8Zm0 10.9h5c2.3 0 3.6 1 3.6 2.8 0 1.7-1.3 2.8-3.6 2.8h-5v-5.6Z"
            fill="#1f1714"
          />
          <circle cx="31" cy="53" r="4" fill="#1f1714" />
          <circle cx="49" cy="53" r="4" fill="#1f1714" />
          <path
            d="M47.5 9.5l2.2 4.5 4.9.7-3.5 3.4.8 4.8-4.4-2.3-4.4 2.3.8-4.8-3.5-3.4 4.9-.7 2.2-4.5Z"
            fill="#ffc247"
          />
        </svg>
      </span>
      {showWordmark && (
        <span className="logo-wordmark" aria-hidden="true">
          <span>Buying</span>
          <strong>Kart</strong>
        </span>
      )}
    </span>
  )
}

function CategoriesPage({ cartCount }) {
  return (
    <div className="site categories-page">
      <Header cartCount={cartCount} />
      <main>
        <section className="category-index-hero">
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <p className="eyebrow">All categories</p>
            <h1>Shop premium categories with prepaid-only checkout.</h1>
            <p>
              Choose a category to open a dedicated landing page with products, trust
              signals, fast dispatch messaging, and secure prepaid shopping.
            </p>
          </motion.div>
        </section>
        <AnimatedSection className="section category-index-grid">
          {categoryLandingPages.map((categoryPage) => (
            <a
              className="category-card"
              href={`/category/${categoryPage.slug}`}
              key={categoryPage.slug}
              style={{ '--accent': categoryPage.slug.includes('jewelry') ? '#d7261e' : '#ff7a00' }}
            >
              <img src={categoryPage.image} alt={categoryPage.title} loading="lazy" />
              <div>
                <h3>{categoryPage.title}</h3>
                <p>{categoryPage.description}</p>
                <div>
                  <span>View landing page</span>
                  <span>Prepaid only</span>
                </div>
              </div>
            </a>
          ))}
        </AnimatedSection>
      </main>
      <Footer />
    </div>
  )
}

function TrendingPage({ cartCount, products, onAddToCart, openProduct }) {
  return (
    <div className="site trending-page">
      <Header cartCount={cartCount} />
      <main>
        <section className="category-index-hero">
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <p className="eyebrow">Trending products</p>
            <h1>Best products ready for prepaid checkout.</h1>
            <p>
              Explore household, fashion, jewelry, accessory, and lifestyle products.
              Every card opens a full conversion-focused product landing page.
            </p>
          </motion.div>
        </section>
        <AnimatedSection className="section product-band">
          <ProductExplorer products={products} onAddToCart={onAddToCart} onOpen={openProduct} />
        </AnimatedSection>
      </main>
      <Footer />
    </div>
  )
}

function SearchPage({ cartCount, products, onAddToCart, openProduct }) {
  const query = new URLSearchParams(window.location.search).get('q') || ''
  const searchedProducts = products.filter((product) =>
    `${product.name} ${product.collection} ${product.category} ${product.badge}`
      .toLowerCase()
      .includes(query.toLowerCase()),
  )

  return (
    <div className="site search-page">
      <Header cartCount={cartCount} />
      <main>
        <section className="category-index-hero">
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <p className="eyebrow">Search results</p>
            <h1>{query ? `Results for “${query}”` : 'Search BuyingKart products.'}</h1>
            <p>
              Find prepaid-only household, fashion, lifestyle, jewelry, and accessory
              products with dedicated landing pages.
            </p>
          </motion.div>
        </section>
        <AnimatedSection className="section product-band">
          {searchedProducts.length ? (
            <ProductExplorer
              products={searchedProducts}
              onAddToCart={onAddToCart}
              onOpen={openProduct}
            />
          ) : (
            <div className="empty-search">
              <h2>No products found.</h2>
              <p>Try searching for travel, jewelry, kitchen, massager, clothes, or accessories.</p>
              <a className="primary-btn" href="/trending">
                View all products
              </a>
            </div>
          )}
        </AnimatedSection>
      </main>
      <Footer />
    </div>
  )
}

function ProductExplorer({ products, onAddToCart, onOpen }) {
  const [query, setQuery] = useState('')
  const [collection, setCollection] = useState('all')
  const [sort, setSort] = useState('featured')
  const collections = [...new Set(products.map((product) => product.collection).filter(Boolean))]

  const filteredProducts = products
    .filter((product) => {
      const searchText = `${product.name} ${product.collection} ${product.category}`.toLowerCase()
      const matchesQuery = searchText.includes(query.toLowerCase())
      const matchesCollection = collection === 'all' || product.collection === collection
      return matchesQuery && matchesCollection
    })
    .sort((a, b) => {
      if (sort === 'low') return a.price - b.price
      if (sort === 'high') return b.price - a.price
      if (sort === 'rating') return b.rating - a.rating
      return b.reviews - a.reviews
    })

  return (
    <>
      <div className="product-toolbar">
        <label>
          Search
          <input
            type="search"
            value={query}
            placeholder="Search products"
            onChange={(event) => setQuery(event.target.value)}
          />
        </label>
        <label>
          Category
          <select value={collection} onChange={(event) => setCollection(event.target.value)}>
            <option value="all">All categories</option>
            {collections.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </label>
        <label>
          Sort
          <select value={sort} onChange={(event) => setSort(event.target.value)}>
            <option value="featured">Featured</option>
            <option value="rating">Top rated</option>
            <option value="low">Price low to high</option>
            <option value="high">Price high to low</option>
          </select>
        </label>
      </div>
      <div className="product-grid">
        {filteredProducts.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            onAddToCart={onAddToCart}
            onOpen={onOpen}
          />
        ))}
      </div>
    </>
  )
}

function PolicyPage({ cartCount, policyPage }) {
  return (
    <div className="site policy-page">
      <Header cartCount={cartCount} />
      <main className="policy-layout">
        <motion.section
          className="policy-hero"
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          <p className="eyebrow">BuyingKart policies</p>
          <h1>{policyPage.title}</h1>
          <p>{policyPage.intro}</p>
          <span>Last updated: May 11, 2026</span>
        </motion.section>
        <section className="policy-content">
          {policyPage.sections.map((section) => (
            <article key={section.title}>
              <h2>{section.title}</h2>
              <p>{section.text}</p>
            </article>
          ))}
        </section>
        <section className="policy-note">
          <h2>Important merchant setup note</h2>
          <p>
            Replace placeholder business details with your registered legal entity name,
            GST details if applicable, official support email, operating address, and final
            Razorpay merchant configuration before going live.
          </p>
        </section>
      </main>
      <Footer />
    </div>
  )
}

function CheckoutPage({ cart, cartCount, onClearCart, onRemove, onUpdateQuantity }) {
  const [orderPlaced, setOrderPlaced] = useState(false)
  const [form, setForm] = useState({
    name: '',
    phone: '',
    email: '',
    address: '',
    city: '',
    pincode: '',
    paymentMethod: 'UPI',
  })
  const subtotal = getCartTotal(cart)
  const shipping = subtotal > 0 ? 0 : 0
  const total = subtotal + shipping

  const placeOrder = (event) => {
    event.preventDefault()
    if (!cart.length) return

    const order = {
      id: `BK-${Date.now()}`,
      customer: form,
      items: cart,
      total,
      paymentStatus: 'Prepaid pending',
      createdAt: new Date().toISOString(),
    }
    const orders = JSON.parse(localStorage.getItem('buyingkart-orders') || '[]')
    localStorage.setItem('buyingkart-orders', JSON.stringify([order, ...orders]))
    onClearCart()
    setOrderPlaced(true)
  }

  return (
    <div className="site checkout-page">
      <Header cartCount={cartCount} />
      <main className="checkout-page-layout">
        <section className="checkout-intro">
          <p className="eyebrow">Secure prepaid checkout</p>
          <h1>Complete your order with prepaid payment only.</h1>
          <p>
            We accept only prepaid orders for faster and secure delivery. Cash on Delivery
            is not available anywhere on BuyingKart.
          </p>
        </section>

        {orderPlaced ? (
          <section className="order-success">
            <p className="eyebrow">Order created</p>
            <h2>Prepaid order saved successfully.</h2>
            <p>
              Connect Razorpay, Cashfree, or Stripe backend keys next to collect live
              payment. Your order has been stored locally for this demo.
            </p>
            <a className="primary-btn" href="/trending">
              Continue shopping
            </a>
          </section>
        ) : (
          <div className="checkout-grid">
            <section className="checkout-cart">
              <h2>Order summary</h2>
              {cart.length ? (
                cart.map((item) => (
                  <article key={item.id}>
                    <img src={item.image} alt={item.name} />
                    <div>
                      <h3>{item.name}</h3>
                      <span>₹{item.price.toLocaleString('en-IN')}</span>
                      <div className="quantity-control">
                        <button
                          type="button"
                          onClick={() => onUpdateQuantity(item.id, item.quantity - 1)}
                        >
                          -
                        </button>
                        <strong>{item.quantity}</strong>
                        <button
                          type="button"
                          onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
                        >
                          +
                        </button>
                        <button type="button" onClick={() => onRemove(item.id)}>
                          Remove
                        </button>
                      </div>
                    </div>
                  </article>
                ))
              ) : (
                <div className="empty-cart">
                  <p>Your cart is empty.</p>
                  <a className="primary-btn" href="/trending">
                    Choose products
                  </a>
                </div>
              )}
              <div className="checkout-total">
                <span>Subtotal</span>
                <strong>₹{subtotal.toLocaleString('en-IN')}</strong>
                <span>Shipping</span>
                <strong>{shipping === 0 ? 'Free' : `₹${shipping}`}</strong>
                <span>Total prepaid amount</span>
                <strong>₹{total.toLocaleString('en-IN')}</strong>
              </div>
            </section>

            <form className="checkout-form" onSubmit={placeOrder}>
              <h2>Delivery and prepaid payment</h2>
              {['name', 'phone', 'email', 'address', 'city', 'pincode'].map((field) => (
                <label key={field}>
                  {field}
                  <input
                    required
                    value={form[field]}
                    type={field === 'email' ? 'email' : 'text'}
                    onChange={(event) => setForm({ ...form, [field]: event.target.value })}
                  />
                </label>
              ))}
              <label>
                Prepaid method
                <select
                  value={form.paymentMethod}
                  onChange={(event) => setForm({ ...form, paymentMethod: event.target.value })}
                >
                  <option>UPI</option>
                  <option>Card</option>
                  <option>Net banking</option>
                  <option>Wallet</option>
                </select>
              </label>
              <p>
                This order is available only on prepaid payment for faster and secure
                delivery.
              </p>
              <div className="checkout-policy-links">
                <a href="/policy/payment">Payment Policy</a>
                <a href="/policy/refunds">Refund Policy</a>
                <a href="/policy/shipping">Shipping Policy</a>
                <a href="/policy/terms">Terms</a>
              </div>
              <button type="submit" disabled={!cart.length}>
                Place prepaid order
              </button>
            </form>
          </div>
        )}
      </main>
      <Footer />
    </div>
  )
}

function CategoryLanding({ cartCount, categoryPage, products, onAddToCart, openProduct }) {
  const categoryProducts = products.filter(
    (product) => product.collection?.toLowerCase() === categoryPage.collection.toLowerCase(),
  )
  const fallbackProducts = products.filter((product) =>
    product.category?.toLowerCase().includes(
      ['clothes', 'jewelry', 'accessories', 'lifestyle-products'].includes(categoryPage.slug)
        ? 'fashion'
        : 'household',
    ),
  )
  const visibleProducts = categoryProducts.length ? categoryProducts : fallbackProducts.slice(0, 4)

  return (
    <div className="site category-page">
      <Header cartCount={cartCount} />
      <main>
        <section className="category-landing-hero">
          <motion.div
            className="category-landing-copy"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <p className="eyebrow">Premium category</p>
            <h1>{categoryPage.title}</h1>
            <p>{categoryPage.description}</p>
            <div className="category-landing-actions">
              <button
                className="primary-btn"
                type="button"
                onClick={() => document.getElementById('category-products')?.scrollIntoView({ behavior: 'smooth' })}
              >
                Shop {categoryPage.title}
              </button>
              <a className="ghost-btn" href="/checkout">
                Prepaid checkout
              </a>
            </div>
          </motion.div>
          <motion.div
            className="category-landing-visual"
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.1 }}
          >
            <img src={categoryPage.image} alt={categoryPage.title} />
            <div>
              <span>No COD</span>
              <strong>{categoryPage.promise}</strong>
            </div>
          </motion.div>
        </section>

        <AnimatedSection className="trust-strip">
          {['Curated products', 'Secure prepaid payment', 'Fast dispatch', 'Quality checked'].map(
            (item) => (
              <span key={item}>{item}</span>
            ),
          )}
        </AnimatedSection>

        <AnimatedSection className="section category-product-section" id="category-products">
          <div className="section-heading split">
            <div>
              <p className="eyebrow">Shop collection</p>
              <h2>{categoryPage.title} products ready to convert.</h2>
            </div>
            <p>
              Every product opens a dedicated landing page with reels, reviews, benefits,
              urgency, and prepaid-only checkout.
            </p>
          </div>
          <ProductExplorer products={visibleProducts} onAddToCart={onAddToCart} onOpen={openProduct} />
        </AnimatedSection>

        <AnimatedSection className="section category-story-grid">
          <article>
            <p className="eyebrow">Why this category</p>
            <h2>Made for customers who want clarity before buying.</h2>
            <p>
              This category page guides shoppers from interest to confidence with focused
              products, strong visuals, clear offers, and prepaid trust signals.
            </p>
          </article>
          <article>
            <p className="eyebrow">Prepaid benefit</p>
            <h2>Faster and more secure order handling.</h2>
            <p>
              Orders are prepaid only, helping reduce delivery delays and giving customers a
              cleaner purchase experience from checkout to dispatch.
            </p>
          </article>
        </AnimatedSection>
      </main>
      <Footer />
    </div>
  )
}

function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-top">
        <div>
          <a className="brand footer-brand" href="/">
            <BuyingKartLogo showWordmark />
          </a>
          <p>
            Premium household and fashion products with prepaid-only checkout,
            secure payments, and faster dispatch.
          </p>
        </div>
        <form className="footer-newsletter">
          <label htmlFor="footer-email">Get prepaid offers first</label>
          <div>
            <input id="footer-email" type="email" placeholder="Enter email" />
            <button type="button">Join</button>
          </div>
        </form>
      </div>

      <div className="footer-grid">
        <div>
          <h2>Shop</h2>
          <a href="/category/home-utility">Household Items</a>
          <a href="/category/clothes">Fashion Products</a>
          <a href="/trending">Trending Products</a>
          <a href="/checkout">Prepaid Benefits</a>
        </div>
        <div>
          <h2>Household</h2>
          <a href="/category/massagers">Massagers</a>
          <a href="/category/kitchen-items">Kitchen Items</a>
          <a href="/category/home-utility">Home Utility</a>
          <a href="/category/daily-use-products">Daily-use Products</a>
        </div>
        <div>
          <h2>Fashion</h2>
          <a href="/category/clothes">Clothes</a>
          <a href="/category/jewelry">Jewelry</a>
          <a href="/category/accessories">Accessories</a>
          <a href="/category/lifestyle-products">Lifestyle Products</a>
        </div>
        <div>
          <h2>Support</h2>
          <span>support@buyingkart.store</span>
          <span>Secure prepaid payment</span>
          <span>Dispatch in 24-48 hours</span>
          <strong>No Cash on Delivery</strong>
        </div>
        <div>
          <h2>Policies</h2>
          <a href="/policy/terms">Terms and Conditions</a>
          <a href="/policy/privacy">Privacy Policy</a>
          <a href="/policy/refunds">Refund and Replacement</a>
          <a href="/policy/shipping">Shipping Policy</a>
          <a href="/policy/payment">Razorpay Payment Policy</a>
        </div>
      </div>

      <div className="footer-bottom">
        <span>© 2026 BuyingKart Store. All rights reserved.</span>
        <span>UPI · Cards · Net banking · Wallets</span>
      </div>
    </footer>
  )
}

function Home({ cartCount, products, onAddToCart, openProduct }) {
  const bestSellers = products.filter((item) => item.rating >= 4.8)

  return (
    <div className="site">
      <Header cartCount={cartCount} />
      <main>
        <section className="home-hero">
          <motion.div
            className="hero-copy"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <p className="eyebrow">Prepaid-only premium marketplace</p>
            <h1>Household comfort and fashion drops, curated to convert fast.</h1>
            <p>
              A distinctive shopping experience for smart home utility, kitchen
              essentials, clothes, jewelry, accessories, and lifestyle products.
            </p>
            <div className="hero-actions">
              <a className="primary-btn" href="/trending">
                Explore products
              </a>
              <a className="ghost-btn" href="/checkout">
                Why prepaid
              </a>
            </div>
          </motion.div>
          <motion.div
            className="hero-showcase"
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.1 }}
          >
            {products.slice(0, 3).map((item, index) => (
              <motion.button
                className={`hero-tile tile-${index + 1}`}
                key={item.id}
                onClick={() => openProduct(item.slug)}
                type="button"
                animate={{ y: [0, index % 2 ? -12 : 12, 0] }}
                transition={{ duration: 5 + index, repeat: Infinity, ease: 'easeInOut' }}
              >
                <img src={item.image} alt={item.name} />
                <span>{item.name}</span>
              </motion.button>
            ))}
          </motion.div>
        </section>

        <AnimatedSection className="trust-strip">
          {['100% prepaid orders', 'Secure payment gateway', 'Fast dispatch', 'No COD delays'].map(
            (item) => (
              <span key={item}>{item}</span>
            ),
          )}
        </AnimatedSection>

        <AnimatedSection className="section" id="categories">
          <div className="section-heading">
            <p className="eyebrow">Curated categories</p>
            <h2>Two worlds, one premium storefront.</h2>
          </div>
          <div className="category-grid">
            {categories.map((category) => (
              <motion.article
                className="category-card"
                key={category.id}
                whileHover={{ scale: 1.02 }}
                transition={{ type: 'spring', stiffness: 220, damping: 18 }}
                style={{ '--accent': category.accent }}
              >
                <img src={category.image} alt={category.title} loading="lazy" />
                <div>
                  <h3>{category.title}</h3>
                  <p>{category.description}</p>
                  <div>
                    {category.subcategories.map((item) => (
                      <span key={item}>{item}</span>
                    ))}
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </AnimatedSection>

        <AnimatedSection className="section product-band" id="trending">
          <div className="section-heading split">
            <div>
              <p className="eyebrow">Trending now</p>
              <h2>Product cards built for quick decisions.</h2>
            </div>
            <p>Hover effects, offer clarity, ratings, and strong prepaid checkout intent.</p>
          </div>
          <ProductExplorer products={products} onAddToCart={onAddToCart} onOpen={openProduct} />
        </AnimatedSection>

        <AnimatedSection className="section best-seller">
          <div className="section-heading">
            <p className="eyebrow">Best sellers</p>
            <h2>High-trust products with prepaid benefits highlighted.</h2>
          </div>
          <div className="seller-grid">
            {bestSellers.map((item) => (
              <button key={item.id} onClick={() => openProduct(item.slug)} type="button">
                <img src={item.image} alt={item.name} loading="lazy" />
                <span>{item.badge}</span>
                <strong>{item.name}</strong>
                <em>₹{item.price.toLocaleString('en-IN')} prepaid</em>
              </button>
            ))}
          </div>
        </AnimatedSection>

        <PrepaidSection />
        <Testimonials />
      </main>
      <Footer />
    </div>
  )
}

function PrepaidSection() {
  return (
    <AnimatedSection className="section prepaid-panel" id="prepaid">
      <div>
        <p className="eyebrow">Secure prepaid checkout</p>
        <h2>We accept only prepaid orders for faster and secure delivery.</h2>
        <p>
          Prepaid orders reduce failed deliveries, speed up dispatch, and unlock better
          customer support tracking. Cash on Delivery is not available on this store.
        </p>
      </div>
      <div className="prepaid-benefits">
        {['UPI', 'Cards', 'Net banking', 'Wallets'].map((item) => (
          <span key={item}>{item}</span>
        ))}
      </div>
    </AnimatedSection>
  )
}

function Testimonials() {
  return (
    <AnimatedSection className="section testimonials">
      <div className="section-heading">
        <p className="eyebrow">Customer trust</p>
        <h2>Reviews that make the payment decision easier.</h2>
      </div>
      <div className="testimonial-grid">
        {testimonials.map((item) => (
          <article key={item.name}>
            <p>“{item.text}”</p>
            <strong>{item.name}</strong>
          </article>
        ))}
      </div>
    </AnimatedSection>
  )
}

function ProductLanding({ cartCount, product, onAddToCart }) {
  const discount = Math.round(((product.mrp - product.price) / product.mrp) * 100)
  const story = getProductStory(product)
  const reviews = getProductReviews(product)

  return (
    <div className="site product-page">
      <Header cartCount={cartCount} />
      <main>
        <section className="product-hero">
          <motion.div
            className="product-visual"
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
          >
            <img src={product.image} alt={product.name} />
            <div className="floating-offer">{discount}% off today</div>
          </motion.div>
          <motion.div
            className="product-detail"
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
          >
            <p className="eyebrow">{product.collection}</p>
            <h1>{product.name}</h1>
            <p className="product-headline">{story.headline}</p>
            <div className="landing-price">
              <strong>₹{product.price.toLocaleString('en-IN')}</strong>
              <s>₹{product.mrp.toLocaleString('en-IN')}</s>
              <span>{discount}% prepaid discount</span>
            </div>
            <div className="landing-rating">
              <span>{'★'.repeat(Math.round(product.rating || 5))}</span>
              <strong>{product.rating} rating</strong>
              <em>{product.reviews} reviews</em>
            </div>
            <p className="secure-copy">
              This product is available only on prepaid payment for faster and secure delivery.
            </p>
            <div className="trust-badges">
              <span>Secure payments</span>
              <span>Fast dispatch</span>
              <span>No COD</span>
            </div>
            <PaymentBox product={product} onAddToCart={onAddToCart} />
          </motion.div>
        </section>

        <AnimatedSection className="section gallery">
          <div className="section-heading">
            <p className="eyebrow">Product gallery</p>
            <h2>See the product in real-life contexts.</h2>
          </div>
          <div className="gallery-grid">
            {product.gallery.map((image) => (
              <img src={image} alt={`${product.name} gallery`} key={image} loading="lazy" />
            ))}
          </div>
        </AnimatedSection>

        <ProductReels product={product} onAddToCart={onAddToCart} />

        <ProblemSolution product={product} story={story} />
        <BenefitCards benefits={product.benefits || []} />
        <FeatureSpecs product={product} />
        <TrustSection />
        <CustomerReviews reviews={reviews} />
        <OfferUrgency product={product} discount={discount} onAddToCart={onAddToCart} />

        <AnimatedSection className="section reviews-faq">
          <article>
            <p className="eyebrow">FAQ</p>
            <h2>Questions customers ask before buying.</h2>
            <p>
              Clear answers reduce hesitation and help customers place prepaid orders
              with confidence.
            </p>
          </article>
          <FAQ product={product} />
        </AnimatedSection>
      </main>
      <Footer />
      <div className="sticky-buy">
        <span>₹{product.price.toLocaleString('en-IN')}</span>
        <button type="button" onClick={() => onAddToCart(product, true)}>
          Buy Now - prepaid only
        </button>
      </div>
    </div>
  )
}

function ProductReels({ product, onAddToCart }) {
  const reels = getProductReels(product)

  return (
    <AnimatedSection className="section reels-section">
      <div className="section-heading split">
        <div>
          <p className="eyebrow">Shop reels</p>
          <h2>Short product reels made for quick buying decisions.</h2>
        </div>
        <p>
          Add real videos later from Instagram, YouTube Shorts, or your CDN. These cards are
          ready for product demo reels.
        </p>
      </div>
      <div className="reels-grid">
        {reels.map((reel, index) => (
          <motion.article
            className="reel-card"
            key={`${product.slug}-reel-${reel.url}`}
            whileHover={{ y: -8 }}
            transition={{ type: 'spring', stiffness: 260, damping: 20 }}
          >
            <ReelMedia reel={reel} product={product} index={index} />
            <div className="reel-overlay">
              <button type="button" aria-label={`Play ${product.name} reel ${index + 1}`}>
                Play
              </button>
              <span>{reel.title || ['See It in Action', 'Real Product Demo', 'Watch Before You Buy'][index]}</span>
              <strong>{product.benefits?.[index % product.benefits.length] || product.name}</strong>
            </div>
          </motion.article>
        ))}
      </div>
      <div className="reels-cta">
        <button type="button" onClick={() => onAddToCart(product, true)}>
          Loved it? Order Now
        </button>
      </div>
    </AnimatedSection>
  )
}

function ReelMedia({ reel, product, index }) {
  const url = reel.url || ''
  const isVideo = /\.(mp4|webm|ogg)(\?.*)?$/i.test(url)
  const isInstagram = /instagram\.com/i.test(url)

  if (isVideo) {
    return (
      <video src={url} autoPlay muted loop playsInline title={`${product.name} reel ${index + 1}`} />
    )
  }

  if (isInstagram) {
    return (
      <iframe
        src={url.includes('/embed') ? url : `${url.replace(/\/$/, '')}/embed`}
        title={`${product.name} Instagram reel ${index + 1}`}
        allow="autoplay; encrypted-media; picture-in-picture"
        loading="lazy"
      />
    )
  }

  return <img src={url || product.image} alt={`${product.name} reel ${index + 1}`} loading="lazy" />
}

function ProblemSolution({ product, story }) {
  return (
    <AnimatedSection className="section problem-solution">
      <article>
        <p className="eyebrow">Problem</p>
        <h2>Why customers need this now.</h2>
        <p>{story.problem}</p>
      </article>
      <article>
        <p className="eyebrow">Solution</p>
        <h2>{product.name} makes the decision easy.</h2>
        <p>{story.solution}</p>
      </article>
    </AnimatedSection>
  )
}

function BenefitCards({ benefits }) {
  const icons = ['✦', '✓', '↗', '★']

  return (
    <AnimatedSection className="section benefit-cards-section">
      <div className="section-heading">
        <p className="eyebrow">Key benefits</p>
        <h2>Built around what customers actually care about.</h2>
      </div>
      <div className="benefit-card-grid">
        {benefits.map((benefit, index) => (
          <article key={benefit}>
            <span>{icons[index % icons.length]}</span>
            <h3>{benefit}</h3>
            <p>Simple, useful, and easy to understand before checkout.</p>
          </article>
        ))}
      </div>
    </AnimatedSection>
  )
}

function FeatureSpecs({ product }) {
  const specs = [
    ['Category', product.category],
    ['Collection', product.collection],
    ['Material', product.material || 'Premium quality finish'],
    ['Color', product.color || 'As shown in product images'],
    ['Size', product.size || 'Standard customer-friendly size'],
    ['Seller', product.seller || 'BuyingKart verified seller'],
    ['Delivery', product.deliveryInfo || 'Fast prepaid dispatch'],
    ['Replacement', product.replacementPolicy || 'Replacement support after verification'],
    ['Usage', product.usage || product.useCase],
  ]

  return (
    <AnimatedSection className="section feature-specs">
      <div className="section-heading">
        <p className="eyebrow">Features and details</p>
        <h2>Everything needed before placing a prepaid order.</h2>
      </div>
      <div className="feature-grid">
        {specs.map(([label, value]) => (
          <article key={label}>
            <span>{label}</span>
            <strong>{value}</strong>
          </article>
        ))}
      </div>
    </AnimatedSection>
  )
}

function TrustSection() {
  return (
    <AnimatedSection className="section trust-section">
      {[
        ['Secure prepaid payment', 'Encrypted gateway-ready checkout'],
        ['Fast delivery', 'Prepaid orders dispatch faster'],
        ['Quality checked', 'Packed after basic quality review'],
        ['Easy support', 'Help for order and product issues'],
        ['Customer satisfaction', 'Designed for confident shopping'],
      ].map(([title, text]) => (
        <article key={title}>
          <span>✓</span>
          <h3>{title}</h3>
          <p>{text}</p>
        </article>
      ))}
    </AnimatedSection>
  )
}

function CustomerReviews({ reviews }) {
  return (
    <AnimatedSection className="section customer-reviews">
      <div className="section-heading">
        <p className="eyebrow">Customer reviews</p>
        <h2>Photo-style testimonials that build trust fast.</h2>
      </div>
      <div className="review-card-grid">
        {reviews.map((review) => (
          <article key={`${review.name}-${review.text}`}>
            {review.image && <img src={review.image} alt={review.name} loading="lazy" />}
            <div>
              <span>{'★'.repeat(review.rating || 5)}</span>
              <p>“{review.text}”</p>
              <strong>{review.name}</strong>
            </div>
          </article>
        ))}
      </div>
    </AnimatedSection>
  )
}

function OfferUrgency({ product, discount, onAddToCart }) {
  return (
    <AnimatedSection className="section offer-urgency">
      <div>
        <p className="eyebrow">Limited-time prepaid offer</p>
        <h2>{discount}% off ends soon.</h2>
        <p>
          Only {product.inventory} left in stock. Place a prepaid order now to unlock faster
          dispatch and secure delivery updates.
        </p>
      </div>
      <div className="countdown-card">
        <span>Offer timer</span>
        <strong>02 : 18 : 44</strong>
        <em>Free shipping on prepaid checkout</em>
        <button type="button" onClick={() => onAddToCart(product, true)}>
          Buy Now
        </button>
      </div>
    </AnimatedSection>
  )
}

function PaymentBox({ product, onAddToCart }) {
  return (
    <section className="payment-box" id="checkout">
      <h2>Prepaid checkout</h2>
      <p>Pay securely using UPI, cards, net banking, or wallets. Cash on Delivery is unavailable.</p>
      <button type="button" onClick={() => onAddToCart(product, true)}>
        Buy Now - ₹{product.price.toLocaleString('en-IN')}
      </button>
      <small>Payment gateway ready: connect Razorpay, Stripe, or Cashfree keys in production.</small>
    </section>
  )
}

function FAQ({ product }) {
  const questions = getProductFaqs(product)

  return (
    <article className="faq">
      <p className="eyebrow">FAQ</p>
      {questions.map(({ question, answer }) => (
        <details key={question}>
          <summary>{question}</summary>
          <p>{answer}</p>
        </details>
      ))}
    </article>
  )
}

function Admin({ products, setProducts }) {
  const emptyForm = {
    name: '',
    category: 'Household Items',
    collection: '',
    headline: '',
    price: '',
    mrp: '',
    inventory: '',
    image: '',
    gallery: '',
    badge: 'New',
    material: '',
    color: '',
    size: '',
    usage: '',
    benefits: '',
    features: '',
    reels: '',
    faqs: '',
    reviews: '',
  }
  const [form, setForm] = useState(emptyForm)
  const [editingId, setEditingId] = useState(null)

  const saveProduct = (event) => {
    event.preventDefault()
    const slug = form.name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '')
    const payload = {
      ...form,
      id: editingId || Date.now(),
      slug,
      price: Number(form.price),
      mrp: Number(form.mrp),
      inventory: Number(form.inventory),
      rating: 4.8,
      reviews: 0,
      gallery: splitLines(form.gallery).length ? splitLines(form.gallery) : [form.image, form.image, form.image],
      benefits: splitLines(form.benefits).length
        ? splitLines(form.benefits)
        : ['Premium quality', 'Fast prepaid dispatch', 'Customer-loved design'],
      features: splitLines(form.features).length
        ? splitLines(form.features)
        : ['Editable product details', 'Inventory tracking', 'Offer pricing'],
      reels: splitLines(form.reels).slice(0, 3).map((url, index) => ({
        url,
        title: ['See It in Action', 'Real Product Demo', 'Watch Before You Buy'][index],
      })),
      faqs: parseFaqs(form.faqs),
      customerReviews: parseReviews(form.reviews),
      useCase: form.usage || 'Designed for high-converting product landing pages.',
    }

    setProducts((current) =>
      editingId ? current.map((item) => (item.id === editingId ? payload : item)) : [payload, ...current],
    )
    setEditingId(null)
    setForm(emptyForm)
  }

  const editProduct = (product) => {
    setEditingId(product.id)
    setForm({
      name: product.name,
      category: product.category,
      collection: product.collection,
      headline: product.headline || '',
      price: product.price,
      mrp: product.mrp,
      inventory: product.inventory,
      image: product.image,
      gallery: (product.gallery || []).join('\n'),
      badge: product.badge,
      material: product.material || '',
      color: product.color || '',
      size: product.size || '',
      usage: product.usage || product.useCase || '',
      benefits: (product.benefits || []).join('\n'),
      features: (product.features || []).join('\n'),
      reels: (product.reels || []).map((reel) => reel.url).join('\n'),
      faqs: (product.faqs || []).map((faq) => `${faq.question}|${faq.answer}`).join('\n'),
      reviews: (product.customerReviews || [])
        .map((review) => `${review.name}|${review.text}|${review.image || ''}`)
        .join('\n'),
    })
  }

  return (
    <div className="site admin-page">
      <Header />
      <main className="admin-layout">
        <section className="admin-intro">
          <p className="eyebrow">Admin dashboard</p>
          <h1>Manage products, prepaid orders, inventory, pricing, and categories.</h1>
          <p>Order status view is prepaid-only by design. No COD fields are included.</p>
        </section>

        <form className="admin-form" onSubmit={saveProduct}>
          <h2>{editingId ? 'Edit product' : 'Add product'}</h2>
          {Object.keys(emptyForm).map((key) =>
            key === 'category' ? (
              <label key={key}>
                Category
                <select value={form.category} onChange={(event) => setForm({ ...form, category: event.target.value })}>
                  <option>Household Items</option>
                  <option>Fashion Products</option>
                </select>
              </label>
            ) : ['gallery', 'benefits', 'features', 'reels', 'faqs', 'reviews', 'usage', 'headline'].includes(key) ? (
              <label key={key}>
                {key}
                <textarea
                  value={form[key]}
                  placeholder={
                    key === 'reels'
                      ? 'Add 2-3 Instagram reel embed links or MP4 video links, one per line'
                      : key === 'faqs'
                        ? 'Question|Answer, one FAQ per line'
                        : key === 'reviews'
                          ? 'Name|Review text|Image URL, one review per line'
                          : 'One item per line'
                  }
                  onChange={(event) => setForm({ ...form, [key]: event.target.value })}
                />
              </label>
            ) : (
              <label key={key}>
                {key}
                <input
                  required
                  value={form[key]}
                  type={['price', 'mrp', 'inventory'].includes(key) ? 'number' : 'text'}
                  onChange={(event) => setForm({ ...form, [key]: event.target.value })}
                />
              </label>
            ),
          )}
          <button type="submit">{editingId ? 'Update product' : 'Add product'}</button>
        </form>

        <section className="admin-products">
          {products.map((product) => (
            <article key={product.id}>
              <img src={product.image} alt={product.name} />
              <div>
                <h3>{product.name}</h3>
                <p>{product.category} · {product.collection}</p>
                <span>₹{product.price.toLocaleString('en-IN')} · Stock {product.inventory} · Prepaid active</span>
              </div>
              <button type="button" onClick={() => editProduct(product)}>
                Edit
              </button>
              <button type="button" onClick={() => setProducts((items) => items.filter((item) => item.id !== product.id))}>
                Delete
              </button>
            </article>
          ))}
        </section>
      </main>
      <Footer />
    </div>
  )
}

export default App
