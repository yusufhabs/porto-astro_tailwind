---
title: "App Manakhah: Household Goods E-Commerce"
description: "Laravel 12 online store web application featuring a product catalog, shopping cart, checkout, payment proof upload, and admin panel."
category: "it"
tags: ["Laravel 12", "PHP", "Bootstrap", "MySQL"]
image: "/images/app-manakhah-home.png"
gallery:
  - src: "/images/app-manakhah-catalog.png"
    caption: "Product Catalog & Category Filter"
  - src: "/images/app-manakhah-admin.png"
    caption: "Store Admin Dashboard"
year: "2025"
order: 4
---

## Overview
An e-commerce web application for daily household essentials supporting online ordering and in-store pickup, built with **Laravel 12** (`PHP ^8.2`), custom authentication controllers, and Bootstrap.

## Key Features
- **Customer Catalog & Browsing:** Home page, product categories, active product listings with category filtering, and product detail pages.
- **Cart, Checkout & Payments:** Manage cart items, complete checkout, upload payment proofs, and track order status history.
- **Admin Panel:** Store dashboard, product management (`Admin\ProductController`), payment proof confirmation, and order status updates.

## Database Structure
Manages data using `users` (with `role`), `categories`, `products`, `carts`, `orders`, `order_items`, and `payment_proofs` tables.
