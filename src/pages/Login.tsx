import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import useValidation from "../hooks/useValidation";
import axios from "axios";
import { useDispatch } from "react-redux";
import { setCredentials } from "../store/authSlice";

const Login = () => {
  const {
    validateAll,
    touched,
    errors,
    values,
    detailsChange,
    detailsBlur,
    showPassword,
    setShowPassword,
  } = useValidation("login");

  const [submitting, setSubmitting] = useState<boolean>(false);
  const [success, setSuccess] = useState<boolean>(false);
  const [authError, setAuthError] = useState<string | null>(null);

  const dispatch = useDispatch()

  const navigate = useNavigate();

  const formSubmit = async (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    setAuthError(null);

    // const isValid = validateAll();
    // if (!isValid) return;
    const username = values.email?.split("@")[0];
    
    ;
    try {
      setSubmitting(true);
      
      const response = await axios.post("https://dummyjson.com/auth/login", {
        username,
        password: values.password,
      });

      dispatch(setCredentials({
        user: response.data,
        token: response.data.accessToken
      }))

      setSuccess(true);
      setTimeout(() => navigate("/"), 1500);
    } catch (err) {
     setAuthError(axios.isAxiosError(err) ? err.response?.data.message || err.message : "Login failed")
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="form-wrap">
      <div className="form-header">
        <h2 className="form-header_title">Welcome back</h2>
        <p className="form-header_sub">
          Don't have an account yet ?
          <Link className="form-header_link" to="/signup">Sign up for free</Link>{" "}
        </p>
      </div>

      
      {authError && <div className="auth-field_error-msg"> {authError}</div>}
      <form onSubmit={formSubmit} className="auth-form" noValidate>
        <div
          className={`auth-field ${touched.email && !errors.email && values.email ? "auth-field--success" : ""} ${touched.email && errors.email ? "auth-field--error" : ""}`}
        >
          <label className="auth-field_label" htmlFor="email">
            Email
          </label>
          <div className="auth-field_input-wrap">
            <input
              className="auth-field_input"
              type="email"
              id="email"
              name="email"
              value={values.email}
              onChange={detailsChange}
              onBlur={detailsBlur}
            />
            {touched.email && !errors.email && values.email && (
              <span className="auth-field_icon">✓</span>
            )}
          </div>
          {touched.email && errors.email && (
            <span className="auth-field_error-msg">{errors.email}</span>
          )}
        </div>

        <div
          className={`auth-field ${touched.password && !errors.password && values.password ? "auth-field--success" : ""} ${touched.password && errors.password ? "auth-field--error" : ""}`}
        >
          <label className="auth-field_label" htmlFor="password">
            Password
          </label>

          <div className="auth-field_input-wrap">
            <input
              className="auth-field_input"
              id="password"
              type={showPassword ? "text" : "password"}
              name="password"
              value={values.password}
              onChange={detailsChange}
              onBlur={detailsBlur}
            />
            <button
              type="button"
              className="auth-field_toggle"
              onClick={() => setShowPassword((prev) => !prev)}
              aria-label={showPassword ? "Hide password" : "Show password"}
            >
              {showPassword ? "Hide" : "Show"}
            </button>
          </div>
          {touched.password && errors.password && (
            <span className="auth-field_error-msg">{errors.password}</span>
          )}
        </div>

        <div className="auth-form__forgot">
          <a href="#" className="auth-form_link">
            Forgot your password?
          </a>
        </div>

        <button type="submit" className="auth-button" disabled={submitting}>
          {submitting ? (
            <span className="auth-button_loading">Signing in ...</span>
          ) : (
            "Login"
          )}
        </button>
        {success && (
        <div className="auth-alert_success"> ✓ Logged in! Redirecting..</div>
      )}
      </form>
    </div>
  );
};

export default Login;
