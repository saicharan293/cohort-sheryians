import React, { useState } from 'react'
import { Eye, EyeOff } from 'lucide-react'
import useAuth from '../hooks/useAuth';
import { useNavigate } from 'react-router';

const Register = () => {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [showPassword, setShowPassword] = useState(false);

  const {loading, handleRegister} = useAuth();

  const navigate = useNavigate();

  const handleSubmit = async(e) => {
    e.preventDefault();
    try {
      const res = await handleRegister(username, email, password);
      console.log(res);
      navigate('/login');
    } catch (error) {
      console.error('Registration failed: ',error)
    }
  }

  if(loading){
    return (
      <main>
        <h1>Loading...</h1>
      </main>
    )
  }
  
  return (
    <main>
      <div className='form-container'>
        <h1>Register</h1>
        <form onSubmit={handleSubmit}>
          <input 
            type="text" 
            name='username' 
            value={username} 
            onChange={(e) => setUsername(e.target.value)} 
            placeholder='Enter username'
          />
          <input 
            type="text" 
            name='email' 
            value={email} 
            onChange={e => setEmail(e.target.value)} 
            placeholder='Enter email'
          />

          <div className="input-field">
            <input 
              type={showPassword ? "text" : "password"} 
              name='password' 
              value={password} 
              onChange={(e) => setPassword(e.target.value)} 
              placeholder='Enter Password'
            />
            <span onClick={() => setShowPassword(!showPassword)}>
              {showPassword ? <EyeOff /> : <Eye /> }
            </span>
          </div>

          <button className='button primary-button'>
            Register
          </button>
        </form>
      </div>
    </main>
  )
}

export default Register