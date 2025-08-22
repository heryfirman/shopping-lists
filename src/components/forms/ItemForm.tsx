import { useState } from "react";
import { useShoppingList, type Unit } from "../../store/useShoppingList";

const units: Unit[] = ['pcs', 'dus', 'renceng', 'pak', 'kg', 'liter']

export default function ItemForm() {
    const [name, setName] = useState("")
    const [unitPrice, setUnitPrice] = useState(0)
    const [qty, setQty] = useState(1)
    const [unit, setUnit] = useState<Unit>("pcs")
    
    const addItem = useShoppingList((s) => s.addItem)

    const handleSumbit = (e: React.FormEvent) => {
        e.preventDefault()
        if (!name.trim() || unitPrice <= 0 || qty <= 0) return
        addItem({ name, unitPrice, qty, unit })
        setName("")
        setUnitPrice(0)
        setQty(1)
        setUnit('pcs')
    }

    return (
        <form onSubmit={handleSumbit} className="mb-4 p-4 space-y-2 rounded-xl border shadow-sm">
            <div className="flex flex-col gap-2 md:flex-row">
                <input 
                    type="text" 
                    placeholder="Nama Produk" 
                    value={name} 
                    onChange={(e) => setName(e.target.value)}
                    className="flex-1 px-2 py-1 rounded border"
                    required
                />
                <input 
                    type="number" 
                    placeholder="Harga"
                    value={unitPrice} 
                    onChange={(e) => setUnitPrice(Number(e.target.value))}
                    className="w-28 px-2 py-1 rounded border"
                    required
                />
                <input 
                    type="number" 
                    min={1}
                    value={qty} 
                    onChange={(e) => setQty(Number(e.target.value))}
                    className="w-20 px-2 py-1 rounded border text-white"
                    required
                />
                <select 
                    className="w-24 px-2 py-1 rounded border text-white"
                    value={unit}
                    onChange={(e) => setUnit(e.target.value as Unit)}
                >
                    {units.map((u) => (
                        <option key={u} value={u} className="bg-slate-900">{u}</option>
                    ))}
                </select>
                <button type="submit" className="px-4 py-1 rounded bg-blue-600 text-white">Tambah</button>
            </div>
        </form>
    )
}