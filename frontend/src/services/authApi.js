import axios from 'axios';

const API = axios.create({
  baseURL:"http://localhost:3000/auth",
  withCredentials:true
})

//Register
export const registerUser = async(data)=>{
    const response = await API.post("/register",data);
    return response.data;
}

export const loginUser = async(data)=>{
    const response = await API.post("/login",data);
    return response.data;
}
