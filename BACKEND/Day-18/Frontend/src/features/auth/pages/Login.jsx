import React from 'react'
import '../css/form.scss';
import { Link } from 'react-router';

const Login = () => {
  return (
    <main>
        <div className="form-container">
            <h1>Login</h1>
            <form action="">
                <input type="text" name='username' placeholder='Enter username' />
                <input type='password' name='password' placeholder='Enter your password' />
                <button type='submit'>Login</button>
            </form>
            <p>Not have an account? <Link to={"/register"} className='toggleAuthForm'>Register</Link></p>
        </div>
    </main>
  )
}

export default Login