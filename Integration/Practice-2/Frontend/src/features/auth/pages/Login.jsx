import React, { useState } from 'react'
import '../css/form.scss'
import { Eye, EyeOff } from 'lucide-react'
import { Link, useNavigate } from 'react-router'
import { useAuth } from '../hooks/useAuth';

const Login = () => {
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);
    const navigate = useNavigate();

    const {loading, handleLogin} = useAuth();

    if(loading){
        return (
            <h2>Loading...</h2>
        )
    }

    const loginHandler = async(e) => {
        e.preventDefault();

        try {
            const res = await handleLogin(username, password);
            console.log(res);
            navigate('/')
        } catch (error) {
            console.error("Login failed: ", error);
        }
    }

  return (
    <main>
        <div className="form-container">
            <h1>Login</h1>
            <form onSubmit={loginHandler}>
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
                
                <button type='submit'>Submit</button>
            </form>

            <p>Not have an account?  <Link to={'/register'} className='toggleAuthForm'> Register </Link> </p>
        </div>
    </main>
  )
}

export default Login