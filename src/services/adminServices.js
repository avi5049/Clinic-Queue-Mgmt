import { api } from "./api";

export async function getAllUsers(){
    const response = await api.get("/admin/users");
    console.log(response);
    return response.data; 
}

export async function getAllClinic(){
    const response = await api.get("/admin/clinic");
    return response.data; 
}

export async function insertUser(data){
    const response = await api.post("/admin/users",data)
    return response.data; 
}

