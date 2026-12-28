import AuthGuard from '@/components/auth/auth-guard'
import AuthLoading from '@/components/auth/auth-loading'
import React, { ReactNode } from 'react'

const layout = ({children}:{children:ReactNode}) => {
  return (
    <AuthGuard>
      <AuthLoading />
    </AuthGuard>
  )
}

export default layout
