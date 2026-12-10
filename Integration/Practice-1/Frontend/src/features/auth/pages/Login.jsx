import React from 'react'
import { useState } from 'react'
import '../css/form.scss';

const Login = () => {

    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);


  return (
    <main>
        <div className="form-container">
            <h1>Login</h1>
            <form>
                <input type="text" name="username" onChange={(e) => setUsername(e.target.value)} value={username} placeholder='Enter your username'/>

                <div className="password-field">
                    <input type="text" name="password" onChange={(e) => setPassword(e.target.value)} value={password} placeholder='Enter your password'/>
                    {/* <span>{showPassword }</span> */}
                </div>
                <button type='submit'>
                    Login
                </button>
            </form>
        </div>
    </main>
  )
}

export default Login