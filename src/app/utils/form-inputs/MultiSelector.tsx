"use client";
import React from "react";
import { Autocomplete, TextField } from "@mui/material";
import { Controller, useFormContext } from "react-hook-form";

interface OptionType {
  title: string;
}

interface MultiSelectorProps {
  name: string;
  options: OptionType[];
  label?: string;
  placeholder?: string;
  freeSolo?: boolean;
  multiple?: boolean;
  requiredMessage?: string | null;
}

const MultiSelector: React.FC<MultiSelectorProps> = ({
  name,
  options,
  label = "Select Items",
  placeholder = "Type to search...",
  freeSolo = false,
  multiple = true,
  requiredMessage,
}) => {
  const { control } = useFormContext();

  return (
    <Controller
      name={name}
      control={control}
      rules={requiredMessage ? { required: requiredMessage } : {}}
      render={({ field, fieldState }) => (
        <Autocomplete
          {...field}
          freeSolo={freeSolo}
          multiple={multiple}
          options={options}
          getOptionLabel={(option) => option.title}
          onChange={(_, newValue) => field.onChange(newValue)}
          value={field.value || []}
          renderInput={(params) => (
            <TextField
              {...params}
              label={label}
              placeholder={placeholder}
              error={!!fieldState?.error}
              helperText={fieldState?.error?.message}
            />
          )}
        />
      )}
    />
  );
};

export default MultiSelector;
