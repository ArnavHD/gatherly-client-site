import axios from "axios";
import useAuth from "./useAuth";
// import React from 'react';

const axiosInstance = axios.create({
  baseURL: "https://gatherly-server-site.vercel.app",
});

const useAxiosSecure = () => {
  const { user, signOutUser } = useAuth();

  axiosInstance.interceptors.request.use((config) => {
    config.headers.authorization = `Bearer ${user.accessToken}`;
    return config;
  });
  //response interseptor
  axiosInstance.interceptors.response.use(
    (response) => {
      return response;
    },
    (error) => {
      if (error.status === 401 || error.status === 403) {
        signOutUser()
          .then(() => {
            console.log("sign out user for 401 status code");
          })
          .catch((error) => {
            console.log(error);
          });
      }
      return Promise.reject(error);
    },
  );

  return axiosInstance;
};

export default useAxiosSecure;
