"use client";
import { TextField } from "@mui/material";
import React from "react";
import { Controller, useFormContext } from "react-hook-form";

type TextInputProps = {
  label: string;
  name: string;
  defaultValue?: string;
  type?: string;
  rows?: number;
  multiline?: boolean;
  requiredMessage?: string;
};

const TextInput: React.FC<TextInputProps> = ({
  label,
  name,
  defaultValue = "",
  type = "text",
  rows = 1,
  multiline = false,
  requiredMessage,
}) => {
  const { control } = useFormContext();

  return (
    <Controller
      name={name}
      control={control}
      rules={requiredMessage ? { required: requiredMessage } : {}}
      render={({ field, fieldState }) => (
        <TextField
          {...field}
          label={label}
          type={type}
          defaultValue={defaultValue}
          rows={rows}
          multiline={multiline}
          error={!!fieldState?.error}
          helperText={fieldState?.error?.message}
          fullWidth
        />
      )}
    />
  );
};

export default TextInput;
