import React from "react";
import { FormHeader } from "./formheader";
import { InputField } from "./InputField";
import { Button } from "@/components/ui/button";
import "@/app/globals.css";
import { Form } from "@base-ui/react";
import { MouseEvent } from "react";
import { Lock } from "lucide-react";
import { UseFormReturn } from "react-hook-form";
import { PersonalInfo } from "@/components/RegisterSteps/PersonalInfo";
import { Profile } from "@/components/RegisterSteps/Profile";
import { Security } from "@/components/RegisterSteps/Security";
import { Success } from "./Success";

type formProps = {
  form: UseFormReturn<FormValues>;
  step: number;
  onBackClick: (event: MouseEvent<HTMLButtonElement>) => void;
  onSuccess: (event: MouseEvent<HTMLButtonElement>) => void;
  onSubmit: (event: React.SubmitEvent<HTMLFormElement>) => void;
  loading: boolean
};

export const Form1 = ({
  form,
  step,
  onBackClick,
  onSuccess,
  onSubmit,
  loading
}: formProps) => {
  let label = step === 2 ? "Create my profile" : "Continue →";
  let loadingText = loading ? "Loading..." : label;

  const RegisterForms = [
    <PersonalInfo form={form} />,
    <Security form={form} />,
    <Profile form={form} />,
    <Success onSuccess={onSuccess} />,
  ];

  return (
    <Form onSubmit={onSubmit} className="w-full h-full">
      {RegisterForms[step]}
      <div className="flex pt-2.5 gap-3" hidden={step === 3}>
        <Button
          hidden={step === 0}
          onClick={onBackClick}
          size="xs"
          variant="outline"
        >
          ← Back
        </Button>
        <Button
          className={`cursor-pointer ${step === 0 ? "" : "flex-1 min-w-0 w-auto! sm:flex-none sm:w-100!"}`}
          onClick={onSubmit}
          size={step === 0 ? "lg" : "sm"}
        >
          {loadingText}
        </Button>
      </div>
      <div className="w-full flex justify-center items-baseline gap-x-1.5">
        <Lock size={12} color="#45556C" />
        <div className="text-xs text-(--text-color-white) font-normal pt-3.5">
          Progress is saved when you click Continue.
        </div>
      </div>
    </Form>
  );
};
