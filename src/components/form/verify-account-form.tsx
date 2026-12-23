import { useSearchParams } from 'next/navigation'
import React, { useState } from 'react'
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { InputOTP, InputOTPGroup, InputOTPSlot } from '../ui/input-otp';
import { Field, FieldLabel } from '../ui/field';
import { REGEXP_ONLY_DIGITS } from 'input-otp';


const VerifyAccountForm = () => { //the purpose is to retrieve an email address from the URL and display it on the page
      const searchParams = useSearchParams();
      const email = searchParams.get("email")

      const [otp,setOtp]= useState("")

      const handleOTP = () =>{
        console.log(otp)
      }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Verify Your Account</CardTitle>
        <CardDescription>
          Please provide the otp that we have sent to your Email.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form  
        id="otp-form"
        onSubmit={(e)=>{
            e.preventDefault();
            e.stopPropagation();
            handleOTP();
          }}
        >
        </form>
        <Field data-invalid={isInvalid}>
          <FieldLabel htmlFor='otp'>OTP</FieldLabel>

           <InputOTP maxLength={6} 
           onChange={(value)=>{setOtp(value)}}
           autoComplete='off'
           value={otp}
           id="otp"
           name='otp'
           pattern={REGEXP_ONLY_DIGITS} >
      <InputOTPGroup>
        <InputOTPSlot index={0} />
        <InputOTPSlot index={1} />
        <InputOTPSlot index={2} />
        <InputOTPSlot index={3} />
        <InputOTPSlot index={4} />
        <InputOTPSlot index={5} />
      </InputOTPGroup>
    </InputOTP>
        </Field>
        </CardContent>
        <CardFooter>
          <Button>Resend</Button>
        <Button type="submit" form="otp-form">Submit</Button>
        </CardFooter>
    </Card>
  )
}

export default VerifyAccountForm
