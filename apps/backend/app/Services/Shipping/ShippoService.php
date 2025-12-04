<?php

namespace App\Services\Shipping;

use Exception;

/**
 * Shippo Shipping Service
 * 
 * Handles shipping rate calculation and label generation via Shippo API.
 */
class ShippoService
{
    public function __construct()
    {
        // TODO: Initialize Shippo client
    }

    /**
     * Get shipping rates for an address
     */
    public function getRates(array $shipment): array
    {
        // TODO: Implement rate calculation
        throw new Exception('ShippoService::getRates() not yet implemented');
    }

    /**
     * Create a shipping label
     */
    public function createLabel(string $rateId): array
    {
        // TODO: Implement label creation
        throw new Exception('ShippoService::createLabel() not yet implemented');
    }
}

