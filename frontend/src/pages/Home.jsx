
import React from 'react'
import { Link } from 'react-router-dom'

export default function Home(){
  return (
    <div style={{marginTop:20}}>
      <div className="card">
        <div style={{display:'flex',justifyContent:'space-between',alignItems:'center'}}>
          <div>
            <div className="page-title">Stay informed</div>
            <div className="small">Enroll your case and receive alerts when it's listed.</div>
          </div>
          <div>
            <Link to="/signup" className="btn">Get started</Link>
          </div>
        </div>
      </div>

      <div style={{display:'grid',gridTemplateColumns:'1fr 380px',gap:18,marginTop:18}}>
        <div className="card">
          <h3 className="page-title">How it works</h3>
          <ol style={{marginTop:8}}>
            <li className="small">You enroll a case with CNR or case number.</li>
            <li className="small">System scrapes cause lists daily and matches.</li>
            
          </ol>
        </div>
        <div className="card">
          <div className="small">Quick actions</div>
          <div style={{marginTop:8,display:'flex',flexDirection:'column',gap:8}}>
            <Link to="/add" className="btn">Enroll Case</Link>
            <Link to="/cases" className="btn ghost">My Cases</Link>
            
          </div>
        </div>
      </div>

      <div className="card" style={{marginTop:18}}>
        <div className="page-title">Recent Notifications</div>
        <div className="small" style={{marginTop:8}}>No notifications yet.</div>
      </div>

      
    </div>
  )
}
