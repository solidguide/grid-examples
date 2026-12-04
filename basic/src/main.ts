import { createGrid, type ColumnDef } from "@solidguide/grid"
import "@solidguide/grid/styles.css"
import "./style.css"
import type { Order } from "./types"

const customers = ["Acme Corp", "Globex", "Initech", "Umbrella", "Hooli", "Stark Industries", "Wayne Enterprises", "Wonka Industries"]
const countries = ["United States", "Germany", "India", "Japan", "Brazil", "Canada", "France", "Australia"]
const products = ["Laptop", "Monitor", "Keyboard", "Mouse", "Headset", "Webcam", "Dock", "Chair"]
const statuses: Order["status"][] = ["Paid", "Paid", "Paid", "Pending", "Refunded"]

// Deterministic sample data, so every run shows the same rows.
function createOrders(count: number): Order[] {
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

const currency = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" })

const columns: ColumnDef<Order>[] = [
  { id: "id", field: "id", title: "Order", width: 100, pinned: "left" },
  { id: "customer", field: "customer", title: "Customer", width: 180 },
  { id: "country", field: "country", title: "Country", width: 150 },
  { id: "product", field: "product", title: "Product", width: 130 },
  { id: "quantity", field: "quantity", title: "Qty", width: 80 },
  { id: "price", field: "price", title: "Price", width: 110, valueFormatter: ({ value }) => currency.format(value as number) },
  {
    id: "total",
    title: "Total",
    width: 120,
    valueGetter: (row) => row.quantity * row.price,
    valueFormatter: ({ value }) => currency.format(value as number)
  },
  { id: "status", field: "status", title: "Status", width: 110 }
]

createGrid("#grid", {
  rowId: "id",
  columns,
  data: createOrders(10_000),
  theme: "system",
  statusBar: true
})
