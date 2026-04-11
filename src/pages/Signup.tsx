import React, { useState } from "react";
import useValidation from "../hooks/useValidation";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";

const Signup = () => {
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const navigate = useNavigate();
  


  const {
    values,
    detailsChange,
    showPassword,
    showConfirmPassword,
    setShowPassword,
    setShowConfirmPassword,
    touched,
    errors,
    detailsBlur,
    validateAll,
    reset,
    getPasswordStrength,
  } = useValidation('signup')


  const signupSubmit = async (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    const isValid = validateAll();
    if(!isValid)return;
    
    const username = values.email?.split("@")[0]
    setError(null)

    try {
      setSubmitting(true);

      await axios.post("https://dummyjson.com/users/add", {
        username,
        password: values.password,
        email: values.email,
        firstname: values.firstname,
        lastname: values.lastname
     });
      setSuccess(true);
      reset();

      setTimeout(() => navigate("/login"), 2000);
    } catch (err) {
      setError(axios.isAxiosError(err) ? err.response?.data?.message || err.message : "signup failed")
    } finally {
      setSubmitting(false);
    }
  };

  const {score, label} = getPasswordStrength()
  

  return (
    <div className="form-wrap">
      <div className="form-header">
        <h1 className="form-header_title">Create an account</h1>
      </div>
      <form onSubmit={signupSubmit} className="auth-form" noValidate>
      <div className={`auth-field 
      ${touched.firstname && errors.firstname ? 'auth-field--error' : "" } 
      ${touched.firstname && !errors.firstname && values.firstname ? "auth-field--success" : ""} ` }>
          <label htmlFor="firstname" className="auth-field_label">
            Firstname
          </label>
          <div className="auth-field_input-wrap">
            <input
             className="auth-field_input"
              type="text"
              id="firstname"
              name="firstname"
              value={values.firstname}
              onChange={detailsChange}
              onBlur={detailsBlur}
              maxLength={250}
            />

            {touched.firstname && !errors.firstname && values.firstname &&(
              <span className="auth-field_icon">✓</span>
            )}
          </div>
          {touched.firstname && errors.firstname && (
            <p className="auth-field_error-msg">{errors.firstname}</p>
          )}
          {/* {values.firstname && (
            <p className="auth-field_hint">{values.firstname.length} / 250 characters</p>
          )} */}
        </div>

        <div className={`auth-field ${touched.lastname && errors.lastname ? "auth-field--error" : ""}
         ${touched.lastname && !errors.lastname && values.lastname ? "auth-field--success" : ""}`}>
          <label htmlFor="lastname" className="auth-field_label">
            Lastname
          </label>
          <div className="auth-field_input-wrap">
            <input
             className="auth-field_input"
              type="text"
              id="lastname"
              name="lastname"
              value={values.lastname}
              onChange={detailsChange}
              onBlur={detailsBlur}
              maxLength={250}
            />
            {touched.lastname && !errors.lastname && values.lastname && (
              <span className="auth-field_icon">✓</span>
            )}
          </div>
          {touched.lastname && errors.lastname && (
            <p className="auth-field_error-msg">{errors.lastname}</p>
          )}
        </div>

        <div className={`auth-field ${touched.email && errors.email ? "auth-field--error" : ""}
         ${touched.email && !errors.email && values.email ? "auth-field--success" : ""}`}>
          <label htmlFor="email" className="auth-field_label">
            Email
          </label>
          <div className="auth-field_input-wrap">
            <input
             className="auth-field_input"
              type="text"
              id="email"
              name="email"
              value={values.email}
              onChange={detailsChange}
              onBlur={detailsBlur}
              maxLength={250}
            />
            {touched.email && !errors.email && values.email && (
              <span className="auth-field_icon">✓</span>
            )}
          </div>
             {touched.email && errors.email && (
            <p className="auth-field_error-msg">{errors.email}</p>
          )}
        </div>

        <div className={`auth-field ${touched.password && errors.password ? "auth-field--error" : ""}
         ${touched.password && !errors.password && values.password ? "auth-field--success" : ""}`}>
          <label htmlFor="password" className="auth-field_label">
            Password
          </label>
          <div className="auth-field_input-wrap">
            <input
             className="auth-field_input"
              type={showPassword ? 'text' : 'password'}
              id="password"
              name="password"
              value={values.password}
              onChange={detailsChange}
              onBlur={detailsBlur}
              maxLength={250}
            />
            <button className="auth-field_toggle" type="button" onClick={() => setShowPassword(prev => !prev)} aria-label={showPassword ? 'Hide password' : 'show password'}>
                {showPassword ? 'Hide' : 'show'}
            </button>
          </div>
          {touched.password && errors.password && (
            <p className="auth-field_error-msg">{errors.password}</p>
          )}
          {label && (
            <span className={`auth-strength_label  auth-strength_label--${score}`}>{label}</span>
          )}
        </div>

      <div className={`auth-field ${touched.confirmPassword && errors.confirmPassword ? "auth-field--error" : ""}
         ${touched.confirmPassword && !errors.confirmPassword && values.confirmPassword ? "auth-field--success" : ""}`}>
          <label htmlFor="confirm-password" className="auth-field_label">
            Confirm password
          </label>
          <div className="auth-field_input-wrap">
            <input
            className="auth-field_input"
              type={showConfirmPassword ? 'text' : 'password'}
              id="confirmPassword"
              name="confirmPassword"
              value={values.confirmPassword}
              onChange={detailsChange}
              onBlur={detailsBlur}
              minLength={8}
            />
            <button className="auth-field_toggle" type="button" onClick={() => setShowConfirmPassword(prev => !prev)} aria-label={showConfirmPassword ? 'Hide password' : 'show password'}>
                {showConfirmPassword ? 'Hide' : 'show'}
            </button>
          </div>
          {touched.confirmPassword && errors.confirmPassword && (
                <p className="auth-field_error-msg">{errors.confirmPassword}</p>
              )}
          {touched.confirmPassword && !errors.confirmPassword && values.confirmPassword && (
                <p className="auth-field_hint auth-field_hint-ok">
                  ✓ Password matches
                </p>
              )}
        </div>
              {error && (<p className="auth-field_error-msg">{error}</p> )}
              <button type="submit" className="auth-button" disabled={submitting}>{submitting ? (
                <span className="auth-button_loading">Creating account ...</span>
              ): ('create account')}
              </button>
      </form>
      {success && (
              <div className="auth-alert_success">Account created! Redirecting to login.... </div>
              )}
      <div className="auth-footer">
        <p>Already have an account? <Link className="auth-footer_link" to={'/login'}>login</Link></p>
      </div>
      

    </div>
  );
};

export default Signup;
