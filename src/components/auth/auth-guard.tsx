"use client"
import { useGetMe } from '@/hooks'
import { useRouter } from 'next/navigation';
import React, { ReactNode, useEffect } from 'react'
import AuthLoading from './auth-loading';

const AuthGuard = ({children}:{children:ReactNode}) => {
   const {data,isPending,isError} = useGetMe();//fetches current signed-in user
   const router = useRouter();
  
   console.log(data)

   const user = data?.data;

   useEffect(()=>{
    if(isPending){
        return; 
    }
    if(isError ||!user){
        router.push("/login")
    }

},[isPending,isError,user])

if(isPending){
    return <AuthLoading />
}
if(isError || !user){
    return <AuthLoading label="Redirecting..."/>
}

  return (
    <div>
        {children}
      
    </div>
  )
}

export default AuthGuard
