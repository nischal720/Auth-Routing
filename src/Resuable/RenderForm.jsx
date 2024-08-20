import React from "react";
import { ErrorMessage } from "formik";
import {
  Grid,
  TextField,
  Checkbox,
  FormControlLabel,
  Select,
  MenuItem,
} from "@mui/material";

const RenderForm = ({ fields, formik }) => {
  const renderField = ({ label, name, type, row, options,required }) => {
    const { values, errors, touched, handleChange, handleBlur } = formik;

    switch (type) {
      case "text":
      case "email":
      case "password":
        return (
          <TextField
            name={name}
            label={label}
            type={type}
            multiline={Boolean(row)}
            rows={row}
            fullWidth
            value={values[name]}
            onChange={handleChange}
            onBlur={handleBlur}
            error={touched[name] && Boolean(errors[name])}
            helperText={touched[name] && errors[name]}
            required={required}

          />
        );

      case "checkbox":
        return (
          <FormControlLabel
            control={
              <Checkbox
                name={name}
                color="primary"
                checked={Boolean(values[name])}
                onChange={handleChange}
                onBlur={handleBlur}
              />
            }
            label={label}
          />
        );

      case "select":
        return (
          <Select
            name={name}
            label={label}
            fullWidth
            value={values[name]}
            onChange={handleChange}
            onBlur={handleBlur}
            error={touched[name] && Boolean(errors[name])}
            helperText={touched[name] && errors[name]}

            displayEmpty
          >
            <MenuItem value="" disabled>
              Select {label}
            </MenuItem>
            {options &&
              options.map((option, index) => (
                <MenuItem key={index} value={option.value}>
                  {option.label}
                </MenuItem>
              ))}
          </Select>
        );

      default:
        return null;
    }
  };

  return (
    <Grid container spacing={2}>
      {fields?.map((fieldConfig) => (
        <Grid item xs={fieldConfig.col} key={fieldConfig.name}>
          {renderField(fieldConfig)}
        </Grid>
      ))}
    </Grid>
  );
};

export default React.memo(RenderForm);
