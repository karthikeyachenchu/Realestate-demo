import { useState, useCallback } from 'react';

interface ValidationRule<T> {
  required?: boolean;
  minLength?: number;
  maxLength?: number;
  pattern?: RegExp;
  custom?: (value: T) => boolean;
  message: string;
}

interface FieldConfig {
  initialValue?: string;
  rules?: ValidationRule<string>[];
}

// eslint-disable-next-line @typescript-eslint/no-unused-vars
type FormConfig<T extends Record<string, FieldConfig>> = {
  [K in keyof T]: FieldConfig;
};

interface FormState<T extends Record<string, unknown>> {
  values: T;
  errors: Partial<Record<keyof T, string>>;
  touched: Partial<Record<keyof T, boolean>>;
  isValid: boolean;
  isSubmitting: boolean;
}

export const useForm = <T extends Record<string, FieldConfig>>(config: T) => {
  type FormValues = {
    [K in keyof T]: string;
  };

  const initialValues = Object.keys(config).reduce((acc, key) => {
    acc[key as keyof T] = config[key as keyof T].initialValue || '';
    return acc;
  }, {} as FormValues);

  const [state, setState] = useState<FormState<FormValues>>({
    values: initialValues,
    errors: {},
    touched: {},
    isValid: true,
    isSubmitting: false,
  });

  const validateField = useCallback(
    (name: keyof T, value: string): string => {
      const fieldConfig = config[name];
      if (!fieldConfig.rules) return '';

      for (const rule of fieldConfig.rules) {
        if (rule.required && !value.trim()) {
          return rule.message;
        }
        if (rule.minLength && value.length < rule.minLength) {
          return rule.message;
        }
        if (rule.maxLength && value.length > rule.maxLength) {
          return rule.message;
        }
        if (rule.pattern && !rule.pattern.test(value)) {
          return rule.message;
        }
        if (rule.custom && !rule.custom(value)) {
          return rule.message;
        }
      }

      return '';
    },
    [config]
  );

  const handleChange = useCallback(
    (name: keyof T, value: string) => {
      setState(prev => {
        const error = validateField(name, value);
        const newErrors = { ...prev.errors, [name]: error };
        const isValid = Object.values(newErrors).every(e => !e);

        return {
          ...prev,
          values: { ...prev.values, [name]: value },
          errors: newErrors,
          isValid,
        };
      });
    },
    [validateField]
  );

  const handleBlur = useCallback((name: keyof T) => {
    setState(prev => ({
      ...prev,
      touched: { ...prev.touched, [name]: true },
    }));
  }, []);

  const validateAll = useCallback((): boolean => {
    const errors: Partial<Record<keyof T, string>> = {};

    for (const key of Object.keys(config) as (keyof T)[]) {
      const error = validateField(key, state.values[key]);
      if (error) errors[key] = error;
    }

    const isValid = Object.values(errors).every(e => !e);

    setState(prev => ({
      ...prev,
      errors,
      touched: Object.keys(config).reduce(
        (acc, key) => ({ ...acc, [key]: true }),
        {}
      ) as Partial<Record<keyof T, boolean>>,
      isValid,
    }));

    return isValid;
  }, [config, state.values, validateField]);

  const handleSubmit = useCallback(
    (onSubmit: (values: FormValues) => void | Promise<void>) => async (e?: React.FormEvent) => {
      e?.preventDefault();

      if (!validateAll()) return;

      setState(prev => ({ ...prev, isSubmitting: true }));

      try {
        await onSubmit(state.values);
      } finally {
        setState(prev => ({ ...prev, isSubmitting: false }));
      }
    },
    [state.values, validateAll]
  );

  const reset = useCallback(() => {
    setState({
      values: initialValues,
      errors: {},
      touched: {},
      isValid: true,
      isSubmitting: false,
    });
  }, [initialValues]);

  const setFieldValue = useCallback((name: keyof T, value: string) => {
    handleChange(name, value);
  }, [handleChange]);

  const setFieldError = useCallback((name: keyof T, error: string) => {
    setState(prev => ({
      ...prev,
      errors: { ...prev.errors, [name]: error },
      isValid: false,
    }));
  }, []);

  return {
    values: state.values,
    errors: state.errors,
    touched: state.touched,
    isValid: state.isValid,
    isSubmitting: state.isSubmitting,
    handleChange,
    handleBlur,
    handleSubmit,
    reset,
    setFieldValue,
    setFieldError,
    validateAll,
  };
};

export default useForm;
