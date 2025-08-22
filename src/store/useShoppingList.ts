import { nanoid } from "nanoid";
import { create } from "zustand";
import { persist } from "zustand/middleware";


export type Unit = 'pcs' | 'dus' | 'renceng' | 'pak' | 'kg' | 'liter'

export interface Item {
    id: string;
    name: string;
    unitPrice: number;
    qty: number;
    unit: Unit;
}

interface ShoppingListState {
    items: Item[]
    addItem: (item: Omit<Item, 'id'>) => void
    updateItem: (id: string, item: Partial<Item>) => void
    removeItem: (id: string) => void
    clear: () => void
}

// Make Store Zustand
export const useShoppingList = create<ShoppingListState>()(
    persist(
        (set) => ({
            items: [],
            addItem: (item) => 
                set((state) => ({
                    items: [...state.items, {...item, id: nanoid()}],
                })),
            updateItem: (id, newItem) =>
                set((state) => ({
                    items: state.items.map((i) => 
                        i.id === id ? {...i, ...newItem} : i
                    ),
                })),
            removeItem: (id) => 
                set((state) => ({
                    items: state.items.filter((i) => i.id !== id),
                })),
            clear: () => set({ items: [] }),
        }),
        { name: 'shopping-list' }
    )
)