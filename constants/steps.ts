import {FieldPath} from "react-hook-form"
import { FormValues } from "@/components/register/form/zod"

export const fields: Record<0|1|2,FieldPath<FormValues>[] > = {
    0:["firstName","lastName","email"],
    1:["password","confirmPassword"],
    2:["phoneNumber","dateOfBirth","profileImage"],
}