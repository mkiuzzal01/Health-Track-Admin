/* eslint-disable @typescript-eslint/no-explicit-any */
import React from "react";
import {
  FormProvider,
  SubmitHandler,
  useForm,
} from "react-hook-form";

type FormProps = {
  children: React.ReactNode;
  onSubmit: SubmitHandler<any>;
  resolver?: any;
  defaultValues?: Record<string, any>;
};

const ReusableForm = ({ children, onSubmit, resolver, defaultValues }: FormProps) => {
  
  const methods = useForm({ resolver, defaultValues });
  const { handleSubmit } = methods;

  return (
    <FormProvider {...methods}>
      <form onSubmit={handleSubmit(onSubmit)}>{children}</form>
    </FormProvider>
  );
};

export default ReusableForm;
