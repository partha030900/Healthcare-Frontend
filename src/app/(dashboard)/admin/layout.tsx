import DashboardShell from '@/components/auth/dashboard/dashboard-shell'
import RoleGuard from '@/components/auth/role-guard'
import React, { ReactNode } from 'react'

const layout = ({children}:{children: ReactNode}) => {
  return (
    <RoleGuard roles={["ADMIN","SUPER_ADMIN"]}>
   <DashboardShell role="ADMIN"> {children} </DashboardShell>     
    </RoleGuard>
  )
}

export default layout
