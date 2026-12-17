import React from 'react'
import { useState } from 'react'
import '../style/form.scss';
import { Link } from 'react-router';

const Login = () => {
  const handleSubmit = async(e) => {
    e.preventDefault()
  }
  return (
    <main>
      <div className="form-container">
        <h1>Login</h1>
        <form onSubmit={handleSubmit}>
          <input type="text" name='username' placeholder='Enter username' />
          <input type="text" name='password' placeholder='Enter Password' />

          <button className='button primary-button'>Login</button>
        </form>

        <p>Don't have an account? <Link to={'/register'}>Create One.</Link></p>
      </div>
    </main>
  )
}

export default Login