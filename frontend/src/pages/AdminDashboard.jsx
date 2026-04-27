
import React, {useEffect, useState} from 'react'
import api from '../services/api'

export default function AdminDashboard(){
  const [data,setData]=useState({users:0,cases:0})
  useEffect(()=>{ load() },[])
  async function load(){ try{ const r = await api.get('/admin/stats'); setData(r.data) }catch(e){ console.error(e) } }
  return (
    <div style={{marginTop:20}}>
      <div className="card">
        <div className="page-title">Admin Dashboard</div>
        <div className="small">System overview (demo)</div>
        <div style={{display:'flex',gap:12,marginTop:12}}>
          <div className="card"><div className="small">Users</div><div style={{fontWeight:700,fontSize:20}}>{data.users}</div></div>
          <div className="card"><div className="small">Cases</div><div style={{fontWeight:700,fontSize:20}}>{data.cases}</div></div>
        </div>
      </div>
    </div>
  )
}
