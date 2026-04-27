
import React, {useEffect, useState} from 'react'
import api from '../services/api'

export default function Cases(){
  const [cases,setCases]=useState([])
  useEffect(()=>{ load() },[])
  async function load(){
    try{ const r = await api.get('/cases'); setCases(r.data) }catch(e){ console.error(e) }
  }
  async function remove(id){
    if(!confirm('Delete?')) return
    await api.delete('/cases/'+id); load()
  }
  return (
    <div style={{marginTop:20}}>
      <div className="card">
        <div className="page-title">My Cases</div>
        <div className="small">List of registered cases</div>
        <div style={{marginTop:12}}>
          <table className="table">
            <thead><tr><th>Case</th><th>Party</th><th>Phone</th><th></th></tr></thead>
            <tbody>
              {cases.map(c=>(
                <tr key={c.id}>
                  <td>{c.cnr || (c.type+' '+c.number+'/'+c.year)}</td>
                  <td>{c.party}</td>
                  <td>{c.phone}</td>
                  <td><button className="btn ghost" onClick={()=>remove(c.id)}>Delete</button></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
