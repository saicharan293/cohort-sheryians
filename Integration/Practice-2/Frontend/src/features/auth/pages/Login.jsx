import React, { useState } from 'react'
import '../css/form.scss'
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
                    value={username} 
                    onChange={e => setUsername(e.target.value)}
                    placeholder='Enter your username'
                    />
                
                <div className="password-field">

                    <input 
                        type="text" 
                        name='password'
                        value={password}
                        onChange={e => setPassword(e.target.value)}
                        placeholder='Enter your password'
                        />

                    <span></span>
                </div>
                
                <button>Submit</button>
            </form>
        </div>
    </main>
  )
}

export default Login