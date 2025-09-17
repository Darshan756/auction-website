import { useState, useEffect, createContext } from "react";
import { useRefreshToken } from "../hooks/useRefreshToken";
import useAxiosPrivate from "../hooks/useAxiosPrivate";

const AuthContext = createContext({
  user: null,
  accessToken: null,
  csrfToken: null,
  loading: true,
  setUser: () => {},
  setAccessToken: () => {},
  setCsrfToken: () => {},
  setLoading: () => {},
  isLoggedIn: false,
});

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [accessToken, setAccessToken] = useState(null);
  const [csrfToken, setCsrfToken] = useState(null);
  const [loading, setLoading] = useState(true);
  const refresh = useRefreshToken();
  const axiosPrivateInstance = useAxiosPrivate()
  const isLoggedIn = !!accessToken && !!user
  
  useEffect(() => {
    let isMounted = true;
   

    const initAuth = async () => {
      try {
        console.log("🔄 Silent refresh starting...");
        const token = await refresh();

        if (token && isMounted) {
          setAccessToken(token);
        } else if (isMounted) {
          setAccessToken(null);
          setUser(null)
        }
      } catch (err) {
        console.error("❌ Refresh failed:", err);
        if (isMounted) {
          setAccessToken(null);
          setUser(null)
        }
      } finally {
        if (isMounted) setLoading(false);
      }
    };

   
    initAuth();
    return () => {
      isMounted = false;
    };
  }, [refresh]);
   
useEffect(() =>{
      const getUser = async () =>{
        if(!accessToken){
         setUser(null)
         return;
        }
            try {
            const res = await axiosPrivateInstance.get('/profile')
            if(res.status === 200){
              setUser({
                name:res.data?.name,
                email:res.data?.email,
                role:res.data?.role
              })
            }
         } catch (error) {
          console.error(error)
           setUser(null)
         }
        }
        getUser()

      },[accessToken,axiosPrivateInstance])


  const context = {
    user,
    accessToken,
    csrfToken,
    loading,
    setUser,
    setAccessToken,
    setCsrfToken,
    setLoading,
    isLoggedIn,
  };

  return (
    <>
      {/* Loading overlay */}
      {loading && (
        <div
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            width: "100vw",
            height: "100vh",
            backgroundColor: "rgba(255, 255, 255, 0.6)",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            zIndex: 9999,
          }}
        >
          <div
            style={{
              width: "3rem",
              height: "3rem",
              border: "4px solid rgba(0,0,0,0.1)",
              borderTop: "4px solid #3498db",
              borderRadius: "50%",
              animation: "spin 1s linear infinite",
            }}
          />
        </div>
      )}

      <style>
        {`
          @keyframes spin {
            0% { transform: rotate(0deg); }
            100% { transform: rotate(360deg); }
          }
        `}
      </style>

      <AuthContext.Provider value={context}>
        {!loading && children}
      </AuthContext.Provider>
    </>
  );
};

export default AuthContext;
