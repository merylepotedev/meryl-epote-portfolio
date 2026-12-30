import { useMemo, useState } from 'react';

const products = [
  { id: 1, name: 'Wireless Headphones', price: 39.99, category: 'Electronics' },
  { id: 2, name: 'Everyday Backpack', price: 29.50, category: 'Accessories' },
  { id: 3, name: 'Desk Lamp', price: 18.75, category: 'Home' },
  { id: 4, name: 'Mechanical Keyboard', price: 59.00, category: 'Electronics' }
];

export default function App() {
  const [cart, setCart] = useState({});
  const count = Object.values(cart).reduce((a, b) => a + b, 0);
  const total = useMemo(() => products.reduce((sum, p) => sum + p.price * (cart[p.id] || 0), 0), [cart]);

  function add(id) { setCart(current => ({ ...current, [id]: (current[id] || 0) + 1 })); }
  function remove(id) {
    setCart(current => {
      const next = { ...current };
      if ((next[id] || 0) <= 1) delete next[id]; else next[id]--;
      return next;
    });
  }

  return <main>
    <header><div><p className="eyebrow">SHOPLITE DEMO STORE</p><h1>Good finds. Simple shopping.</h1></div><div className="cart">Cart <b>{count}</b></div></header>
    <section className="intro"><h2>Featured products</h2><p>A small React storefront demonstrating product listing and cart state.</p></section>
    <section className="products">{products.map(p => <article className="card" key={p.id}>
      <div className="tile">{p.category === 'Electronics' ? '⌁' : p.category === 'Home' ? '⌂' : '▣'}</div>
      <small>{p.category}</small><h3>{p.name}</h3><strong>${p.price.toFixed(2)}</strong>
      <button onClick={() => add(p.id)}>Add to cart</button>
      {!!cart[p.id] && <div className="quantity"><button className="sub" onClick={() => remove(p.id)}>−</button><span>{cart[p.id]} in cart</span><button className="sub" onClick={() => add(p.id)}>+</button></div>}
    </article>)}</section>
    <aside><b>Cart total</b><strong>${total.toFixed(2)}</strong></aside>
    <footer>Demo project • React + Vite • Checkout is not connected to a payment provider.</footer>
  </main>;
}
