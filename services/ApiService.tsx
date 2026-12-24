import axios from "axios";

const api = axios.create({
    baseURL: "https://localhost:32769/api/",
});


// api.interceptors.request.use((request)) => {
//     const token = localStorage.getItem("token");

//     if(token){

//     }
//     console.log("Request:", request);
// })

export default api;