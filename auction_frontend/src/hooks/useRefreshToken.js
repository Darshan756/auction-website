import useAuth from "./useAuth";
import axios from "axios";
import getCsrf from "../csrf/getCsrf";
import { useCallback } from "react";

export const useRefreshToken = () => {
  const refresh =   useCallback(async() => {
     const csrfToken = getCsrf()

    try {
      const res = await axios.post("http://localhost:8000/api/refresh",{},{
        headers:{
          'X-CSRFToken':csrfToken
        },
        withCredentials:true
      });

      if (res.status === 200) {
        const newAccessToken = res.data.access_token || res.data.access;
        console.log(newAccessToken)
 
        return  newAccessToken
      }
      
     return null
    } catch (error) {
      console.error("Failed to refresh token:", error.response?.data || error.message);
      return null;
    }
  },[]);

  return refresh;
};
