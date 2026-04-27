
import React, {useEffect, useState} from 'react'
import api from '../services/api'

export default function Dashboard(){
  const [stats,setStats]=useState({cases:0,alerts:0})
  useEffect(()=>{ load() },[])
  async function load(){
    try{
      const r = await api.get('/stats')
      setStats(r.data)
    }catch(e){ console.error(e) }
  }
  return (
    <div style={{marginTop:20}}>
      <div className="card">
        <div style={{display:'flex',justifyContent:'space-between',alignItems:'center'}}>
          <div>
            <div className="page-title">Dashboard</div>
            <div className="small">Overview of your account</div>
          </div>
        </div>

        <div style={{display:'grid',gridTemplateColumns:'repeat(3,1fr)',gap:12,marginTop:12}}>
          <div className="card"><div className="small">Enrolled Cases</div><div style={{fontSize:20,fontWeight:700,marginTop:8}}>{stats.cases}</div></div>
          <div className="card"><div className="small">Alerts Sent</div><div style={{fontSize:20,fontWeight:700,marginTop:8}}>{stats.alerts}</div></div>
          <div className="card"><div className="small">Matching Accuracy</div><div style={{fontSize:20,fontWeight:700,marginTop:8}}>—</div></div>
        </div>
      </div>
    </div>
  )
}
