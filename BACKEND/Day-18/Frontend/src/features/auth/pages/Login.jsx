import React, { useState } from 'react'
import '../css/form.scss';
import { Link, useNavigate } from 'react-router';
import { Eye, EyeOff } from 'lucide-react'
import { useAuth } from '../hooks/useAuth';


const Login = () => {

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const { handleLogin,loading } = useAuth();
  const navigate = useNavigate();

  if(loading){
    return(
      <h2>Loading...</h2>
    )
  }

  const handleSubmit = async(e) =>{
    e.preventDefault();

    handleLogin(username, password)
    .then(res => {
      console.log(res)
      navigate('/')
    });
  }

  return (
    <main>
        <div className="form-container">
            <h1>Login</h1>
            <form onSubmit={handleSubmit}>
                <input
                  onChange={(e)=>setUsername(e.target.value)}
                  value={username} 
                  type="text" 
                  name='username' 
                  placeholder='Enter username' />
                
                <div className="password-field">
                  <input 
                    onChange={(e) => setPassword(e.target.value)}
                    type={showPassword ?  "text" : "password"} 
                    name='password' 
                    placeholder='Enter your password' />
                  <span onClick={() => setShowPassword(!showPassword)}>
                    {showPassword ? <EyeOff />: <Eye />}
                  </span>
                </div>
                <button type='submit'>Login</button>
            </form>
            <p>Not have an account? <Link to={"/register"} className='toggleAuthForm'>Register</Link></p>
        </div>
    </main>
  )
}

export default Login