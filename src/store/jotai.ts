import { atom } from "jotai";

export const dataAtom = atom([
    { id: 1, city: "Душанбе", age: 28 },
    { id: 2, city: "Москва", age: 25 },
    { id: 3, city: "Минск", age: 32 },
    { id: 4, city: "Алматы", age: 22 },
    { id: 5, city: "Бишкек", age: 29 },
    { id: 6, city: "Ташкент", age: 26 }
])

export const deleteAtom = atom(null, (get, set, id) => {
    const data = get(dataAtom)
    set(dataAtom, data.filter((user) => user.id !== id))
})


export const addAtom = atom(null, (get, set, newuser) => {
    const data = get(dataAtom)
    set(dataAtom, [...data, newuser])
})

export const editAtom = atom(null, (get, set, newuser) => {
    const data = get(dataAtom)
    set(dataAtom, data.map((user) => user.id == newuser.id ? {...user, ...newuser} : user))
})