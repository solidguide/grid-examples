export interface Order {
  id: number
  customer: string
  country: string
  product: string
  quantity: number
  price: number
  status: "Paid" | "Pending" | "Refunded"
}

const customers = ["Acme Corp", "Globex", "Initech", "Umbrella", "Hooli", "Stark Industries", "Wayne Enterprises", "Wonka Industries"]
const countries = ["United States", "Germany", "India", "Japan", "Brazil", "Canada", "France", "Australia"]
const products = ["Laptop", "Monitor", "Keyboard", "Mouse", "Headset", "Webcam", "Dock", "Chair"]
const statuses: Order["status"][] = ["Paid", "Paid", "Paid", "Pending", "Refunded"]

// Deterministic sample data, so every run shows the same rows.
export function createOrders(count: number): Order[] {
  return Array.from({ length: count }, (_, index) => ({
    id: 1000 + index,
    customer: customers[(index * 7) % customers.length],
    country: countries[(index * 3) % countries.length],
    product: products[(index * 5) % products.length],
    quantity: 1 + ((index * 13) % 20),
    price: 20 + ((index * 37) % 980),
    status: statuses[(index * 11) % statuses.length]
  }))
}
