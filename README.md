<div align="center">
  <h1><img src="https://gocartshop.in/favicon.ico" width="20" height="20" alt="ShopEasy Favicon">
   ShopEasy</h1>
  <p>
    An open-source multi-vendor e-commerce platform built with Next.js and Tailwind CSS.
  </p>
  <p>
    <a href="https://github.com/your-org/shopeasy/pulls"><img src="https://img.shields.io/badge/PRs-welcome-brightgreen.svg?style=for-the-badge" alt="PRs Welcome"></a>
    <a href="https://github.com/your-org/shopeasy/issues"><img src="https://img.shields.io/github/issues/your-org/shopeasy?style=for-the-badge" alt="GitHub issues"></a>
  </p>
</div>

---

## 📖 Table of Contents

- [✨ Features](#-features)
- [🛠️ Tech Stack](#-tech-stack)
- [🚀 Getting Started](#-getting-started)
- [🤝 Contributing](#-contributing)
- [📜 License](#-license)

---

## Features

- **Multi-Vendor Architecture:** Allows multiple vendors to register, manage their own products, and sell on a single platform.
- **Customer-Facing Storefront:** A beautiful and responsive user interface for customers to browse and purchase products.
- **Vendor Dashboards:** Dedicated dashboards for vendors to manage products, view sales analytics, and track orders.
- **Admin Panel:** A comprehensive dashboard for platform administrators to oversee vendors, products, and commissions.
- **Modern Tech Stack:** Built with Next.js 15, React 19, and Tailwind CSS for optimal performance.
- **State Management:** Uses Redux Toolkit for efficient state management across the application.
- **Responsive Design:** Fully responsive design that works on all device sizes.

## 🛠️ Tech Stack <a name="-tech-stack"></a>

- **Framework:** Next.js 15 (with Turbopack)
- **Styling:** Tailwind CSS
- **UI Components:** Lucide React for icons
- **State Management:** Redux Toolkit
- **Database:** Prisma ORM with PostgreSQL/SQLite
- **Frontend Libraries:** React 19, React Redux
- **Charts & Data Visualization:** Recharts
- **Toast Notifications:** React Hot Toast
- **Date Utilities:** date-fns

## 🚀 Getting Started <a name="-getting-started"></a>

### Prerequisites
Make sure you have Node.js installed on your system.

### Installation
First, install the dependencies. We recommend using `npm` for this project.

```bash
npm install
```

### Running the Application
Then, run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

### Database Setup
This project uses Prisma ORM. To set up the database:

```bash
npx prisma generate
npx prisma db push
```

The project is configured to use SQLite by default for development purposes.

---

## 📁 Project Structure

```
app/ - Main application pages and routing
├── (public)/ - Public-facing pages (home, shop, product, cart)
├── admin/ - Admin panel pages
├── store/ - Store owner dashboard pages
components/ - Reusable UI components
├── admin/ - Admin-specific components
├── store/ - Store-specific components
lib/ - Redux store and feature slices
│   └── features/ - Redux slices for cart, product, address, rating
prisma/ - Database schema and migrations
assets/ - Static assets
```

---

## 🤝 Contributing <a name="-contributing"></a>

We welcome contributions! Please see our [CONTRIBUTING.md](./CONTRIBUTING.md) for more details on how to get started.

---

## Acknowledgments

This project was originally forked from GoCart and rebranded as ShopEasy. Special thanks to the original contributors of the GoCart project.
