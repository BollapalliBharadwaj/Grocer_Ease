
import { useEffect, useState } from 'react'
import axios from 'axios'

type Product = {
  id?: number;
  name: string;
  price: number;
  category: string;
  image: string;
}

const API_URL = 'http://localhost:3000/products'

export default function AdminProducts() {
  const [products, setProducts] = useState<Product[]>([])
  const [form, setForm] = useState<Product>({
    name: '',
    price: 0,
    category: '',
    image: '',
  })
  const [editingId, setEditingId] = useState<number | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)

  const load = async () => {
    try {
      setLoading(true)
      const res = await axios.get<Product[]>(API_URL)
      setProducts(res.data)
    } catch (err) {
      console.error(err)
      setError('Failed to load products.')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    load()
  }, [])

  const resetForm = () => {
    setForm({
      name: '',
      price: 0,
      category: '',
      image: '',
    })
    setEditingId(null)
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target
    setForm(prev => ({
      ...prev,
      [name]: name === 'price' ? Number(value) || 0 : value,
    }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!form.name || !form.category) {
      setError('Name and category are required.')
      return
    }
    setError(null)

    try {
      if (editingId != null) {
        const res = await axios.put<Product>(`${API_URL}/${editingId}`, {
          ...form,
          id: editingId,
        })
        setProducts(prev =>
          prev.map(p => (p.id === editingId ? res.data : p)),
        )
      } else {
        const res = await axios.post<Product>(API_URL, form)
        setProducts(prev => [...prev, res.data])
      }
      resetForm()
    } catch (err) {
      console.error(err)
      setError('Failed to save product.')
    }
  }

  const handleEdit = (product: Product) => {
    setEditingId(product.id ?? null)
    setForm({
      name: product.name,
      price: product.price,
      category: product.category,
      image: product.image,
    })
    setError(null)
  }

  const handleDelete = async (id?: number) => {
    if (id == null) return
    if (!confirm('Delete this product?')) return
    try {
      await axios.delete(`${API_URL}/${id}`)
      setProducts(prev => prev.filter(p => p.id !== id))
    } catch (err) {
      console.error(err)
      setError('Failed to delete product.')
    }
  }

  return (
    <div className="max-w-5xl mx-auto px-4 py-8 space-y-6">
      <h1 className="text-2xl font-bold mb-2">Product Management</h1>
      <p className="opacity-70 text-sm mb-4">
        Add, edit, or remove products. These are stored in <code>db.json</code> under the <code>products</code> key via JSON Server.
      </p>

      <form onSubmit={handleSubmit} className="card p-6 space-y-4">
        <h2 className="text-lg font-semibold">
          {editingId != null ? 'Edit product' : 'Add a new product'}
        </h2>

        {error && (
          <div className="text-sm text-red-600 dark:text-red-400">
            {error}
          </div>
        )}

        <div className="grid md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium">
              Name
              <input
                className="mt-1 input w-full"
                name="name"
                value={form.name}
                onChange={handleChange}
                placeholder="Product name"
              />
            </label>
          </div>
          <div>
            <label className="block text-sm font-medium">
              Category
              <input
                className="mt-1 input w-full"
                name="category"
                value={form.category}
                onChange={handleChange}
                placeholder="e.g. Fruits, Vegetables"
              />
            </label>
          </div>
          <div>
            <label className="block text-sm font-medium">
              Price (₹)
              <input
                className="mt-1 input w-full"
                name="price"
                type="number"
                min={0}
                value={form.price}
                onChange={handleChange}
              />
            </label>
          </div>
          <div>
            <label className="block text-sm font-medium">
              Image URL
              <input
                className="mt-1 input w-full"
                name="image"
                value={form.image}
                onChange={handleChange}
                placeholder="https://..."
              />
            </label>
          </div>
        </div>

        <div className="flex gap-2">
          <button type="submit" className="btn-primary">
            {editingId != null ? 'Update product' : 'Add product'}
          </button>
          {editingId != null && (
            <button
              type="button"
              className="btn-soft"
              onClick={resetForm}
            >
              Cancel edit
            </button>
          )}
        </div>
      </form>

      <section className="card p-6 space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold">All products</h2>
          {loading && <span className="text-sm opacity-70">Loading...</span>}
        </div>
        {products.length === 0 ? (
          <p className="text-sm opacity-70">No products yet. Add one above.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="min-w-full text-sm">
              <thead className="border-b border-slate-200/60 dark:border-slate-700/60">
                <tr className="text-left">
                  <th className="py-2 pr-4">ID</th>
                  <th className="py-2 pr-4">Name</th>
                  <th className="py-2 pr-4">Category</th>
                  <th className="py-2 pr-4">Price</th>
                  <th className="py-2 pr-4">Image</th>
                  <th className="py-2 pr-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody>
                {products.map(p => (
                  <tr key={p.id} className="border-b border-slate-100/60 dark:border-slate-800/60">
                    <td className="py-2 pr-4">{p.id}</td>
                    <td className="py-2 pr-4">{p.name}</td>
                    <td className="py-2 pr-4">{p.category}</td>
                    <td className="py-2 pr-4">₹{p.price}</td>
                    <td className="py-2 pr-4">
                      {p.image && (
                        <img
                          src={p.image}
                          alt={p.name}
                          className="h-10 w-10 object-cover rounded-lg"
                        />
                      )}
                    </td>
                    <td className="py-2 pr-4 text-right space-x-2">
                      <button
                        className="btn-soft text-xs"
                        onClick={() => handleEdit(p)}
                      >
                        Edit
                      </button>
                      <button
                        className="btn-danger text-xs"
                        onClick={() => handleDelete(p.id)}
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  )
}
