<?php

namespace App\Http\Controllers\Auth;

use App\Http\Controllers\Controller;
use App\Models\Customer;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;
use Illuminate\Validation\Rules;
use Inertia\Inertia;
use Inertia\Response;

class CustomerRegisterController extends Controller
{
    // Register page দেখাবে
    public function create(): Response
    {
        // resources/js/pages/customers/register.tsx ফাইলকে রেন্ডার করবে
        return Inertia::render('customers/register');
    }

    // Register form submit হ্যান্ডেল করবে
    public function store(Request $request)
    {
        $validated = $request->validate([
            'name'     => ['required', 'string', 'max:255'],
            'email'    => ['required', 'string', 'lowercase', 'email', 'max:255', 'unique:customers,email'],
            'password' => ['required', 'confirmed', Rules\Password::defaults()],
        ]);

        Customer::create([
            'name'     => $validated['name'],
            'email'    => $validated['email'],
            'password' => Hash::make($validated['password']),
        ]);

        // চাইলে সাথে সাথে লগইন করাতে পারেন—তবে তার জন্য আলাদা guard/provider সেটআপ লাগে।
        // সহজ রাখতে আপাতত success মেসেজ দিয়ে redirect করছি।
        return redirect()->route('customers.register.show')->with('success', 'Customer registered successfully!');
    }
}
