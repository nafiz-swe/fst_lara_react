import { useForm } from '@inertiajs/react';

export default function Register() {
  const { data, setData, post, processing, errors, reset } = useForm({
    name: '',
    email: '',
    password: '',
    password_confirmation: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    post('/customers/register', {
      onSuccess: () => reset('password', 'password_confirmation'),
    });
  };

  return (
    <div className="max-w-md mx-auto mt-10 p-6 border rounded-xl">
      <h1 className="text-2xl font-bold mb-4">Customer Register</h1>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <input
            type="text"
            placeholder="Name"
            value={data.name}
            onChange={(e) => setData('name', e.target.value)}
            className="border p-2 w-full rounded"
          />
          {errors.name && <div className="text-red-500 text-sm">{errors.name}</div>}
        </div>

        <div>
          <input
            type="email"
            placeholder="Email"
            value={data.email}
            onChange={(e) => setData('email', e.target.value)}
            className="border p-2 w-full rounded"
          />
          {errors.email && <div className="text-red-500 text-sm">{errors.email}</div>}
        </div>

        <div>
          <input
            type="password"
            placeholder="Password"
            value={data.password}
            onChange={(e) => setData('password', e.target.value)}
            className="border p-2 w-full rounded"
          />
          {errors.password && <div className="text-red-500 text-sm">{errors.password}</div>}
        </div>

        <div>
          <input
            type="password"
            placeholder="Confirm Password"
            value={data.password_confirmation}
            onChange={(e) => setData('password_confirmation', e.target.value)}
            className="border p-2 w-full rounded"
          />
        </div>

        <button
          type="submit"
          disabled={processing}
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 disabled:opacity-60"
        >
          {processing ? 'Submitting...' : 'Register'}
        </button>
      </form>
    </div>
  );
}
