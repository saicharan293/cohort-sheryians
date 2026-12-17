import React, { useState } from 'react'
import { Eye, EyeOff } from 'lucide-react';

const Register = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [email, setEmail] = useState("");

  const [showPassword, setShowPassword] = useState(false);

  return (
    <main>
        <div className="form-container">
          <h1>Register</h1>
          <form>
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
        </div>
    </main>
  )
}

export default Register