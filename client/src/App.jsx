import { useEffect, useState } from 'react'

import './App.css'

import LoginPage from './component/LoginPage.jsx'
import axios from './utils/Axios.js';
import TaskPage from './component/TaskPage.jsx';

function App() {

  const [user, setUser] = useState(null);
  const [token, setToken] = useState(null);


  useEffect(() => {
    getToken();
  }, []);

  useEffect(() => {
    getToken();
    if (token) {
      axios.get('/users').then((response) => {
        console.log('Fetched user data:', response.data);
        setUser(response.data);
      }).catch((error) => {
        console.error('Error fetching user data:', error);
        setUser(null);
        setToken(null);
        localStorage.removeItem('token');
      });
    }
  }, [token]);



  const getToken = () => {
    const storedToken = localStorage.getItem('token');
    axios.defaults.headers.common['Authorization'] = `Bearer ${storedToken}`;
    console.log("Stored Token:", storedToken);
    if (storedToken) {
      setToken(storedToken);
    }
  };


  return (
    <>
      {!user ? (
        <LoginPage setToken={setToken} />
      ) : (
        <TaskPage />
      )}
    </>
  )
}

export default App
