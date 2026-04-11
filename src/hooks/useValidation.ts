import { useState } from "react";

type fieldErrors = {
  firstname?: string | null;
  lastname?: string | null;
  email?: string | null;
  password?: string | null;
  confirmPassword?: string | null;
};

type formValues = {
  firstname?: string;
  lastname?: string;
  email?: string;
  password?: string;
  confirmPassword?: string;
};


// firstname validation
const validateFirstName = (firstname: string): string | null => {
  if (!firstname.trim()) {
    return "firstname is required";
  }
  if (firstname.trim().length < 3) {
    return "Firstname must be atleast 3 characters";
  }
  if (firstname.trim().length > 250) {
    return "firstName must not be more than 250 words";
  }
  return null;
};

// lastname validation
const validateLastName = (lastname: string): string | null => {
  if (!lastname.trim()) {
    return "LastName is required";
  }
  if (lastname.trim().length < 3) {
    return "Lastname must be atleast 3 characters";
  }
  if (lastname.trim().length > 250) {
    return "lastName must not be more than 250 words";
  }
  return null;
};

// email validation
const validateEmail = (email: string): string | null => {
  if (!email.trim()) {
    return " email is required";
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    return "Please enter a valid email (eg name@example.com)";
  }
  return null;
};

const validatePassword = (password: string): string | null => {
  if (!password.trim()) {
    return "password is required";
  }
  if (password.length < 8) {
    return " password must be at least 8 characters";
  }
  if (!/[A-Z]/.test(password)) {
    return " password must include atleast on uppercase";
  }
  if (!/[0-9]/.test(password)) {
    return "password must at least contain one number";
  }
  if (!/[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/.test(password)) {
    return " password must at least contain one special character";
  }

  return null;
};
const validateConfirmPassword = (
  password: string,
  confirmPassword: string,
): string | null => {
  if (!confirmPassword) {
    return "please re-comfirm your password";
  }
  if (password !== confirmPassword) {
    return "password do not match";
  }
  return null;
};

const useValidation = (mode: "signup" | "login") => {
  const [values, setValues] = useState<formValues>({
    firstname: "",
    lastname: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const [errors, setErrors] = useState<fieldErrors>({
    firstname: null,
    lastname: null,
    email: null,
    password: null,
    confirmPassword: null,
  });
  const [touched, setTouched] = useState<Record<string, boolean>>({
    firstname: false,
    lastname: false,
    email: false,
    password: false,
    confirmPassword: false,
  });
  const [showPassword, setShowPassword] = useState<boolean>(false);
  const [showConfirmPassword, setShowConfirmPassword] =
    useState<boolean>(false);

  const detailsChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;

    setValues((prev) => ({ ...prev, [name]: value }));

    if (touched[name]) {
      validateField(name, value);
    }
  };

  const detailsBlur = (e: React.FocusEvent<HTMLInputElement>) => {
    const { name, value } = e.target;

    setTouched((prev) => ({ ...prev, [name]: true }));
    validateField(name, value);
  };

  const validateField = (name: string, value: string) => {
    let error: string | null = null;

    switch (name) {
      case "firstname":
        error = mode === "signup" ? validateFirstName(value) : null;
        break;

      case "lastname":
        error = mode === "signup" ? validateLastName(value) : null;
        break;

      case "email":
        error = validateEmail(value);
        break;

      case "password":
        error = validatePassword(value);

        if (touched.confirmPassword && values.confirmPassword) {
          setErrors((prev) => ({
            ...prev,
            confirmPassword: validateConfirmPassword(
              value,
              values.confirmPassword || "",
            ),
          }));
        }
        break;
      case "confirmPassword":
        error = validateConfirmPassword(values.password || "", value);
        break;

      default:
        break;
    }
    setErrors((prev) => ({ ...prev, [name]: error }));
  };

  const validateAll = (): boolean => {
    setTouched({
      firstname: true,
      lastname: true,
      email: true,
      password: true,
      confirmPassword: true,
    });

    const firstnameError =
      mode === "signup" ? validateFirstName(values.firstname || "") : null;
    const lastnameError =
      mode === "signup" ? validateLastName(values.lastname || "") : null;
    const emailError = validateEmail(values.email || "");
    const passwordError = validatePassword(values.password || "");
    const confirmPasswordError =
      mode === "signup"
        ? validateConfirmPassword(
            values.password || "",
            values.confirmPassword || "",
          )
        : null;

    setErrors({
      firstname: firstnameError,
      lastname: lastnameError,
      email: emailError,
      password: passwordError,
      confirmPassword: confirmPasswordError,
    });
    return (
      firstnameError === null &&
      lastnameError === null &&
      emailError === null &&
      passwordError === null &&
      confirmPasswordError === null
    );
  };

  const getPasswordStrength = (): { score: number; label: string } => {
    const passwordetails = values.password || "";
    if (!passwordetails) return { score: 0, label: "" };

    let score = 0;
    if (passwordetails.length >= 8) score++;
    if (/[A-Z]/.test(passwordetails)) score++;
    if (/[0-9]/.test(passwordetails)) score++;
    if (/[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/.test(passwordetails)) score++;

    const labels = ["", "Weak", "Fair", "Good", "Strong"];
    return { score, label: labels[score] };
  };

  const reset = () => {
    setValues({
      firstname: "",
      lastname: "",
      email: "",
      password: "",
      confirmPassword: "",
    });
    setErrors({
      firstname: null,
      lastname: null,
      email: null,
      password: null,
      confirmPassword: null,
    });
    setTouched({
      firstname: false,
      lastname: false,
      email: false,
      password: false,
      confirmPassword: false,
    });
  };

  return {
    values,
    errors,
    touched,
    showPassword,
    showConfirmPassword,
    setShowPassword,
    setShowConfirmPassword,
    setValues,
    detailsChange,
    detailsBlur,
    validateAll,
    getPasswordStrength,
    reset,
  };
};

export default useValidation;
