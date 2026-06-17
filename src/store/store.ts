import axios from "axios";
import { atom } from "jotai";
import { loadable } from "jotai/utils";

const API = 'https://69e0b6db29c070e6597be76a.mockapi.io/Users'

const refreshAtom = atom(true)
export const getAtom = atom(async (get) => {
    try {
        get(refreshAtom)
        const { data } = await axios.get(API)
        return data
    } catch (error) {
        console.error(error);
    }
})

export const deleteAtom = atom(null, async (get, set, id) => {
    try {
        await axios.delete(`${API}/${id}`)
        set(refreshAtom, (prev) => !prev)
    } catch (error) {
        console.error(error);
    }
})


export const getLoadingAtom = loadable(getAtom)