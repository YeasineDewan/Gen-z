<?php

namespace App\Domains\Catalog;

use Illuminate\Database\Eloquent\Model;

/**
 * Product Domain Model
 * 
 * Represents a product in the catalog with variants, inventory, and pricing.
 */
class Product extends Model
{
    protected $fillable = [
        'title',
        'slug',
        'description',
        'handle',
        'status',
        'seo_title',
        'seo_description',
    ];

    protected $casts = [
        'created_at' => 'datetime',
        'updated_at' => 'datetime',
    ];

    // TODO: Add relationships, scopes, and domain methods
}

