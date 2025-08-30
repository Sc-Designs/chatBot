import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Home from '../Pages/Home'
import Chat from '../Pages/Chat'
import Conversation from '../Pages/Conversation'
import Login from '../Pages/Login'
import UserAuth from '../auth/UserAuth'

const AllRouters = () => {
  return (
    <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route element={<UserAuth />}>
        <Route path="/chat" element={<Chat />} />
        <Route path="/chat/:id" element={<Conversation />} />
        </Route>
    </Routes>
  )
}

export default AllRouters