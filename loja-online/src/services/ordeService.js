const STORAGE_KEY = "orders"

export function getOrders() {
  const orders = localStorage.getItem(STORAGE_KEY)
  return orders ? JSON.parse(orders) : []
}

export function saveOrder(order) {
  const existingOrders = getOrders()
  const updatedOrders = [...existingOrders, order]
  localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedOrders))
}