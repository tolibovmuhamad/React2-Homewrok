import axios from 'axios'
import { create } from 'zustand'

const Api = 'https://to-dos-api.softclub.tj/api/to-dos'

export const useData = create((set, get) => ({
    data: [],
    getUser: async () => {
        try {
            const {data} = await axios.get(Api)
            set(() => ({data: data.data}))
        } catch (error) {
            console.error(error);
        }
    }
    
}))