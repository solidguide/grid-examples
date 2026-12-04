export interface Order {
  id: number
  customer: string
  country: string
  product: string
  quantity: number
  price: number
  status: "Paid" | "Pending" | "Refunded"
}
