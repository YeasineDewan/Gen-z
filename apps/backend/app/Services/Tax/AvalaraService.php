<?php

namespace App\Services\Tax;

use Exception;

/**
 * Avalara Tax Service
 * 
 * Handles tax calculation and compliance via Avalara API.
 */
class AvalaraService
{
    public function __construct()
    {
        // TODO: Initialize Avalara client
    }

    /**
     * Calculate tax for an order
     */
    public function calculateTax(array $order): array
    {
        // TODO: Implement tax calculation
        throw new Exception('AvalaraService::calculateTax() not yet implemented');
    }
}

