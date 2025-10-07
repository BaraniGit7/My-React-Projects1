import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const SignupForm = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: ''
  });

  const handleChange = e => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = e => {
    e.preventDefault();
    console.log('Signing up:', formData);
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white p-8 rounded shadow-md w-80">
      <h2 className="text-2xl font-bold mb-4">Sign Up</h2>
      <input
        type="text"
        name="name"
        placeholder="Name"
        className="mb-3 w-full px-3 py-2 border rounded"
        value={formData.name}
        onChange={handleChange}
        required
      />
      <input
        type="email"
        name="email"
        placeholder="Email"
        className="mb-3 w-full px-3 py-2 border rounded"
        value={formData.email}
        onChange={handleChange}
        required
      />
      <input
        type="password"
        name="password"
        placeholder="Password"
        className="mb-4 w-full px-3 py-2 border rounded"
        value={formData.password}
        onChange={handleChange}
        required
      />
      <button
        type="submit"
        className="w-full bg-green-500 text-white py-2 rounded hover:bg-green-600 transition"
      >
        Sign Up
      </button>
      <p className="mt-4 text-sm text-center">
        Already have an account? <Link to="/" className="text-blue-500">Login</Link>
      </p>
    </form>
  );
};

export default SignupForm;
