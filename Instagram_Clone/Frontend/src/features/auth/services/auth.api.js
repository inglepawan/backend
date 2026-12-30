import axios from "axios";

// the repetative code so create instance using axios to avoid writing the code again and again
const api = axios.create({   
    baseURL : "http://localhost:3000/api/auth",
    withCredentials : true
})

export async function register(username, password){
    try {
        const response = await api.post("/register",{
            username,
            password
        })
        return response.data

    } 
    catch (error) {
        throw error       
    }
}


export async function login(username, password){
    try {
        const response = await api.post("/login",{
            username,
            password
        })
        return response.data

    } 
    catch (error) {
        throw error
    }
}

export async function getMe(){
    try {
        const response = await api.post("/get-me")
        return response.data
    } catch (error) {
        throw err
    }
}