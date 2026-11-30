import React from 'react'
import { InputField } from '../register/form/InputField'
import { UseFormReturn } from 'react-hook-form';
import { Form } from '@base-ui/react';
import { PasswordField } from '../register/form/PasswordField';

type formProps = {
    form: UseFormReturn<FormValues>
}

export const Security = ({form}: formProps) => {
  return (
    <div>
        <div className='text-xs text-(--text-color-white) font-bold pb-2 pt-10'>STEP 2 OF 3</div>
              <div className='text-3xl text-(--text-color-white) font-bold pb-1'>Keep it just yours.</div>
              <div className='text-xs text-(--text-color-white) font-normal pb-6'>A strong password for everything that’s ahead.</div>
              <div className='flex gap-5 pb-4.5'>
                <PasswordField Type='password' Label='Password' PlaceHolder='Create a strong password' name='password' control={form.control}/>
              </div>
              <PasswordField Type='password' Label='Confirm password' PlaceHolder='Enter your password again' name='confirmPassword' control={form.control}/>
    </div>
  )
}