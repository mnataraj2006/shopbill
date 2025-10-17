
import React, { useState, useMemo } from 'react'
import ItemRow from './ItemRow.jsx'
const defaultItem = () => ({ id: Date.now() + Math.random(), name: '', qty: 1, price: 0 })

export default function App() {
  const [items, setItems] = useState([defaultItem()])
  const [discountPercent, setDiscountPercent] = useState(0)
  const [taxPercent, setTaxPercent] = useState(0)

  const subtotal = useMemo(() => items.reduce((s, it) => s + it.qty * it.price, 0), [items])
  const discount = useMemo(() => (subtotal * discountPercent) / 100, [subtotal, discountPercent])
  const taxed = useMemo(() => (subtotal - discount) * (taxPercent / 100), [subtotal, discount, taxPercent])
  const total = useMemo(() => subtotal - discount + taxed, [subtotal, discount, taxed])

  function updateItem(id, changed) {
    setItems(prev => prev.map(it => it.id === id ? changed : it))
  }
  function removeItem(id) {
    setItems(prev => prev.filter(it => it.id !== id))
  }
  function addItem() {
    setItems(prev => [...prev, defaultItem()])
  }

  return (
    <div className="container">
      <h1>Shopping Bill Calculator</h1>

      <div className="items">
        {items.map(item => (
          <ItemRow
            key={item.id}
            item={item}
            onChange={changed => updateItem(item.id, changed)}
            onRemove={() => removeItem(item.id)}
          />
        ))}
      </div>

      <div className="controls">
        <button onClick={addItem}>Add Item</button>
        <label>
          Discount %
          <input type="number" value={discountPercent} onChange={e => setDiscountPercent(Number(e.target.value))} />
        </label>
        <label>
          Tax %
          <input type="number" value={taxPercent} onChange={e => setTaxPercent(Number(e.target.value))} />
        </label>
      </div>

      <div className="bill">
        <h2>Final Bill</h2>
        <div className="row"><span>Subtotal</span><span>₹{subtotal.toFixed(2)}</span></div>
        <div className="row"><span>Discount</span><span>-₹{discount.toFixed(2)}</span></div>
        <div className="row"><span>Tax</span><span>₹{taxed.toFixed(2)}</span></div>
        <div className="row total"><strong>Total</strong><strong>₹{total.toFixed(2)}</strong></div>
      </div>
    </div>
  )
}
