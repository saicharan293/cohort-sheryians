import React, { useState } from 'react'
import '../css/form.scss'
import { Eye, EyeOff } from 'lucide-react'
import { Link } from 'react-router'


const Login = () => {
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);

  return (
    <main>
        <div className="form-container">
            <h1>Login</h1>
            <form>
                <input 
                    type="text" 
                    name="username" 
                    value={username} 
                    onChange={e => setUsername(e.target.value)}
                    placeholder='Enter your username'
                    />
                
                <div className="password-field">
                    <input 
                        type={showPassword ? "text" : "password"} 
                        name='password'
                        value={password}
                        onChange={e => setPassword(e.target.value)}
                        placeholder='Enter your password'
                    />
                    <span onClick={() => setShowPassword(!showPassword)}>
                        {showPassword ? <EyeOff /> : <Eye />}
                    </span>
                </div>
                
                <button>Submit</button>
            </form>

            <p>Not have an account?  <Link to={'/register'} className='toggleAuthForm'> Register </Link> </p>
        </div>
    </main>
  )
}

export default Login