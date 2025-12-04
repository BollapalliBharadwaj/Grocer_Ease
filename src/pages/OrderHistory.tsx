import { useEffect, useState } from 'react'
import axios from 'axios'

type OrderItem = {
  id: string;
  name: string;
  price: number;
  image: string;
  qty: number;
}

type Order = {
  id?: number;
  orderId: string;
  createdAt: string;
  total: number;
  address: string;
  items: OrderItem[];
}

const API_URL = 'http://localhost:4000/orders';

export default function OrderHistory() {
  const [orders, setOrders] = useState<Order[]>([])
  const [loading, setLoading] = useState<boolean>(false)
  const [error, setError] = useState<string | null>(null)
  const [form, setForm] = useState<Order>({
    orderId: '',
    createdAt: '',
    total: 0,
    address: '',
    items: [],
  })
  const [editingId, setEditingId] = useState<number | null>(null)

  useEffect(() => {
    let ignore = false
    const fetchOrders = async () => {
      setLoading(true)
      setError(null)
      try {
        const res = await axios.get<Order[]>(API_URL)
        if (!ignore) setOrders(res.data)
      } catch (err) {
        console.error(err)
        if (!ignore) setError('Could not load orders. Make sure JSON-Server is running.')
      } finally {
        if (!ignore) setLoading(false)
      }
    }
    fetchOrders()
    return () => {
      ignore = true
    }
  }, [])

  const onChange = (field: keyof Order, value: any) => {
    setForm(prev => ({ ...prev, [field]: value }))
  }

  const resetForm = () => {
    setForm({
      orderId: '',
      createdAt: '',
      total: 0,
      address: '',
      items: [],
    })
    setEditingId(null)
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!form.orderId || !form.createdAt) {
      setError('Order ID and date/time are required.')
      return
    }
    setError(null)

    try {
      if (editingId != null) {
        const res = await axios.put<Order>(`${API_URL}/${editingId}`, {
          ...form,
          id: editingId,
        })
        setOrders(prev => prev.map(o => (o.id === editingId ? res.data : o)))
      } else {
        const res = await axios.post<Order>(API_URL, form)
        setOrders(prev => [...prev, res.data])
      }
      resetForm()
    } catch (err) {
      console.error(err)
      setError('Failed to save order.')
    }
  }

  const handleEdit = (order: Order) => {
    setEditingId(order.id ?? null)
    setForm({
      orderId: order.orderId,
      createdAt: order.createdAt,
      total: order.total,
      address: order.address,
      items: order.items || [],
    })
  }

  const handleDelete = async (id?: number) => {
    if (id == null) return
    try {
      await axios.delete(`${API_URL}/${id}`)
      setOrders(prev => prev.filter(o => o.id !== id))
    } catch (err) {
      console.error(err)
      setError('Failed to delete order.')
    }
  }

  return (
    <div className="px-6 md:px-12 py-8 space-y-8">
      <h1 className="text-2xl font-semibold">Order History (JSON-Server)</h1>
      <p className="text-sm opacity-80 max-w-2xl">
        This section is backed by <code className="px-1 py-0.5 rounded bg-black/5 dark:bg-white/10">JSON-Server</code>.
        You can <span className="font-medium">create</span>, <span className="font-medium">read</span>,
        <span className="font-medium">update</span>, and <span className="font-medium">delete</span> user order records using Axios.
      </p>

      <div className="grid gap-6 md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]">
        <form onSubmit={handleSubmit} className="card p-6 space-y-4">
          <h2 className="text-lg font-semibold mb-2">
            {editingId != null ? 'Edit order' : 'Add an order record'}
          </h2>
          {error && (
            <div className="text-sm text-red-600 dark:text-red-400 mb-2">
              {error}
            </div>
          )}
          <div className="space-y-2">
            <label className="block text-sm font-medium">
              Order ID
              <input
                className="mt-1 input w-full"
                value={form.orderId}
                onChange={e => onChange('orderId', e.target.value)}
                placeholder="#ORD-12345"
              />
            </label>
          </div>
          <div className="space-y-2">
            <label className="block text-sm font-medium">
              Date / Time
              <input
                className="mt-1 input w-full"
                value={form.createdAt}
                onChange={e => onChange('createdAt', e.target.value)}
                placeholder="2025-11-26 14:30"
              />
            </label>
          </div>
          <div className="space-y-2">
            <label className="block text-sm font-medium">
              Total amount
              <input
                type="number"
                className="mt-1 input w-full"
                value={form.total}
                onChange={e => onChange('total', Number(e.target.value) || 0)}
                placeholder="1499"
              />
            </label>
          </div>
          <div className="space-y-2">
            <label className="block text-sm font-medium">
              Address
              <textarea
                className="mt-1 input w-full min-h-[60px]"
                value={form.address}
                onChange={e => onChange('address', e.target.value)}
                placeholder="Flat / Street / City / PIN"
              />
            </label>
          </div>
          <div className="flex items-center gap-3 pt-2">
            <button type="submit" className="btn-primary px-4 py-2 text-sm">
              {editingId != null ? 'Update order' : 'Save order'}
            </button>
            {editingId != null && (
              <button
                type="button"
                className="btn-soft px-3 py-2 text-sm"
                onClick={resetForm}
              >
                Cancel edit
              </button>
            )}
          </div>
        </form>

        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold">Saved orders</h2>
            {loading && <div className="text-xs opacity-70">Loading…</div>}
          </div>
          {orders.length === 0 && !loading && (
            <div className="card p-6 text-sm opacity-80">
              No order history yet. Use the form to add a record.
            </div>
          )}
          <div className="space-y-3">
            {orders.map(order => (
              <div key={order.id} className="card p-4 flex flex-col gap-2">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <div className="font-medium">{order.orderId}</div>
                    <div className="text-xs opacity-70">{order.createdAt}</div>
                  </div>
                  <div className="text-sm px-2 py-0.5 rounded-full bg-leaf/10 text-leaf">
                    ₹{order.total.toFixed(2)}
                  </div>
                </div>
                {order.address && (
                  <p className="text-xs opacity-80 mt-1">
                    {order.address}
                  </p>
                )}
                {order.items && order.items.length > 0 && (
                  <div className="mt-1 text-xs opacity-80">
                    <span className="font-semibold">Items:</span>{' '}
                    {order.items.map(it => `${it.name} × ${it.qty}`).join(', ')}
                  </div>
                )}
                <div className="mt-3 flex gap-2">
                  <button
                    type="button"
                    className="btn-soft px-3 py-1 text-xs"
                    onClick={() => handleEdit(order)}
                  >
                    Edit
                  </button>
                  <button
                    type="button"
                    className="btn-soft px-3 py-1 text-xs text-red-600 dark:text-red-400"
                    onClick={() => handleDelete(order.id)}
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
