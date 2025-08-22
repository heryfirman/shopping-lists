// import { useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from '/vite.svg'
// import './App.css'

import ItemForm from "./components/forms/ItemForm"
import ItemList from "./components/lists/ItemList"
import TotalFooter from "./components/lists/TotalFooter"
// import { useShoppingList } from "./store/useShoppingList"

function App() {
  // const { items, addItem, removeItem, clear } = useShoppingList()

  return (
    <main className="min-h-dvh bg-slate-50 text-slate-900 dark:bg-slate-900 dark:text-slate-50">
      <div className="mx-auto max-w-3xl p-6">
        <header className="mb-6">
          <h1 className="text-2xl font-bold">Shopping Lists</h1>
          <p className="text-sm opacity-70">Hallo</p>
        </header>

        <ItemForm />
        <ItemList />
        <TotalFooter />
        
        {/* <section className="space-y-4 rounded-2xl border border-slate-200/60 p-2 bg-white shadow-sm dark:bg-slate-900 dark:text-slate-50">
          <button
            className="rouded px-4 py-2 text-white bg-blue-600"
            onClick={() => addItem({ name: 'Produk Tes', unitPrice: 10000, qty: 2, unit: 'pcs' })}
          >
            Tambah Data Produk
          </button>
          <button
            className="rouded bg-red-600 px-4 py-2 text-white"
            onClick={clear}
          >
            Hapus List Produk
          </button>

          <ul className="divide-y divide-slate-200">
            {items.map((item) => (
              <li key={item.id} className="flex items-center justify-between py-2">
                <span>{item.name} ({item.qty}) - ({item.unit})</span>
                <button
                  className="rounded bg-rose-500 px-2 py-1 text-sm text-white"
                  onClick={() => removeItem(item.id)}
                >
                  Hapus
                </button>
              </li>
            ))}
          </ul>
        </section> */}

      </div>
    </main>
  )
}

export default App
