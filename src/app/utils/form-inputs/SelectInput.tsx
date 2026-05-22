"use client";
import { FormControl, InputLabel, MenuItem, Select, } from "@mui/material";
import { Controller, useFormContext } from "react-hook-form";
type SelectInputProps<T = string> = {
  label: string;
  name: string;
  values: T[];
  disabled?: boolean;
  requiredMessage?: string;
  sx?: object;
};

const SelectInput = <T extends string | number>({
  label,
  name,
  values,
  disabled = false,
  requiredMessage,
  sx = {},
}: SelectInputProps<T>) => {
  const { control } = useFormContext();

  return (
    <Controller
      name={name}
      control={control}
      rules={requiredMessage ? { required: requiredMessage } : {}}
      render={({ field, fieldState }) => (
        <FormControl fullWidth sx={sx} disabled={disabled} error={!!fieldState?.error}>
          <InputLabel>{label}</InputLabel>
          <Select {...field} label={label}>
            {values.map((option) => (
              <MenuItem key={option} value={option}>
                {option}
              </MenuItem>
            ))}
          </Select>
          {fieldState?.error && (
            <p style={{ color: "red", marginTop: "4px" }}>{fieldState.error.message}</p>
          )}
        </FormControl>
      )}
    />
  );
};

export default SelectInput;
