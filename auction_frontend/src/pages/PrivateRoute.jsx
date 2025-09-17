import React, { useEffect } from 'react'
import useAuth from '../hooks/useAuth'
import { useNavigate } from "react-router-dom";
const PrivateRoute = ({children}) => {
    const {user,loading,isLoggedIn} = useAuth()
    const navigate = useNavigate()
   useEffect(() =>{
     if(!loading && !isLoggedIn ) {
        navigate('/auth/signin')
    }
 },[loading,navigate,isLoggedIn,])
 if(loading){
    return <p>Loading ..</p>
 }
  return children
}

export default PrivateRoute