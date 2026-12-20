import React from 'react'
import { useState } from 'react'
import '../style/form.scss';
import { Link, useNavigate } from 'react-router';
import { useAuth } from '../hooks/useAuth';

const Login = () => {

  const { user, loading, handleLogin } = useAuth();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  if(loading){
    return(
      <main>
        <h3>Loading...</h3>
      </main>
    )
  }

  const handleSubmit = async(e) => {
    e.preventDefault()

    await handleLogin(username, password);
    console.log("user logged in");
    navigate('/feed');
  }
  
  return (
    <main>
      <div className="form-container">
        <h1>Login</h1>
        <form onSubmit={handleSubmit}>
          <input 
            type="text" 
            name='username' 
            placeholder='Enter username' 
            value={username}
            onChange={e => setUsername(e.target.value)}
          />
          <input 
            type="text" 
            name='password' 
            placeholder='Enter Password' 
            value={password}
            onChange={e => setPassword(e.target.value)}
          />

          <button className='button primary-button'>Login</button>
        </form>

        <p>Don't have an account? <Link to={'/register'}>Create One.</Link></p>
      </div>
    </main>
  )
}

export default Login