"use server"
import { randomUUID } from "node:crypto"
import {put} from "@vercel/blob"
import { FormPayload } from "@/components/register/form/zod"

export const uploadImage = async (file: File) => {
    console.log(process.env.BLOB_READ_WRITE_TOKEN)
    const fileName = randomUUID()
    const result = await put(`upload-images/${fileName}`, file, {access: "private", contentType: file.type})

    return result.pathname
}

export const saveValues = async (values: FormPayload) => {
    const newData = {
        id: randomUUID(),
        ...values,
        CreatedAt: new Date().toISOString(),
    }
    await put(`users/${newData.id}.json`, JSON.stringify(newData), {access: "private", contentType: "application/json"})
}