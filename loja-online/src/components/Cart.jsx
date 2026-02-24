import { useCart } from "../context/CartContext";
import { saveOrder } from "../services/ordeService";
import { useContext } from "react"
import { StoreContext } from "../context/storeContext";


function Cart (){
    const {
        cart,
        removeFromCart,
        increaseQuantity,
        decreaseQuantity
    }= useCart()

  
   

    const { storeConfig } = useContext(StoreContext)
     function handleCheckout(){
      const rawPhone = storeConfig.phoneNumber

        const cleanedPhone = rawPhone
            .replace(/\D/g, "") // remove tudo que não for número
            .trim()

         
        let message = "Olá! Gostaria de fazer o seguinte pedido:%0A%0A"

         cart.forEach(item=> {
             message += `• ${item.name} (x${item.quantity}) - R$ ${(item.price * item.quantity).toFixed(2)}%0A`
                
        })
        const total = cart.reduce(
            (acc, item) => acc + item.price * item.quantity,
            0
        )
          console.log(storeConfig.phoneNumber)
          message += `%0ATotal: R$ ${total.toFixed(2)}%0A`;
          message += "%0AObrigado!";
          window.open(`https://wa.me/${cleanedPhone}?text=${message}`, "_blank")
  }
    
  
  const handleCompleteOrder = () => {

  const order = {
    id: Date.now(),
    date: new Date().toISOString(),
    items: cart,
    totalItems: cart.reduce(
      (acc, item) => acc + item.quantity,
      0
    )
  }
  console.log(order)

  saveOrder(order)
  handleCheckout()
}

 const total = cart.reduce(
            (acc, item) => acc + item.price * item.quantity,
            0
        )
 
return(
     <div className="bg-white shadow-lg p-6 rounded-xl">
      <h2 className="text-xl font-bold mb-4">Carrinho</h2>

      {cart.length === 0 && (
        <p className="text-gray-500">Seu carrinho está vazio</p>
      )}

      {cart.map(item => (
        <div
          key={item.id}
          className="flex justify-between items-center mb-4 border-b pb-2"
        >
          <div>
            <h3 className="font-semibold"> {item.name} - {item.selectedSize} </h3>
            <p className="text-sm text-gray-600">
              R$ {item.price}
            </p>

            <div className="flex items-center gap-2 mt-2">
              <button
                onClick={() => decreaseQuantity(item.id)}
                className="bg-gray-200 px-2 rounded"
              >
                -
              </button>

              <span>{item.quantity}</span>

              <button
                onClick={() => increaseQuantity(item.id)}
                className="bg-gray-200 px-2 rounded"
              >
                +
              </button>
            </div>
          </div>
           


          <button
            onClick={() => removeFromCart(item.id)}
            className="text-red-500"
          >
            Remover
          </button>
        </div>
      ))}

      {cart.length > 0 && (
        <>
          <div className="mt-4 font-bold text-lg">
            Total: R$ {total.toFixed(2)}
          </div>

          <button  type="button" onClick={handleCompleteOrder}   className="mt-4 w-full bg-green-600 text-white py-2 rounded-lg hover:bg-green-700 transition">
            Finalizar pelo WhatsApp
          </button>
        </>
      )}
    </div>
)

}

export default Cart