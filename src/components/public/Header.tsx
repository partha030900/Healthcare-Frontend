"use client"
import Link from 'next/link'
import React from 'react'
import { Button } from '../ui/button'
import Logo from '@/assets/svg/Logo'
import { useGetMe, useLogout } from '@/hooks'
import { toast } from '../ui/toast'
import { useQueryClient } from '@tanstack/react-query'


const Header = () => {

    const routes = [
        
        {name: "Home", url: "/"},
        {name: "About-Us",url:"/about-us"}
    ]

    const {data,isLoading} = useGetMe();
    console.log(data)

    const {mutate:logout} = useLogout();
    const queryClient = useQueryClient();

    const handleLogout = () =>{
        logout(undefined,{
            onSuccess: () => {
                toast.add({
                    title:"Visit Again",
                    description:"Logged Out Successfully",
                    type: "success"
            })
            // queryClient.invalidateQueries({queryKey:["user"]})
            queryClient.removeQueries({queryKey:["user"]})
            },
            onError: () =>{
                toast.add({
                    title:"Logout Unsuccessful",
                    description:"Something went wrong",
                    type: "error"
            })
            }
        })
    }

  return (
    <header className='w-full h-16 border-b'>
         <div className='flex justify-between items-center h-full max-w-7xl mx-auto'>
            <div className="flex items-center gap-2">
                <Logo />
            <span>MediConnect</span>
            </div>
            <nav className='flex gap-5'>
       { routes.map((route)=>(
           <Link key={route.url} href={route.url}>{route.name}</Link>
        ))}
        </nav>
        <div>
            {!isLoading  && !data &&(<Button 
        variant="outline"
        render={<Link href='/login'>Login</Link>}
        nativeButton={false}>

            Login</Button>)}
        {!isLoading  && data &&<Button onClick={handleLogout} variant="destructive">Logout</Button>}

            </div>
        </div>
      
    </header>
  )
}

export default Header
