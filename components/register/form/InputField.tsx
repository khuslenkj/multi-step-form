import {
  Field,
  FieldLabel,
  FieldError
} from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { Control, useController } from "react-hook-form"

type InputProps = {
    Label: string
    PlaceHolder: string
    name:string
    control: Control
}

export const InputField = (props: InputProps) => {
    const {Label, PlaceHolder, name, control} = props
    const {field, fieldState} = useController({control, name})

  return (
    <Field className={fieldState.invalid?"text-red-600 gap-2" : "gap-2"}>
      <FieldLabel htmlFor="input-field-username">{Label}</FieldLabel>
      <Input
        id={field.name}
        placeholder={PlaceHolder}
        {...field}
        autoComplete="off"
        />
      <FieldError >{fieldState.error?.message}</FieldError>
    </Field>
  )
}
