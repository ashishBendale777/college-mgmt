import React from 'react'
import AdminLayout from './componants/AdminLayout'
import AccountantLayout from './componants/AccountantLayout'
import StudentLayout from './componants/StudentLayout'
import StaffLayout from './componants/StaffLayout'
import { Route, Routes } from 'react-router-dom'
import Login from './pages/common/Login'
import ForgetPassword from './pages/common/ForgetPassword'
import AdminDashboard from './pages/admin/AdminDashboard'
import AdminDepartments from "./pages/admin/AdminDepartments"
import AdminCourses from "./pages/admin/AdminCourses"
import  AdminDocuments from "./pages/admin/AdminDocuments"

const App = () => {
  return (
    <>
      <Routes>
        {/* common pages */}
        <Route path='/' element={<Login />} />
        <Route path='/forgetpassword' element={<ForgetPassword />} />

        <Route path='/admin' element={<AdminLayout />}>
          <Route index element={<AdminDashboard />} />
          <Route path='departments' element={<AdminDepartments />} />
          <Route path='documents' element={<AdminDocuments />} />
          <Route path='cpurses' element={<AdminCourses />} />
        </Route>


        <Route path='/staff' element={<StaffLayout />}>
        </Route>

        <Route path='/accountant' element={<AccountantLayout />}>
        </Route>

        <Route path='/student' element={<StudentLayout />}>
        </Route>

      </Routes>
    </>
  )
}

export default App