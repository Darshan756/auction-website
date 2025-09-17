import { useEffect } from 'react';
import useAuth from '../hooks/useAuth';
import useAxiosPrivate from '../hooks/useAxiosPrivate';

const Dashboard = () => {
  const axiosPrivateInstance = useAxiosPrivate();
  const { setUser, user, isLoggedIn,accessToken } = useAuth();
 

  console.log(user)
  console.log(accessToken)
  console.log(isLoggedIn)

  return (
    <div>
      <h1>User details</h1>
      {user ? (
        <>
          <p>{user.name}</p>
          <p>{user.email}</p>
          <p>{user.role}</p>
        </>
      ) : (
        <p>No user found</p>
      )}
    </div>
  );
};

export default Dashboard;
