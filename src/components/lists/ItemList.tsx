import { useShoppingList } from "../../store/useShoppingList"
import formatRupiah from "../../helpers/formatCurrency"

export default function ItemList() {
    const { items, removeItem } = useShoppingList()

    if (items.length === 0) return <p className="opacity-60">Belum ada Item.</p>

    return (
        <table className="w-full text-sm border-collapse">
            <thead>
                <tr className="border-b">
                    <th className="py-2 text-left">Produk</th>
                    <th className="py-2">Qty</th>
                    <th className="py-2">Harga</th>
                    <th className="py-2">Subtotal</th>
                    <th></th>
                </tr>
            </thead>
            <tbody>
                {items.map((item) => (
                    <tr key={item.id} className="border-b">
                        <td className="py-2">{item.name}</td>
                        <td className="text-center">{item.qty}</td>
                        <td className="text-right">{formatRupiah(item.unitPrice)}</td>
                        <td className="text-right">{formatRupiah(item.unitPrice * item.qty)}</td>
                        <td className="text-right">
                            <button 
                                className="px-2 py-1 text-xs rounded bg-rose-600 text-white"
                                onClick={() => removeItem(item.id)}
                            >
                                Hapus
                            </button>
                        </td>
                    </tr>
                ))}
            </tbody>
        </table>
    )
}