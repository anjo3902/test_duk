import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';

const Signup: React.FC = () => {
  const [form, setForm] = useState({
    fullName: '',
    email: '',
    password: '',
    confirmPassword: '',
    username: '',
    phone: '',
    avatar: undefined as File | undefined,
    dob: '',
    country: '',
    termsAccepted: false,
  });
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value, type, checked, files } = e.target as any;
    if (type === 'checkbox') {
      setForm({ ...form, [name]: checked });
    } else if (type === 'file') {
      setForm({ ...form, [name]: files[0] });
    } else {
      setForm({ ...form, [name]: value });
    }
  };

  const validate = () => {
    if (!form.fullName || !form.email || !form.password || !form.confirmPassword) return 'Please fill all required fields.';
    if (form.password.length < 6) return 'Password must be at least 6 characters.';
    if (form.password !== form.confirmPassword) return 'Passwords do not match.';
    if (!form.termsAccepted) return 'You must accept the terms.';
    return '';
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const err = validate();
    if (err) return setError(err);
    // Save user to localStorage for demo auth
    localStorage.setItem('user', JSON.stringify(form));
    setError('');
    navigate('/home');
  };

  return (
    <div className="card" style={{ maxWidth: 400, margin: '40px auto' }}>
      <h2 style={{ textAlign: 'center', color: '#bb86fc' }}>Sign Up</h2>
      <form onSubmit={handleSubmit}>
        <div style={{ marginBottom: 12 }}>
          <input
            className="input"
            name="fullName"
            placeholder="Full Name*"
            value={form.fullName}
            onChange={handleChange}
            required
          />
        </div>
        <div style={{ marginBottom: 12 }}>
          <input
            className="input"
            name="email"
            type="email"
            placeholder="Email*"
            value={form.email}
            onChange={handleChange}
            required
          />
        </div>
        <div style={{ marginBottom: 12 }}>
          <input
            className="input"
            name="password"
            type="password"
            placeholder="Password* (min 6 chars)"
            value={form.password}
            onChange={handleChange}
            required
            minLength={6}
          />
        </div>
        <div style={{ marginBottom: 12 }}>
          <input
            className="input"
            name="confirmPassword"
            type="password"
            placeholder="Confirm Password*"
            value={form.confirmPassword}
            onChange={handleChange}
            required
          />
        </div>
        <div style={{ marginBottom: 12 }}>
          <input
            className="input"
            name="username"
            placeholder="Username"
            value={form.username}
            onChange={handleChange}
          />
        </div>
        <div style={{ marginBottom: 12 }}>
          <input
            className="input"
            name="phone"
            placeholder="Phone"
            value={form.phone}
            onChange={handleChange}
          />
        </div>
        <div style={{ marginBottom: 12 }}>
          <input
            className="input"
            name="avatar"
            type="file"
            accept="image/*"
            onChange={handleChange}
          />
        </div>
        <div style={{ marginBottom: 12 }}>
          <input
            className="input"
            name="dob"
            type="date"
            placeholder="Date of Birth"
            value={form.dob}
            onChange={handleChange}
          />
        </div>
        <div style={{ marginBottom: 12 }}>
          <input
            className="input"
            name="country"
            placeholder="Country"
            value={form.country}
            onChange={handleChange}
          />
        </div>
        <div style={{ marginBottom: 12, display: 'flex', alignItems: 'center' }}>
          <input
            name="termsAccepted"
            type="checkbox"
            checked={form.termsAccepted}
            onChange={handleChange}
            required
            style={{ marginRight: 8 }}
          />
          <span>I accept the terms and conditions*</span>
        </div>
        {error && <div style={{ color: '#ff5252', marginBottom: 8 }}>{error}</div>}
        <button className="button" type="submit" style={{ width: '100%' }}>Sign Up</button>
      </form>
      <div style={{ marginTop: 16, textAlign: 'center' }}>
        Already have an account? <Link to="/login">Login</Link>
      </div>
    </div>
  );
};

export default Signup;
