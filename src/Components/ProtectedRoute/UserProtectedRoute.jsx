import React from 'react'
import UserLayout from '../Layout/UserLayout'
import { Outlet } from 'react-router-dom'





const UserProtectedRoute = () => {
  return (
    <UserLayout>
        <Outlet />
    </UserLayout>
  )
}

export default UserProtectedRoute