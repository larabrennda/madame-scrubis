import { useCart } from "../context/CartContext"
import { useState } from "react"



function ProductCard({product,onSelect }){
  const {addToCart} = useCart()
  

    return(
         <div className="bg-white rounded-xl shadow-md p-4 hover:shadow-lg transition" onClick={onSelect}>
      <img
        src={product.image}
        alt={product.name}
        className="w-full h-48 object-cover rounded-lg"
      />

      <h3 className="mt-4 text-lg font-semibold">
        {product.name}
      </h3>

      <p className="text-green-600 font-bold mt-2">
        R$ {product.price}
      </p>

      <button  onClick={()=>addToCart(product)} className="mt-4 w-full bg-green-500 text-white py-2 rounded-lg hover:bg-green-600 transition">
        Adicionar ao carrinho
      </button>
    </div>

    )
}

export default ProductCard