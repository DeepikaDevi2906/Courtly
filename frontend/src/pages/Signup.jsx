
import React, {useState} from 'react'
import api from '../services/api'
import { saveToken } from '../services/auth'
import { useNavigate } from 'react-router-dom'

export default function Signup(){
  const [name,setName]=useState(''); const [phone,setPhone]=useState(''); const [password,setPassword]=useState('')
  const nav = useNavigate()

  async function submit(e){
    e.preventDefault()
    try{
      const r = await api.post('/auth/signup',{name,phone,password})
      saveToken(r.data.token)
      nav('/dashboard')
    }catch(err){ alert('Signup failed') }
  }

  return (
    <div style={{maxWidth:700,margin:'40px auto'}}>
      <div className="card">
        <div className="page-title">Create your account</div>
        <div className="small">Sign up to start receiving alerts.</div>

        <form style={{marginTop:12}} onSubmit={submit}>
          <div className="field">
            <label className="small">Full name</label>
            <input className="input" value={name} onChange={e=>setName(e.target.value)} />
          </div>
          <div className="field">
            <label className="small">Phone</label>
            <input className="input" value={phone} onChange={e=>setPhone(e.target.value)} />
          </div>
          <div className="field">
            <label className="small">Password</label>
            <input type="password" className="input" value={password} onChange={e=>setPassword(e.target.value)} />
          </div>
          <div style={{display:'flex',gap:8}}>
            <button className="btn">Create account</button>
          </div>
        </form>
      </div>
    </div>
  )
}
