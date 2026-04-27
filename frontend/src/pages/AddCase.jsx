
import React, {useState} from 'react'
import api from '../services/api'
import { useNavigate } from 'react-router-dom'

export default function AddCase(){
  const [cnr,setCnr]=useState(''); const [type,setType]=useState(''); const [number,setNumber]=useState(''); const [year,setYear]=useState(''); const [party,setParty]=useState('')
  const nav = useNavigate()
  async function submit(e){
    e.preventDefault()
    try{
      await api.post('/cases',{cnr,type,number,year,party})
      alert('Saved'); nav('/cases')
    }catch(e){ alert('Save failed') }
  }
  return (
    <div style={{marginTop:20}}>
      <div className="card">
        <div className="page-title">Enroll Case</div>
        <form onSubmit={submit} style={{marginTop:12}}>
          <div className="field"><label className="small">CNR (optional)</label><input className="input" value={cnr} onChange={e=>setCnr(e.target.value)} /></div>
          <div className="form-row"><input className="input" placeholder="Type (CS/CR)" value={type} onChange={e=>setType(e.target.value)} /><input className="input" placeholder="Number" value={number} onChange={e=>setNumber(e.target.value)} /><input className="input" placeholder="Year" value={year} onChange={e=>setYear(e.target.value)} /></div>
          <div className="field"><label className="small">Party / Advocate</label><input className="input" value={party} onChange={e=>setParty(e.target.value)} /></div>
          <div style={{display:'flex',gap:8}}><button className="btn">Save Case</button></div>
        </form>
      </div>
    </div>
  )
}
