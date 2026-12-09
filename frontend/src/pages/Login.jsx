import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import AuthLayout from "../components/AuthLayout";
import Field from "../components/Field";
import Button from "../components/Button";
import Alert from "../components/Alert";
import { login } from "../lib/auth";

export default function Login() {
  const navigate = useNavigate();
  const { state } = useLocation();
  const [form, setForm] = useState({ email: "", password: "" });
  const [errors, setErrors] = useState({});
  const [formError, setFormError] = useState("");
  const [loading, setLoading] = useState(false);

  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  async function submit(e) {
    e.preventDefault();
    const next = {};
    if (!/^\S+@\S+\.\S+$/.test(form.email.trim())) next.email = "Enter a valid email address.";
    if (!form.password) next.password = "Enter your password.";
    setErrors(next);
    setFormError("");
    if (Object.keys(next).length) return;

    setLoading(true);
    try {
      await login({ email: form.email.trim(), password: form.password });
      // Navigating runs after tokens are saved; GuestRoute may also redirect to /dashboard.
      navigate(state?.from ?? "/dashboard", { replace: true });
    } catch (err) {
      setFormError(err.status === 401 ? "Incorrect email or password." : err.message);
      setErrors(err.fieldErrors ?? {});
      setLoading(false);
    }
  }

  return (
    <AuthLayout title="Welcome back" subtitle="Log in to your Booklumo account.">
      <form onSubmit={submit} noValidate className="space-y-4">
        {state?.registered && !formError && (
          <Alert type="success">Account created. You can log in now.</Alert>
        )}
        <Alert>{formError}</Alert>
        <Field label="Email" name="email" type="email" autoComplete="email" placeholder="you@business.com"
          value={form.email} onChange={change} error={errors.email} />
        <Field label="Password" name="password" type="password" autoComplete="current-password"
          value={form.password} onChange={change} error={errors.password} />
        <Button type="submit" loading={loading} className="w-full">Log in</Button>
      </form>
      <p className="mt-6 text-center text-sm text-muted">
        New to Booklumo?{" "}
        <Link to="/register" className="font-semibold text-brand-700 hover:underline">Create an account</Link>
      </p>
    </AuthLayout>
  );
}
