import { api } from "./api"

export const loginService = async (data) => {
    console.log("Sendind data: ",data);

    const response = await api.post('/auth/login', data);
    if(!response.error){
        localStorage.setItem("token", response.data.token);
        const userData = JSON.parse(atob(response.data.token.split(".")[1]));
        localStorage.setItem("user", JSON.stringify(userData));
    }else{
        console.log("Error :", error);
   
    }
    return response.data;

}

export const logoutService = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
}

export const getUserData = () => {
    return JSON.parse(localStorage.getItem("user"));
}

export const getToken = () => {
    return localStorage.getItem("token");
}



