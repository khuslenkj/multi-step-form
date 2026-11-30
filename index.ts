import type { FormValues as FormvaluesType } from "./components/register/form/zod";
import {z} from "zod"

declare global {
    type FormValues = FormvaluesType
}