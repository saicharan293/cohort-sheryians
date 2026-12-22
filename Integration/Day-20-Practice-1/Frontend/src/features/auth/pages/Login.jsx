import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router';
import '../style/form.scss';
import '../../shared/button.scss'
import { Eye, EyeOff } from 'lucide-react';
import useAuth from '../hooks/useAuth';
const Login = () => {
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);
    
    const navigate = useNavigate();

    const { loading, handleLogin } = useAuth();

    if(loading){
        return(
            <main>
                <h1>Loading...</h1>
            </main>
        )
    }

    const handleSubmit = async(e) =>{
        e.preventDefault();
        try {
            const res = await handleLogin(username, password);
            console.log(res);
            navigate('/feed');
        } catch (error) {
            console.error('Login failed: ',error);
        }
    }

    return (
        <main>
            <div className="form-container">
                <h1>Login</h1>
                <form onSubmit={handleSubmit}>
                    <input 
                        type="text" 
                        name="username" 
                        placeholder='Enter username' 
                        value={username} 
                        onChange={e => setUsername(e.target.value)} 
                    />
                    <div className="input-field">
                        <input 
                            type={showPassword ? "text" : "password"} 
                            name='password'
                            placeholder='Enter password'
                            value={password}
                            onChange={e => setPassword(e.target.value)}
                        />
                        <span onClick={() => setShowPassword(!showPassword)}>
                            {showPassword ? <Eye /> : <EyeOff />}
                        </span>
                    </div>
                    <button type='submit' className="button primary-button">
                        Login
                    </button>
                </form>

                <p>Don't have an account? <Link to={'/register'}>Create One.</Link></p>
            </div>
        </main>
    )
}

export default Login