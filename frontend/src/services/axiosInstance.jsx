import axios from "axios"

const instance = axios.create({
    baseURL: "http://localhost:2000/api",
    withCredentials:true
})

//checks if user is login or not
instance.interceptors.request.use((config)=>{
    const token = localStorage.getItem("token")
    if(token){
        config.headers.Authorization = `Bearer ${token}`
    }

    return config

})

//only gives data if only user is login
//when token expires 
//successfull response
instance.interceptors.response.use( 
    res=>res,
    //err i.e., token expired
    async error=>{
        const originalRequest = error.config //while doing which operation you got that error is given by "error.config"
        if(error.response.status == 400 && !originalRequest._retry){ //retrying request sent to backend 
            originalRequest._retry=true
            //asking backend to create new token as we got error
            try{
                await axios.post("http:/localhost:2000/api/seller/refresh-token",{},{ //taking the details of login user, telling that even if user is expired it is the same user.
                    withCredentials:true
                })
                .then((res)=>{
                    localStorage.setItem("token",res.data.accessToken) //takes accessToken from backend in sellerRoutes
                    originalRequest.headers.Authorization = `Bearer ${res.data.accessToken}`
                    return instance(originalRequest)
                })
            }
            catch(err){
                localStorage.removeItem("token")
                window.location.href="/login"
            }
        }
        return Promise(error)
    }
)

export  default instance