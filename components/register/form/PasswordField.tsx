import {
  Field,
  FieldLabel,
  FieldError
} from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { Control, useController } from "react-hook-form"
import { Eye, EyeOff } from "lucide-react"
import { useState } from "react"

type InputProps = {
    Label: string
    Type: string
    PlaceHolder: string
    name:string
    control: Control
}

export const PasswordField = (props: InputProps) => {
    const {Label, Type, PlaceHolder, name, control} = props
    const {field, fieldState} = useController({control, name})

    const [showPassword, setShowPassword] = useState(false)
    const PasswordType = showPassword ? 'text' : 'password'
    const handlePasswordType = () => {
        setShowPassword(current => !current)
    }

  return (
      <Field className={fieldState.invalid?"text-red-600 gap-2" : "gap-2"}>
      <FieldLabel htmlFor="input-field-username">{Label}</FieldLabel>
      <div className="relative">
      <Input
        type={PasswordType}
        id={field.name}
        placeholder={PlaceHolder}
        {...field}
        autoComplete="off"
        />
        <button type="button" onClick={handlePasswordType} id={field.name} name={field.name} className="absolute top-3.5 right-3">{showPassword ? <EyeOff size={16} color="#45556C" /> : <Eye size={16} color="#45556C" />}</button>
        </div>
      <FieldError>{fieldState.error?.message}</FieldError>
    </Field>
  )
}
