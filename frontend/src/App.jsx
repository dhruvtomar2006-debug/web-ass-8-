import React, { useState } from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import Navbar from './components/Navbar'
import ProtectedRoute from './components/ProtectedRoute'

import Login from './pages/Login'
import Register from './pages/Register'
import Profile from './pages/Profile'
import MyDonations from './pages/MyDonations'
import NewRequest from './pages/NewRequest'
import MyRequests from './pages/MyRequests'
import EditRequest from './pages/EditRequest'

import AdminDashboard from './pages/AdminDashboard'
import AdminDonors from './pages/AdminDonors'
import AdminDonorDetails from './pages/AdminDonorDetails'
import AdminNewDonation from './pages/AdminNewDonation'
import AdminStock from './pages/AdminStock'
import AdminRequests from './pages/AdminRequests'
import AiAssistant from './pages/AiAssistant'
import NotFound from './pages/NotFound'

const App = () => {
  const [user, setUser] = useState(() => {
    try {
      const stored = localStorage.getItem('user')
      return stored ? JSON.parse(stored) : null
    } catch {
      return null
    }
  })

  const login = (userData, token) => {
    localStorage.setItem('user', JSON.stringify(userData))
    localStorage.setItem('token', token)
    setUser(userData)
  }

  const logout = () => {
    localStorage.removeItem('user')
    localStorage.removeItem('token')
    setUser(null)
  }

  return (
    <div className='app-root'>
      <Navbar user={user} onLogout={logout} />
      <main className='app-main'>
        <Routes>
          <Route
            path='/'
            element={
              user ? (
                user.role == 'admin' ? (
                  <Navigate to='/admin/dashboard' replace />
                ) : (
                  <Navigate to='/profile' replace />
                )
              ) : (
                <Navigate to='/login' replace />
              )
            }
          />

          <Route
            path='/login'
            element={
              user ? (
                <Navigate to={user.role == 'admin' ? '/admin/dashboard' : '/profile'} replace />
              ) : (
                <Login onLogin={login} />
              )
            }
          />

          <Route
            path='/register'
            element={
              user ? (
                <Navigate to={user.role == 'admin' ? '/admin/dashboard' : '/profile'} replace />
              ) : (
                <Register onLogin={login} />
              )
            }
          />

          <Route
            path='/profile'
            element={
              <ProtectedRoute user={user} role='donor'>
                <Profile />
              </ProtectedRoute>
            }
          />

          <Route
            path='/my-donations'
            element={
              <ProtectedRoute user={user} role='donor'>
                <MyDonations />
              </ProtectedRoute>
            }
          />

          <Route
            path='/requests/new'
            element={
              <ProtectedRoute user={user}>
                <NewRequest />
              </ProtectedRoute>
            }
          />

          <Route
            path='/my-requests'
            element={
              <ProtectedRoute user={user}>
                <MyRequests />
              </ProtectedRoute>
            }
          />

          <Route
            path='/my-requests/:id/edit'
            element={
              <ProtectedRoute user={user}>
                <EditRequest />
              </ProtectedRoute>
            }
          />

          <Route
            path='/admin/dashboard'
            element={
              <ProtectedRoute user={user} role='admin'>
                <AdminDashboard />
              </ProtectedRoute>
            }
          />

          <Route
            path='/admin/donors'
            element={
              <ProtectedRoute user={user} role='admin'>
                <AdminDonors />
              </ProtectedRoute>
            }
          />

          <Route
            path='/admin/donors/:id'
            element={
              <ProtectedRoute user={user} role='admin'>
                <AdminDonorDetails />
              </ProtectedRoute>
            }
          />

          <Route
            path='/admin/donations/new'
            element={
              <ProtectedRoute user={user} role='admin'>
                <AdminNewDonation />
              </ProtectedRoute>
            }
          />

          <Route
            path='/admin/stock'
            element={
              <ProtectedRoute user={user} role='admin'>
                <AdminStock />
              </ProtectedRoute>
            }
          />

          <Route
            path='/admin/requests'
            element={
              <ProtectedRoute user={user} role='admin'>
                <AdminRequests />
              </ProtectedRoute>
            }
          />

          <Route path='*' element={<NotFound />} />
        </Routes>
      </main>
    </div>
  )
}

export default App
