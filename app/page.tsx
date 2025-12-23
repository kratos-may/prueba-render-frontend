'use client';

import { useState } from 'react';
import axios from 'axios';

export default function Home() {
  const [formData, setFormData] = useState({
    name: '',
    surname: '',
    installation: 'it1',
  });
  const [message, setMessage] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const apiUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001';
      await axios.post(`${apiUrl}/users`, formData);
      setMessage('User registered successfully in ' + formData.installation);
    } catch (error) {
      console.error(error);
      setMessage('Error registering user');
    }
  };

  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-24 bg-gray-100 dark:bg-zinc-900">
      <div className="z-10 max-w-5xl w-full items-center justify-between font-mono text-sm lg:flex flex-col gap-8">
        <h1 className="text-4xl font-bold text-gray-900 dark:text-white">User Registration</h1>

        <form onSubmit={handleSubmit} className="bg-white dark:bg-zinc-800 p-8 rounded-lg shadow-md w-full max-w-md flex flex-col gap-4">
          <div className="flex flex-col gap-2">
            <label htmlFor="name" className="text-gray-700 dark:text-gray-300">Name</label>
            <input
              type="text"
              name="name"
              id="name"
              value={formData.name}
              onChange={handleChange}
              className="p-2 border rounded-md dark:bg-zinc-700 dark:border-zinc-600 dark:text-white"
              required
            />
          </div>

          <div className="flex flex-col gap-2">
            <label htmlFor="surname" className="text-gray-700 dark:text-gray-300">Surname</label>
            <input
              type="text"
              name="surname"
              id="surname"
              value={formData.surname}
              onChange={handleChange}
              className="p-2 border rounded-md dark:bg-zinc-700 dark:border-zinc-600 dark:text-white"
              required
            />
          </div>

          <div className="flex flex-col gap-2">
            <label htmlFor="installation" className="text-gray-700 dark:text-gray-300">Installation</label>
            <select
              name="installation"
              id="installation"
              value={formData.installation}
              onChange={handleChange}
              className="p-2 border rounded-md dark:bg-zinc-700 dark:border-zinc-600 dark:text-white"
            >
              <option value="it1">Installation 1 (it1)</option>
              <option value="it2">Installation 2 (it2)</option>
              <option value="it3">Installation 3 (it3)</option>
            </select>
          </div>

          <button type="submit" className="bg-blue-500 text-white p-2 rounded-md hover:bg-blue-600 transition-colors">
            Register
          </button>

          {message && <p className="text-center mt-4 text-lg font-semibold text-green-600 dark:text-green-400">{message}</p>}
        </form>
      </div>
    </main>
  );
}
