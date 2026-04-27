
import React, {useState} from 'react'
import api from '../services/api'
import { saveToken } from '../services/auth'
import { Link, useNavigate } from 'react-router-dom'

export default function Login(){
  const [phone, setPhone] = useState('')
  const [password, setPassword] = useState('')
  const nav = useNavigate()

  async function submit(e){
    e.preventDefault()
    try{
      const r = await api.post('/auth/login',{phone,password})
      saveToken(r.data.token)
      nav('/dashboard')
    }catch(err){
      alert(err.response?.data?.message || 'Login failed')
    }
  }

  return (
    <div className="login-wrapper">
      <div className="hero">
        <h1>Welcome back</h1>
        <p className="small">Sign in to manage your enrolled cases and notification preferences.</p>
      </div>
      <div className="card login-card">
        <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',marginBottom:12}}>
          <div style={{fontWeight:700}}>Sign In</div>
          <div className="small">No account? <Link to="/signup" className="link">Create one</Link></div>
        </div>

        <form onSubmit={submit}>
          <div className="field">
            <label className="small">Phone</label>
            <input className="input" value={phone} onChange={e=>setPhone(e.target.value)} placeholder="10-digit phone" />
          </div>
          <div className="field">
            <label className="small">Password</label>
            <input type="password" className="input" value={password} onChange={e=>setPassword(e.target.value)} placeholder="password" />
          </div>

          <div style={{display:'flex',gap:8,marginTop:8}}>
            <button className="btn">Sign in</button>
            <Link to="/" className="btn ghost">Cancel</Link>
          </div>
        </form>
      </div>
    </div>
  )
}
