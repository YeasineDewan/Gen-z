<?php

namespace App\Services\Payment;

use Exception;

/**
 * PayPal Payment Service
 */
class PaypalService
{
    public function __construct()
    {
        // TODO: Initialize PayPal client
    }

    public function createOrder(float $amount, string $currency): array
    {
        // TODO: Implement PayPal order creation
        throw new Exception('PaypalService::createOrder() not yet implemented');
    }
}

