import React from 'react'


export default function ItemRow({ item, onChange, onRemove }) {
return (
<div className="item-row">
<input
type="text"
value={item.name}
placeholder="Item name"
onChange={e => onChange({ ...item, name: e.target.value })}
/>
<input
type="number"
min="0"
value={item.qty}
onChange={e => onChange({ ...item, qty: Number(e.target.value) })}
/>
<input
type="number"
min="0"
step="0.01"
value={item.price}
onChange={e => onChange({ ...item, price: Number(e.target.value) })}
/>
<button className="remove" onClick={onRemove}>Remove</button>
</div>
)
}