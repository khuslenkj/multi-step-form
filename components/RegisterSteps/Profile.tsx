import React from 'react'
import { InputField } from '../register/form/InputField'
import { UseFormReturn } from 'react-hook-form';
import { Form } from '@base-ui/react';
import { PasswordField } from '../register/form/PasswordField';
import { CalendarField } from '../register/form/CalendarField';
import { ProfileField } from '../register/form/ProfileField';

type formProps = {
    form: UseFormReturn<FormValues>
}

export const Profile = ({form}: formProps) => {
  return (
    <div>
        <div className='text-xs text-(--text-color-white) font-bold pb-2 pt-10'>STEP 3 OF 3</div>
              <div className='text-3xl text-(--text-color-white) font-bold pb-1'>Make yourself at home.</div>
              <div className='text-xs text-(--text-color-white) font-normal pb-6'>The finishing touches. A little personality goes a long way.</div>
              <div className='flex gap-5 pb-4.5'>
                <InputField Label='Phone number' PlaceHolder='99112233' name='phoneNumber' control={form.control}/>
              </div>
              <CalendarField control={form.control} name='dateOfBirth'/>
              <div className='pt-4'><ProfileField control={form.control} name='profileImage'/></div>
    </div>
  )
}