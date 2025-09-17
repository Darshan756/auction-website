import { useEffect } from "react";
import { axiosPrivateInstance } from "../axios";
import useAuth from "./useAuth";
import { useRefreshToken } from "./useRefreshToken";

let refreshPromise = null;

const useAxiosPrivate = () => {
  const { accessToken, setAccessToken } = useAuth();
  const refresh = useRefreshToken();

  useEffect(() => {
    const requestIntercept = axiosPrivateInstance.interceptors.request.use(
      (config) => {
        if (!config.headers["Authorization"]) {
          config.headers["Authorization"] = `Bearer ${accessToken}`;
        }
        return config;
      },
      (error) => Promise.reject(error)
    );

    const responseIntercept = axiosPrivateInstance.interceptors.response.use(
      (response) => response,
      async (error) => {
        const prevRequest = error?.config;

        if (
          (error?.response?.status === 401 ||
            error?.response?.status === 403) &&
          !prevRequest?.sent
        ) {
          prevRequest.sent = true;

          if (!refreshPromise) {
            refreshPromise = refresh()
              .then((newAccessToken) => {
                if (newAccessToken) {
                  setAccessToken(newAccessToken);
                }
                return newAccessToken;
              })
              .finally(() => {
                refreshPromise = null;
              });
          }

          const newAccessToken = await refreshPromise;

          if (!newAccessToken) {
            setAccessToken(null);
            return Promise.reject(error);
          }

          prevRequest.headers["Authorization"] = `Bearer ${newAccessToken}`;
          return axiosPrivateInstance(prevRequest);
        }

        return Promise.reject(error);
      }
    );

    return () => {
      axiosPrivateInstance.interceptors.request.eject(requestIntercept);
      axiosPrivateInstance.interceptors.response.eject(responseIntercept);
    };
  }, [accessToken, setAccessToken, refresh]);

  return axiosPrivateInstance;
};

export default useAxiosPrivate;
