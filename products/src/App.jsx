import { useState, useEffect } from 'react'
import './App.css'

function App() {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [page, setPage] = useState(1)
  const [hasNextPage, setHasNextPage] = useState(false)

  const fetchProducts = async (pageNumber = 1) => {
    setLoading(true)
    try {
      const response = await fetch(`https://api.freeapi.app/api/v1/public/randomproducts?page=${pageNumber}&limit=10`)
      if (!response.ok) throw new Error('Failed to fetch products')
      const result = await response.json()
      
      if (pageNumber === 1) {
        setProducts(result.data.data)
      } else {
        setProducts(prev => [...prev, ...result.data.data])
      }
      
      setHasNextPage(result.data.nextPage)
      setPage(pageNumber)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchProducts(1)
  }, [])

  return (
    <div className="store-container">
      <header className="store-header">
        <div className="logo">🛒 ShopMaster</div>
        <p>Discover our latest collection of premium products</p>
      </header>

      <main className="product-list">
        <div className="product-grid">
          {products.map((product) => (
            <div key={product.id} className="product-card">
              <div className="product-image-container">
                <img src={product.thumbnail} alt={product.title} className="product-image" />
                {product.discountPercentage > 0 && (
                  <span className="discount-badge">-{product.discountPercentage}%</span>
                )}
              </div>
              <div className="product-info">
                <span className="product-category">{product.category}</span>
                <h2 className="product-title">{product.title}</h2>
                <p className="product-description">{product.description}</p>
                <div className="product-price-row">
                  <span className="price">${product.price}</span>
                  <button className="add-btn">Add to Cart</button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {loading && (
          <div className="loading-state">
            <div className="loader"></div>
            <p>Loading products...</p>
          </div>
        )}

        {error && (
          <div className="error-state">
            <p>Error: {error}</p>
            <button onClick={() => fetchProducts(1)}>Try Again</button>
          </div>
        )}

        {hasNextPage && !loading && (
          <div className="pagination">
            <button 
              className="load-more-btn"
              onClick={() => fetchProducts(page + 1)}
            >
              Load More Products
            </button>
          </div>
        )}
      </main>

      <footer className="store-footer">
        <p>&copy; 2024 ShopMaster. Powered by <a href="https://freeapi.app" target="_blank" rel="noreferrer">FreeAPI</a></p>
      </footer>
    </div>
  )
}

export default App
