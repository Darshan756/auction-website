import React from 'react'
import Home from './pages/Home'
import { createBrowserRouter,RouterProvider } from 'react-router-dom'
import SignIn from './pages/auth/SignIn'
import SignUp from './pages/auth/SignUp'
import useAuth from './hooks/useAuth'
import PrivateRoute from './pages/PrivateRoute'
import Dashboard from './pages/Dashboard'
import PublicRoute from './pages/PublicRoute'
import RootLayout from './pages/RootLayout'
import About from './pages/About'
import Contact from './pages/Contact'
import ActivationLink from './pages/auth/ActivationLink'
import ActivationSuccess from './pages/auth/ActivationSuccess'
import ActivationFailure from './pages/auth/ActivationFailure'
import Auctions from './pages/Auctions'
const App = () => {
  
const  router = createBrowserRouter(
    [
      {
        path:'/',
        element:<RootLayout />,
        children:[
          {index:true,element:<Home />},
          {path:'/dashboard',element:<PrivateRoute><Dashboard /></PrivateRoute>},
          {path:'/about',element:<About />},
          {path:'/contact',element:<Contact />},
          {path:'/auctions',element:<Auctions />}
        ]
      },
      {
        path:'/auth',
        element:<RootLayout />,
        children:[
          {path:'signin',element:<PublicRoute><SignIn /></PublicRoute>},
          {path:'signup',element:<PublicRoute><SignUp /></PublicRoute>},
        
        ]
      },
      {
        path:'/info',
        children:[
          {path:'activation-info',element:<ActivationLink />},
          {path:'activation-success',element:<ActivationSuccess />},
          {path:'activation-failed',element:<ActivationFailure />},
        ]
      }
    ]
  )
  return (
    <>
    <RouterProvider  router={router}/>
    
    </>
  )
}

export default App