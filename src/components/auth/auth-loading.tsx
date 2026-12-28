import { LoaderIcon } from 'lucide-react'
import React from 'react'

const AuthLoading = ({label="Verifying Account"}:{label?:string}) => {
   

  return (
    <div className='flex'>
      <LoaderIcon className='size-6' />
      {label}
    </div>
  )
}

export default AuthLoading
