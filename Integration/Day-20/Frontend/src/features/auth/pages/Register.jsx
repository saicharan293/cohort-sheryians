import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router'
import { useAuth } from '../hooks/useAuth';

const Register = () => {

    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [email, setEmail] = useState("");
    const navigate = useNavigate();
    const { loading, handleRegister} = useAuth();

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
            const response = await handleRegister(username, email, password);
            console.log(response);
            navigate('/login')
        } catch (error) {
            console.error('Failed to register: ', error);
        }
    }

    return (
        <main>
        <div className="form-container">
            <h1>Register</h1>
            <form onSubmit={handleSubmit}>
                <input 
                    type="text" 
                    name='email' 
                    placeholder='Enter your email'
                    value={email}
                    onChange={e => setEmail(e.target.value)}
                />
                <input 
                    type="text" 
                    name='username' 
                    placeholder='Enter username' 
                    value={username}
                    onChange={e => setUsername(e.target.value)}
                />
                <input 
                    type="text" 
                    name='password' 
                    placeholder='Enter Password' 
                    value={password}
                    onChange={e => setPassword(e.target.value)}
                />

                <button type='submit' className='button primary-button'>Register</button>
            </form>

            <p>Already have an account? <Link to={'/login'}>Log in.</Link></p>
        </div>
        </main>
    )
}

export default Register