import React, { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthProvider';

function Dashboard() {
  const navigate = useNavigate();
  const { isAuthenticated , user } = useAuth();

  useEffect(()=>{
    if(!isAuthenticated){
      navigate("/auth/login");
    }
  },[])

  return (
    <div>
      Welcome Home! This is Dashboard Page
    </div>
  )
}

export default Dashboard
