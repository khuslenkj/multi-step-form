import {
  Field,
  FieldDescription,
  FieldLabel,
} from "@/components/ui/field"
import { CalendarPopover } from "./CalendarPopover"
import { Control, useController } from "react-hook-form"

type CalendarProps = {
  control: Control,
  name: string

}

export const CalendarField = ({control, name}: CalendarProps) => {

     return (
    <Field>
      <FieldLabel htmlFor="input-field-username">Date of birth</FieldLabel>
      <CalendarPopover control={control} name={name}/>
      <FieldDescription>You must be 13 or older to join.</FieldDescription>
    </Field>
  )
}