
import React, {useState} from 'react'
import api from '../services/api'

export default function AdminLogin(){
  const [user,setUser]=useState(''); const [pass,setPass]=useState('')
  async function submit(e){
    e.preventDefault()
    try{
      const r = await api.post('/admin/login',{user,pass})
      localStorage.setItem('cn_token', r.data.token)
      window.location.href='/admin'
    }catch(e){ alert('Admin login failed') }
  }
  return (
    <div style={{maxWidth:600,margin:'60px auto'}}>
      <div className="card">
        <div className="page-title">Admin sign in</div>
        <form onSubmit={submit} style={{marginTop:12}}>
          <div className="field"><label className="small">User</label><input className="input" value={user} onChange={e=>setUser(e.target.value)} /></div>
          <div className="field"><label className="small">Password</label><input type="password" className="input" value={pass} onChange={e=>setPass(e.target.value)} /></div>
          <div style={{display:'flex',gap:8}}><button className="btn">Sign in</button></div>
        </form>
      </div>
    </div>
  )
}
