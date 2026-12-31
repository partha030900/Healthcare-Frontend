import DashboardShell from '@/components/auth/dashboard/dashboard-shell'
import RoleGuard from '@/components/auth/role-guard'
import React, { ReactNode } from 'react'

const layout = ({children}:{children: ReactNode}) => {
  return (
    <RoleGuard roles={["PATIENT"]}>
   <DashboardShell role="PATIENT"> {children} </DashboardShell>     
    </RoleGuard>
  )
}

export default layout
