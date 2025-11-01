import React, { useEffect, useState } from 'react'
import NavBar from './components/NavBar'
import Footer from './components/Footer'
import Home from './pages/Home'
import Dashboard from './pages/Dashboard'
import Login from './pages/Login'
export default function App(){ const [token,setToken]=useState(localStorage.getItem('token')); useEffect(()=>{ if(token) localStorage.setItem('token', token); else localStorage.removeItem('token') },[token]); return (<div className='min-h-screen flex flex-col'><NavBar token={token} setToken={setToken} /><main className='container mx-auto px-4 py-8 flex-1'>{!token ? (<div><Login setToken={setToken} /><div className='mt-8'><Home/></div></div>) : (<Dashboard token={token} setToken={setToken} />)}</main><Footer /></div>)}
