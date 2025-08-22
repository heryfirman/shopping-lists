import { useShoppingList } from "../../store/useShoppingList"
import formatRupiah from "../../helpers/formatCurrency"

export default function TotalFooter() {
    const { items, clear } = useShoppingList()
    const total = items.reduce((sum, i) => sum + i.unitPrice * i.qty, 0)

    return (
        <div className="flex items-center justify-between mt-4 p-4 rounded-xl border">
            <span>Total: {formatRupiah(total)}</span>
            <button
                onClick={clear}
                className="px-3 py-1 rounded bg-red-600 text-white"
            >
                Clear All
            </button>
        </div>
    )
}