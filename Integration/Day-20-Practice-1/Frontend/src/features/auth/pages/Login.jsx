import React, { useState } from 'react';
import { Link } from 'react-router';
import '../style/form.scss';
import '../../shared/button.scss'
const Login = () => {
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
  return (
    <main>
        <div className="form-container">
            <h1>Login</h1>
            <form>
                <input 
                    type="text" 
                    name="username" 
                    placeholder='Enter username' 
                    value={username} 
                    onChange={e => setUsername(e.target.value)} 
                />
                <input 
                    type="text" 
                    name='password'
                    placeholder='Enter password'
                    value={password}
                    onChange={e => setPassword(e.target.value)}
                />
                <button className="button primary-button">
                    Login
                </button>
            </form>

            <p>Don't have an account? <Link to={'/register'}>Create One.</Link></p>
        </div>
    </main>
  )
}

export default Login