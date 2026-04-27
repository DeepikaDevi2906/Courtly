
import React from 'react'
import { Routes, Route, Link, Navigate } from 'react-router-dom'
import Home from './pages/Home'
import Login from './pages/Login'
import Signup from './pages/Signup'
import Dashboard from './pages/Dashboard'
import Cases from './pages/Cases'
import AddCase from './pages/AddCase'
import AdminLogin from './pages/AdminLogin'
import AdminDashboard from './pages/AdminDashboard'
import { getToken, logout } from './services/auth'

function Nav(){
  const token = getToken()
  return (
    <div className="nav">
      <div className="brand">
        <div className="logo">CN</div>
        <div>
          <div style={{fontWeight:700}}>Courtly</div>
          <div style={{fontSize:12,color:'#64748b'}}>Cause list alerts</div>
        </div>
      </div>
      <div className="header-actions">
        <Link to="/">Home</Link>
        <Link to="/cases">My Cases</Link>
        <Link to="/add" className="link">Enroll Case</Link>
        {!token ? <Link to="/login" className="btn">Sign in</Link> : <button className="btn ghost" onClick={()=>{ logout(); window.location.href='/'}}>Sign out</button>}
      </div>
    </div>
  )
}

export default function App(){
  return (
    <>
      <Nav />
      <div className="container">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/dashboard" element={ <RequireAuth><Dashboard/></RequireAuth>} />
          <Route path="/cases" element={ <RequireAuth><Cases/></RequireAuth>} />
          <Route path="/add" element={ <RequireAuth><AddCase/></RequireAuth>} />
          <Route path="/admin/login" element={<AdminLogin/>} />
          <Route path="/admin" element={<RequireAdmin><AdminDashboard/></RequireAdmin>} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </div>
    </>
  )
}

function RequireAuth({children}){
  const token = getToken()
  if(!token) return <Navigate to="/login" replace />
  return children
}

function RequireAdmin({children}){
  const token = getToken()
  if(!token) return <Navigate to="/admin/login" replace />
  // Admin check could be expanded
  return children
}
