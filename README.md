# CCS McLays B2B E-Commerce Demo

A comprehensive B2B e-commerce platform demo showcasing a full-featured procurement system with multi-role access, budget management, and approval workflows.

![CCS McLays B2B Platform](./banner.png)

## Overview

This demo platform simulates a complete B2B procurement system built for enterprise buyers and suppliers. It includes separate portals for buyers, approvers, and administrators, with features like budget tracking, order approvals, product catalogs, and comprehensive analytics.

**Live Demo**: https://ouzifeng.github.io/syncspider-b2b-demo-fullfat/

## Key Features

### 👥 Multi-Role Access System

#### **B2B Buyer Portal**
- Self-service product catalog with search and filtering
- Shopping cart with bulk ordering capabilities
- Budget tracking across multiple cost centers
- Order history and status tracking
- Bulk CSV upload for large orders
- Real-time budget availability checking

#### **Approver Dashboard**
- Pending order approval queue
- Order review and approval workflows
- Budget validation and override capabilities
- PO number assignment
- Approval history and audit trail
- Multi-level approval routing

#### **Admin Portal**
- Analytics dashboard with sales metrics
- Product management and catalog control
- User management and permissions
- Customer configuration and setup
- Cost center management
- Order monitoring and reporting
- CSV data import capabilities

### 🛒 B2B E-Commerce Features

- **Product Catalog**: Searchable product database with detailed specifications
- **Cart Management**: Persistent cart with quantity controls and pricing
- **Bulk Ordering**: CSV upload for large order processing
- **Budget Controls**: Real-time budget tracking and enforcement
- **Approval Workflows**: Multi-tier approval system for purchase orders
- **Order Tracking**: Complete order lifecycle management
- **Cost Center Allocation**: Department-level budget distribution

### 📊 Analytics & Reporting

- Sales performance dashboards
- Budget utilization metrics
- Order approval analytics
- Customer spending trends
- Product performance tracking

## Page Structure

### Admin Pages
- `index.html` - Analytics Dashboard
- `product-management.html` - Product Catalog Management
- `user-management.html` - User Administration
- `customer-config.html` - Customer Setup & Configuration
- `cost-centers.html` - Budget & Cost Center Management
- `orders-panel.html` - Order Monitoring
- `invite-users.html` - User Invitation System
- `csv-upload.html` - Bulk Data Import

### Approver Pages
- `approver-dashboard.html` - Order Approval Queue
- Order review and approval interface
- Budget override controls

### Buyer Portal Pages
- `b2b-login.html` - B2B Portal Login
- `buyer-dashboard.html` - Buyer Overview Dashboard
- `buyer-products.html` - Product Catalog Browser
- `buyer-product-detail.html` - Product Detail View
- `buyer-cart.html` - Shopping Cart
- `buyer-checkout.html` - Checkout Process
- `buyer-orders.html` - Order History
- `buyer-budget.html` - Budget Tracking
- `buyer-bulk-upload.html` - CSV Order Upload

### Authentication
- `signin.html` - Admin Login
- `signup.html` - Admin Registration
- `b2b-login.html` - Buyer/Approver Login

## Technology Stack

- **Frontend**: HTML5, Alpine.js, Tailwind CSS v4
- **Build Tool**: Webpack 5
- **Charts**: ApexCharts, Chart.js
- **UI Components**: Custom components with dark mode support
- **Calendar**: FullCalendar
- **Maps**: JSVectorMap
- **File Upload**: Dropzone.js

## Getting Started

### Prerequisites

- Node.js 18.x or later
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone https://github.com/ouzifeng/syncspider-b2b-demo-fullfat.git
cd syncspider-b2b-demo-fullfat
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm start
```

The application will open in your browser at `http://localhost:3000`

### Build for Production

```bash
npm run build
```

The production files will be generated in the `build/` directory.

### Deploy to GitHub Pages

```bash
npm run deploy
```

## Demo Access Points

### Admin Portal Access
- **URL**: `/index.html` or `/signin.html`
- **Purpose**: Analytics, product management, user administration
- **Features**: Full system configuration and monitoring

### B2B Portal Access
- **URL**: `/b2b-login.html`
- **Purpose**: Buyer and approver interfaces
- **Buyer Role**: Product browsing, cart, checkout, budget tracking
- **Approver Role**: Order approvals, budget validation

## User Roles

### 1. **Administrator**
Full system access including:
- Analytics and reporting
- Product catalog management
- User and customer management
- Cost center configuration
- System settings

### 2. **Approver**
Order approval capabilities:
- Review pending orders
- Approve/reject purchase requests
- Assign PO numbers
- Budget override authority
- Approval history access

### 3. **Buyer**
Procurement user with:
- Product catalog access
- Shopping cart functionality
- Budget visibility
- Order submission
- Order history tracking
- Bulk upload capabilities

## Project Structure

```
├── src/
│   ├── index.html              # Admin Analytics Dashboard
│   ├── b2b-login.html          # B2B Portal Login
│   ├── buyer-*.html            # Buyer Portal Pages
│   ├── approver-dashboard.html # Approver Dashboard
│   ├── *-management.html       # Admin Management Pages
│   ├── js/
│   │   ├── index.js            # Main JS entry point
│   │   └── components/         # Reusable components
│   ├── css/
│   │   └── style.css           # Custom styles
│   ├── images/                 # Image assets
│   └── partials/               # Reusable HTML components
├── build/                      # Production build output
├── .github/
│   └── workflows/
│       └── deploy.yml          # GitHub Actions deployment
├── webpack.config.js           # Build configuration
└── package.json               # Dependencies and scripts
```

## Available Scripts

- `npm start` - Start development server on port 3000
- `npm run build` - Build for production
- `npm run deploy` - Deploy to GitHub Pages
- `npm run sort` - Format code with Prettier

## Features Showcase

### Budget Management
Real-time budget tracking with visual indicators, multi-cost center support, and automatic budget validation during checkout.

### Approval Workflows
Configurable multi-tier approval routing based on order value, automatic notification system, and comprehensive audit trails.

### Bulk Ordering
CSV template download, validation and preview before submission, and automatic error detection and reporting.

### Product Catalog
Advanced search and filtering, product variants and specifications, real-time inventory visibility, and pricing tiers for different customers.

### Analytics Dashboard
Sales performance metrics, budget utilization tracking, top products and customers, and order approval statistics.

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Dark Mode

The entire platform supports dark mode with automatic preference detection and manual toggle in the UI.

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## Support & Contact

For questions or support regarding this demo:
- Create an issue in the GitHub repository
- Contact: CCS McLays Team

## Acknowledgments

Built with:
- [Tailwind CSS](https://tailwindcss.com)
- [Alpine.js](https://alpinejs.dev)
- [ApexCharts](https://apexcharts.com)
- [FullCalendar](https://fullcalendar.io)

---

**Note**: This is a demonstration platform. All data shown is sample data for demonstration purposes only.
