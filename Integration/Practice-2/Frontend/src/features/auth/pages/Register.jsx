import React, { useState } from 'react'
import { Eye, EyeOff } from 'lucide-react';
import { Link, useNavigate } from 'react-router';
import { useAuth } from '../hooks/useAuth';

const Register = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [email, setEmail] = useState("");

  const [showPassword, setShowPassword] = useState(false);
  const { loading, handleRegister }= useAuth();

  const navigate = useNavigate();

  if(loading) return(<h2>Loading...</h2>);

  const registerHandle = async(e) => {
    e.preventDefault();

    try {
      const res = await handleRegister(username, email, password);
      console.log(res);
      navigate('/login');
    } catch (error) {
      console.error("Registration Failed: ", error);
    }
  }
  
  return (
    <main>
        <div className="form-container">
          <h1>Register</h1>
          <form onSubmit={registerHandle}>
            <input 
              type="text" 
              name="email" 
              value={email} 
              onChange={e => setEmail(e.target.value)} 
              placeholder='Enter your email'
            />
            <input 
              type="text" 
              name="username" 
              value={username} 
              onChange={e => setUsername(e.target.value)} 
              placeholder='Enter username' 
            />

            <div className="password-field">
              <input 
                type={showPassword ? "text" : "password"}
                name='password' 
                value={password}
                onChange={e => setPassword(e.target.value)}
                placeholder='Enter Password'
              />
              <span onClick={() => setShowPassword(!showPassword)}>
                {showPassword ? <EyeOff /> : <Eye /> }
              </span>
            </div>
            <button type='submit'>Submit</button>
          </form>
          <p>Already have an account? <Link to={'/login'} className='toggleAuthForm'>Login</Link></p>
        </div>
    </main>
  )
}

export default Register