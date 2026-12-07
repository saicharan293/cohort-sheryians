import React, { useState } from 'react'
import '../css/form.scss';
import { Link } from 'react-router';
import axios from 'axios';
import { Eye, EyeOff } from 'lucide-react'


const Login = () => {

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = async(e) =>{
    e.preventDefault();

    axios.post("http://localhost:3000/api/auth/login",{
      username,
      password
    },{
      withCredentials: true
    })
    .then((res)=>{
      console.log(res.data)
    })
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