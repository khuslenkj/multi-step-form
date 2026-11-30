import React from 'react'
import { InputField } from '../register/form/InputField'
import { UseFormReturn } from 'react-hook-form';
import { Form } from '@base-ui/react';


type formProps = {
    form: UseFormReturn<FormValues>
}

export const PersonalInfo = ({form}: formProps) => {
  return (
    <div>
        <div className='text-xs text-(--text-color-white) font-bold pb-2 pt-10'>STEP 1 OF 3</div>
              <div className='text-3xl text-(--text-color-white) font-bold pb-1'>Let’s start with you.</div>
              <div className='text-xs text-(--text-color-white) font-normal pb-6'>A few details to make this space your own.</div>
              <div className='flex flex-col min-[480px]:flex-row gap-5 pb-2.5'>
                <InputField Label='First Name' PlaceHolder='e.g. Alex' name='firstName' control={form.control}/>
                <InputField Label='Last Name' PlaceHolder='e.g. Morgan' name='lastName' control={form.control}/>
              </div>
              <InputField Label='Email address' PlaceHolder='you@example.com' name='email' control={form.control}/>
              <div className='text-xs text-(--text-color-white) font-normal pt-6  '>A little connection starts with the right address.</div>
    </div>
  )
}
