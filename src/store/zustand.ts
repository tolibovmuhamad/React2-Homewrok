import { create } from 'zustand'

export const todo = create((set, get) => ({
    data1: [
        { id: 1, name: "Алексей", email: "alex@example.com" },
        { id: 2, name: "Мария", email: "maria@example.com" },
        { id: 3, name: "Дмитрий", email: "dima@example.com" },
        { id: 4, name: "Елена", email: "elena@example.com" },
        { id: 5, name: "Нурлан", email: "nurlan@example.com" },
        { id: 6, name: "София", email: "sofia@example.com" }
    ],

    deleteUser1: (id) => set((state) => ({
        data1: state.data1.filter((el) => el.id != id)
    })),

    addUser1: (newuser) => set((state) => ({
        data1: [...state.data1, newuser]
    })),

    editUser1: (newuser) => set((state) => ({
        data1: state.data1.map((el) => el.id == newuser.id ? {...el, ...newuser} : el)
    }))
    
}))


