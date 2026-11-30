"use client";
import GlassSurface from "./GlassSurface";
import { Form1 } from "../register/form/Form1";
import { Success } from "../register/form/Success";
import React, { useState, MouseEvent, useEffect } from "react";
import { FormHeader } from "../register/form/formheader";
import { Form, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { FormValues, FormSchema } from "../register/form/zod";
import { fields } from "@/constants/steps";
import { saveDraft, loadDraft, deleteDraft } from "@/lib/local-storage";
import { saveValues, uploadImage } from "@/lib/cloud-storage";

const defaults = {
  firstName: "",
  lastName: "",
  email: "",
  password: "",
  confirmPassword: "",
  phoneNumber: "",
  dateOfBirth: "",
};

export const GlassTemplate = () => {
  const form = useForm<FormValues>({
    resolver: zodResolver(FormSchema),
    mode: "onChange",
    defaultValues: defaults,
  });

  const [step, setstep] = useState<number>(0);
  const handleBackClick = (event: MouseEvent<HTMLButtonElement>) => {
    setstep((current) => current - 1);
  };
  const handleSuccessClick = (event: MouseEvent<HTMLButtonElement>) => {
    setstep(0);
  };

  useEffect(() => {
    const savedValues = loadDraft()
    if (savedValues) {
      form.reset({...defaults, ...savedValues.values})
      setstep(savedValues.step)
    }
  }, []);

  const submit = async (values: FormValues) => {
    const uploadedImage = values.profileImage
    const imagePathName = await uploadImage(uploadedImage)
    
    const {email, firstName, lastName, dateOfBirth, phoneNumber} = values

    await saveValues({email, firstName, lastName, dateOfBirth, phoneNumber, profileImage: imagePathName})

    deleteDraft();
    form.reset(defaults)
    setstep(3);
  };


  const handleSubmit = async (event: React.SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (step === 3) return;
    // if (step === 2) return form.handleSubmit(submit)(event);
    if (step === 2) return submit(form.getValues())

    const valid = await form.trigger(fields[step as keyof typeof fields], { shouldFocus: true });
    if (!valid) return;

    const nextStep = step === 0 ? 1 : 2;
    saveDraft(nextStep, form.getValues());
    setstep(nextStep);
  };

  return (
    <GlassSurface
      width="100%"
      className="max-w-136"
      height={"auto"}
      borderRadius={20}
      distortionScale={-20}
      displace={30}
      backgroundOpacity={0.1}
    >
      <div>
        <FormHeader step={step} />
        <Form1
          form={form}
          step={step}
          onBackClick={handleBackClick}
          onSuccess={handleSuccessClick}
          onSubmit={handleSubmit}
          loading= {form.formState.isSubmitting}
        />
      </div>
    </GlassSurface>
  );
};
