# Ironclad Inventory

# Prompt: Create a Complete Hardware Company Website with Inventory Management

Build a modern, responsive, and professional website for a hardware company that sells iron materials and all types of home hardware products. The website should be attractive, fast, mobile-friendly, SEO-optimized, and designed to increase customer inquiries and sales.

## Company Overview

The company specializes in:

* 12mm Iron

* 16mm Iron

* 18mm Iron

* TMT Bars

* Steel Rods

* Iron Angles

* MS Pipes

* GI Pipes

* Cement

* Binding Wire

* Nails

* Screws

* Bolts & Nuts

* Hinges

* Door Handles

* Door Locks

* Paints

* Plumbing Materials

* Electrical Items

* Roofing Sheets

* PVC Pipes & Fittings

* Construction Hardware

* Home Improvement Materials

* And all other hardware-related products.

The website should allow adding unlimited products in the future.

---

# Website Pages

## Home Page

Include:

* Large hero banner with hardware background

* Company introduction

* Featured products

* Why choose us

* Product categories

* Customer testimonials

* Brands we deal with

* Latest offers section

* Call-to-action buttons

* Contact information

* Embedded Google Map

* Footer with quick links

---

## About Us

Include:

* Company history

* Mission

* Vision

* Years of experience

* Quality assurance

* Trusted supplier information

---

## Products Page

Create product categories with images.

Examples:

### Iron & Steel

* 12mm Iron

* 16mm Iron

* 18mm Iron

* Steel Rods

* TMT Bars

### Building Materials

* Cement

* Binding Wire

* Roofing Sheets

### Plumbing

* PVC Pipes

* GI Pipes

* Fittings

### Electrical

* Switches

* Wires

* LED Lights

* Conduits

### Home Hardware

* Locks

* Handles

* Hinges

* Screws

* Nails

* Bolts

* Fasteners

Each product should have:

* Image

* Product Name

* Description

* Category

* Specifications

* Availability Status

* Inquiry Button

---

## Services

Show services like:

* Retail Sales

* Wholesale Supply

* Bulk Orders

* Construction Material Supply

* Home Hardware Supply

* Delivery Service

---

## Gallery

Display images of:

* Store

* Warehouse

* Products

* Deliveries

* Customer Projects

---

## Contact Page

Include:

* Contact Form

* Name

* Phone Number

* Email

* Message

Also include:

* Business Address

* Phone Numbers

* Email

* Google Map

* Business Hours

---

# Floating Buttons

Create floating buttons on every page.

## WhatsApp Button

Floating WhatsApp button in the bottom-right corner.

When clicked:

Open WhatsApp chat with the business number using a pre-filled message such as:

"Hello, I would like to know more about your hardware products."

---

## Call Button

Floating Call button for instant calling.

---

## Inventory Management (Owner Only)

Create a secure Admin Dashboard that is accessible only to the owner.

### Authentication

* Single owner account only.

* Secure login with username/email and password.

* No customer registration.

* No multiple users.

* Only the owner can access the admin dashboard.

---

# Admin Dashboard

Dashboard should show:

* Total Products

* Total Stock Available

* Total Stock Sold

* Low Stock Alerts

* Recently Added Products

* Recent Stock Transactions

---

# Product Management

Owner should be able to:

* Add new products

* Edit products

* Delete products

* Upload product images

* Set product category

* Set unit (pieces, kg, ton, bundle, etc.)

* Set minimum stock level for alerts

---

# Stock Management

Create a dedicated Stock Management page.

The owner should never manually calculate stock.

The system should automatically calculate stock.

Each stock transaction must include:

* Date & Time

* Product

* Quantity

* Transaction Type

* Notes (optional)

---

## Stock Transaction Form

Provide a dropdown menu containing all products.

Fields:

* Select Product (Dropdown)

* Quantity

* Transaction Type

Transaction Type should have two buttons or radio options:

**Add Stock**

* Adds quantity to inventory.

**Sold Stock**

* Deducts quantity from inventory.

Example:

Current Stock = 120

Add Stock = 50

New Stock = 170

If Sold = 20

Remaining Stock = 150

The system must automatically update inventory after every transaction.

---

# Stock History

Maintain a complete transaction history showing:

* Product

* Date

* Quantity Added

* Quantity Sold

* Current Balance

* Notes

Include search and filters by:

* Product

* Date

* Transaction Type

---

# Inventory Dashboard

Display:

* Total Products

* Total Stock

* Available Quantity

* Sold Quantity

* Low Stock Products

* Out of Stock Products

Use charts and graphs for better visualization.

---

# Alerts

Automatically notify the owner when stock falls below the minimum level.

Show alerts on the dashboard.

---

# Search Functionality

Admin should be able to search products instantly.

---

# Reports

Generate reports for:

* Daily Sales

* Weekly Sales

* Monthly Sales

* Stock Added

* Stock Sold

* Current Inventory

---

# Website Features

* Fully Responsive Design

* Fast Loading

* SEO Optimized

* Secure Admin Login

* Mobile Friendly

* Modern UI/UX

* Image Optimization

* Smooth Animations

* Product Search

* Product Categories

* Google Maps Integration

* WhatsApp Integration

* Contact Form Validation

* Spam Protection

* Clean Dashboard

* Professional Color Theme (Blue, Black, White, and Orange)

* Easy Navigation

---

# Additional Requirements

* Unlimited products can be added.

* Inventory updates must happen in real time.

* Prevent stock from going below zero.

* Confirm before deleting any product.

* Display success/error notifications for all actions.

* Protect all admin routes so only the owner can access them.

* Ensure the admin interface is simple, clean, and easy to use, even for someone with limited technical experience.

* The public website must never expose inventory controls or stock quantities unless explicitly enabled by the owner.

Build the website with production-quality code, modular architecture, responsive layouts, strong security practices, and a polished, professional appearance suitable for a real hardware business.

This project was built with [Lovable](https://lovable.dev).

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/6aa67f9c-4705-4fff-9055-36b7bce7644b).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
