import { ofetch } from "ofetch";


const BASE_URL= process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:5000';

const apiClient = ofetch.create({
    baseURL : BASE_URL,
    credentials: "include" //sets cookies in browser and sends them on every request
})

export default apiClient;