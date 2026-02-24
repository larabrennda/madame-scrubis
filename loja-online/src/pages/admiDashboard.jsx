import { useNavigate } from "react-router";
import { useContext } from "react";
import { StoreContext } from "../context/storeContext";
import { getOrders } from "../services/ordeService";
import { useMemo } from "react";
import { useState } from "react";

export default function adminDashBoard(){
    const navigate = useNavigate();
    const { storeConfig, setStoreConfig } = useContext(StoreContext)
    const [activeTab,setActiveTab] = useState("config")

    const handleLogout = () => {
    localStorage.removeItem("adminAuth")
    navigate("/admin")
    }

    const orders = getOrders()

    const today = new Date().toISOString().split("T")[0]

    const totalOrders = orders.length
    console.log(totalOrders)

    const todayOrders = orders.filter(order =>
    order.date.startsWith(today)
    ).length

    const productCount = {}

    orders.forEach(order => {

        order.items.forEach(item => {

            if (!productCount[item.name]) {
            productCount[item.name] = 0
            }

            productCount[item.name] += item.quantity

        })

    })

    const sortedProducts = Object.entries(productCount).sort((a, b) => b[1] - a[1])

    const mostSold = sortedProducts[0]
    const leastSold = sortedProducts[sortedProducts.length - 1]
 return(

    <div className="min-h-screen p-6 bg-gray-100">
      <div className="max-w-3xl mx-auto bg-white p-6 rounded-xl shadow-md">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold">Painel Administrativo</h2>
          <button
            onClick={handleLogout}
            className="text-red-500"
          >
            Sair
          </button>
        </div>

         <div className="flex gap-4 border-b mb-6">
            <button
                onClick={() => setActiveTab("config")}
                className={`pb-2 ${
                activeTab === "config"
                    ? "border-b-2 border-blue-500 font-semibold"
                    : "text-gray-500"
                }`}
            >
                Configurações
            </button>

            <button
                onClick={() => setActiveTab("reports")}
                className={`pb-2 ${
                activeTab === "reports"
                    ? "border-b-2 border-blue-500 font-semibold"
                    : "text-gray-500"
                }`}
            >
                Relatórios
            </button>
    </div>

    {activeTab === "config" && (
      <div>
        <div className="space-y-4">

         <div>
            <label className="block font-semibold">Nome da Loja</label>
            <input
                type="text"
                value={storeConfig.storeName}
                onChange={(e) =>
                    setStoreConfig({ ...storeConfig, storeName: e.target.value })
                }
                className="w-full border p-2 rounded"
                />
            </div>

            <div>
                <label className="block font-semibold">Número WhatsApp</label>
                <input
                type="text"
                value={storeConfig.phoneNumber}
                onChange={(e) =>
                    setStoreConfig({ ...storeConfig, phoneNumber: e.target.value })
                }
                className="w-full border p-2 rounded"
                placeholder="5511999999999"
                />
            </div>

         </div>
      </div>
    )}

    {activeTab === "reports" && (
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

            <div className="bg-gray-50 p-4 rounded-lg shadow">
                <h3 className="text-lg font-semibold">Total de Pedidos</h3>
                <p className="text-2xl font-bold">{totalOrders}</p>
            </div>

            <div className="bg-gray-50 p-4 rounded-lg shadow">
                <h3 className="text-lg font-semibold">Pedidos Hoje</h3>
                <p className="text-2xl font-bold">{todayOrders}</p>
            </div>

            <div className="bg-gray-50 p-4 rounded-lg shadow">
                <h3 className="text-lg font-semibold">Produto Mais Vendido</h3>
                <p className="text-xl font-bold">
                {mostSold ? `${mostSold[0]} (${mostSold[1]})` : "Nenhum"}
                </p>
            </div>

            <div className="bg-gray-50 p-4 rounded-lg shadow">
                <h3 className="text-lg font-semibold">Produto Menos Vendido</h3>
                <p className="text-xl font-bold">
                {leastSold ? `${leastSold[0]} (${leastSold[1]})` : "Nenhum"}
                </p>
            </div>

        </div>
    )}

        
      </div>
    </div>
  )
}
