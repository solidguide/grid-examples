import { useRef, useState } from "react"
import {
  reactCellRenderer,
  SolidGuideGrid,
  type CellRenderContext,
  type ColumnDef,
  type GridTheme,
  type SolidGuideGridRef
} from "@solidguide/grid-react"
import { createOrders, type Order } from "./orders"

const currency = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" })

function StatusPill({ row }: CellRenderContext<Order>) {
  return <span className={`pill pill--${row.status.toLowerCase()}`}>{row.status}</span>
}

// Outside the component, so re-renders never recreate the grid.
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
  { id: "status", field: "status", title: "Status", width: 120, editable: false, cellRenderer: reactCellRenderer(StatusPill) }
]

export function App() {
  const grid = useRef<SolidGuideGridRef<Order>>(null)
  const [orders] = useState(() => createOrders(10_000))
  const [theme, setTheme] = useState<GridTheme>("light")
  const [changedRows, setChangedRows] = useState(0)

  return (
    <main>
      <h1>Orders</h1>
      <p>10,000 rows. Sort from a header, filter from the header menu, and double-click a cell to edit it.</p>
      <div className="toolbar">
        <button type="button" onClick={() => setTheme(theme === "light" ? "dark" : "light")}>
          {theme === "light" ? "Dark theme" : "Light theme"}
        </button>
        <button type="button" onClick={() => grid.current?.setSort([])}>
          Clear sort
        </button>
        <span>{changedRows === 1 ? "1 changed row" : `${changedRows} changed rows`}</span>
      </div>
      <SolidGuideGrid
        ref={grid}
        rowId="id"
        columns={columns}
        data={orders}
        theme={theme}
        containerClassName="grid"
        onChange={() => setChangedRows(grid.current?.getChangedRows().length ?? 0)}
      />
    </main>
  )
}
