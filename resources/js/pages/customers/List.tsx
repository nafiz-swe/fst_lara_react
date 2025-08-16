import { useEffect, useState } from 'react';

interface Customer {
  id: number;
  name: string;
  email: string;
}

export default function CustomerList() {
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('http://127.0.0.1:8000/api/customers')
      .then((res) => res.json())
      .then((data) => {
        setCustomers(data.data);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return <div className="p-6">Loading customers...</div>;
  }

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Customers List</h1>
      <ul className="space-y-2">
        {customers.map((customer) => (
          <li key={customer.id} className="border p-2 rounded">
            {customer.name} - {customer.email}
          </li>
        ))}
      </ul>
    </div>
  );
}
