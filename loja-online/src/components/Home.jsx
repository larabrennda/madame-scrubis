import { useState } from 'react'
import { products } from '../data/Products'
import ProductCard from './ProductCard'
import Cart from "./Cart"


import { useCart } from '../context/CartContext'
import { useContext } from "react"
import { StoreContext } from '../context/storeContext'



function Home() {
 const {cart,addToCart} = useCart()
 const [isCartOpen, setIsCartOpen] = useState(false)
 const [activeCategory, setActiveCategory] = useState("camisa")
 const [selectedProduct, setSelectedProduct] = useState(null)
  const [selectedSize, setSelectedSize] = useState("")


 const totalItems = cart.reduce(
  (acc, item) => acc + item.quantity,
  0
)
const filteredProducts = products.filter(
  product => product.category === activeCategory
)


const { storeConfig } = useContext(StoreContext)
  return (
    <>
     <div className="min-h-screen bg-gray-100 ">

      <header className=" sticky  top-0 bg-white shadow-md px-6 py-4 flex items-center justify-between">
        <h1 className="text-2xl font-bold">
          {storeConfig.storeName}
        </h1>

        <div  onClick={()=> setIsCartOpen(true)}  
        className="flex items-center gap-2 relative cursor-pointer">
          <span className="text-2xl">🛒</span>

          

          {totalItems > 0 && (
            <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs font-bold w-5 h-5 flex items-center justify-center rounded-full">
              {totalItems}
            </span>
          )}
       </div>
      </header>

          {isCartOpen && (
                <>
                  {/* Overlay */}
                  <div
                    onClick={() => setIsCartOpen(false)}
                    className="fixed inset-0 bg-black bg-opacity-40 z-40"
                  ></div>

                  {/* Drawer */}
                  <div className="fixed right-0 top-0 h-full w-80 bg-white shadow-lg z-50 p-6 overflow-y-auto">
                    <button
                      onClick={() => setIsCartOpen(false)}
                      className="mb-4 text-red-500"
                    >
                      Fechar
                    </button>

                    <Cart />
                  </div>
                </>
            )}
      {/* Conteúdo */}
    
      <main className="max-w-6xl mx-auto p-6">

          <div className="flex gap-4 mb-6 ">
              {["camisa", "short", "tenis", "bone"].map(cat => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-4 py-2 rounded ${
                    activeCategory === cat
                      ? "bg-black text-white"
                      : "bg-gray-200"
                  }`}
                >
                  {cat.toUpperCase()}
                </button>


              ))}
        </div>
            <h2 className="text-xl font-semibold mb-6">
              Produtos
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
              {filteredProducts.map(product => (
                <ProductCard  key={product.id} product={product} onSelect={() => setSelectedProduct(product)}/>
              ))}
        </div>
          {selectedProduct && (
              <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center z-50">
                <div className="bg-white p-6 rounded-xl w-96">

                  <h2 className="text-xl font-bold mb-2">
                    {selectedProduct.name}
                  </h2>

                  <p className="mb-4">
                    R$ {selectedProduct.price}
                  </p>

                  <div className="mb-4">
                    <p className="font-semibold mb-2">Selecione o tamanho:</p>

                    <div className="flex gap-2 flex-wrap">
                      {selectedProduct.sizes.map(size => (
                        <button
                          key={size}
                          onClick={() => setSelectedSize(size)}
                          className={`px-3 py-1 border rounded ${
                            selectedSize === size
                              ? "bg-black text-white"
                              : ""
                          }`}
                        >
                          {size}
                        </button>
                      ))}
                    </div>
                  </div>

                  <button
                    disabled={!selectedSize}
                    onClick={() => {
                      addToCart({
                        ...selectedProduct,
                        selectedSize
                      })
                      setSelectedProduct(null)
                      setSelectedSize("")
                    }}
                    className="w-full bg-green-500 text-white p-2 rounded disabled:bg-gray-300"
                  >
                    Adicionar ao Carrinho
                  </button>

                  <button
                    onClick={() => setSelectedProduct(null)}
                    className="w-full mt-2 text-red-500"
                  >
                    Cancelar
                  </button>

                </div>
              </div>
            )}
          
      </main>
           
    </div>
  
    </>
  )
}

export default Home
