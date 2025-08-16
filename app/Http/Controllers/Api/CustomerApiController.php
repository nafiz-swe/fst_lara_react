<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Customer;
use Illuminate\Http\Request;

class CustomerApiController extends Controller
{
    // GET /api/customers
// GET /api/customers
public function index()
{
    $customers = Customer::all();

    return response()->json([
        'status' => 'success',
        'data' => $customers,
    ]);
}

}
