
import apiClient from '@/lib/apiClient'
import React from 'react'

const userLogin = (payload: {email:string;password:string}) => {
  return (
    apiClient("/auth/login",{
        method: "POST",
        body: payload
    })
  )
}

export default userLogin;
