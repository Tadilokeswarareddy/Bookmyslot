import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import AuthLayout from "../components/AuthLayout";
import Field from "../components/Field";
import Button from "../components/Button";
import Alert from "../components/Alert";
import { register } from "../lib/auth";

const empty = { fullName: "", email: "", password: "", confirmPassword: "" };

function validate(f) {
  const e = {};
  if (!f.fullName.trim()) e.fullName = "Enter your full name.";
  if (!/^\S+@\S+\.\S+$/.test(f.email.trim())) e.email = "Enter a valid email address.";
  if (f.password.length < 8) e.password = "Use at least 8 characters.";
  if (!f.confirmPassword || f.confirmPassword !== f.password) e.confirmPassword = "Passwords don't match.";
  return e;
}

export default function Register() {
  const navigate = useNavigate();
  const [form, setForm] = useState(empty);
  const [errors, setErrors] = useState({});
  const [formError, setFormError] = useState("");
  const [loading, setLoading] = useState(false);

  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  async function submit(e) {
    e.preventDefault();
    const next = validate(form);
    setErrors(next);
    setFormError("");
    if (Object.keys(next).length) return;

    setLoading(true);
    try {
      await register({ fullName: form.fullName.trim(), email: form.email.trim(), password: form.password });
      navigate("/login", { state: { registered: true } });
    } catch (err) {
      setFormError(err.status === 409 ? "An account with this email already exists." : err.message);
      setErrors(err.fieldErrors ?? {});
      setLoading(false);
    }
  }

  return (
    <AuthLayout title="Create your account" subtitle="Start managing bookings in minutes.">
      <form onSubmit={submit} noValidate className="space-y-4">
        <Alert>{formError}</Alert>
        <Field label="Full name" name="fullName" autoComplete="name" placeholder="Alex Thompson"
          value={form.fullName} onChange={change} error={errors.fullName} />
        <Field label="Email" name="email" type="email" autoComplete="email" placeholder="you@business.com"
          value={form.email} onChange={change} error={errors.email} />
        <Field label="Password" name="password" type="password" autoComplete="new-password"
          placeholder="At least 8 characters" value={form.password} onChange={change} error={errors.password} />
        <Field label="Confirm password" name="confirmPassword" type="password" autoComplete="new-password"
          value={form.confirmPassword} onChange={change} error={errors.confirmPassword} />
        <Button type="submit" loading={loading} className="w-full">Create account</Button>
      </form>
      <p className="mt-6 text-center text-sm text-muted">
        Already have an account?{" "}
        <Link to="/login" className="font-semibold text-brand-700 hover:underline">Log in</Link>
      </p>
    </AuthLayout>
  );
}
