/**
 * ============================================================================
 * KIAAN MARKETPLACE — CENTRALIZED PRODUCT CATALOG
 * ============================================================================
 * 
 * LOCATION: src/data/products.js
 * Comprehensive software catalog with full enterprise metadata, multiple screenshots,
 * live demo accounts, technical specifications, server requirements, and setup instructions.
 * ============================================================================
 */

export const PRODUCTS = [
  {
    id: 'recruitflow-pro-saas',
    slug: 'recruitflow-pro-saas',
    name: 'RecruitFlow Pro – Complete Recruitment SaaS Platform',
    category: 'HRMS & Recruitment SaaS',
    categoryId: 'hrms',
    shortDesc: 'Modern and feature-rich Laravel 13 Job Board & Recruitment SaaS platform designed for agencies, businesses, and staffing companies.',
    fullDesc: 'RecruitFlow Pro is a modern and feature-rich Laravel 13 Job Board & Recruitment SaaS platform designed for recruitment agencies, businesses, staffing companies and organizations. It provides dedicated experiences for Administrators, Employers and Jobseekers, along with a professional public-facing job portal. RecruitFlow Pro brings job publishing, candidate sourcing, applications, ATS workflows, employer management, subscriptions, content management and SEO tools together in one powerful platform.',
    whoShouldUse: 'Recruitment agencies, businesses, staffing companies, HR consultancies, and tech entrepreneurs looking to launch a professional job board, recruitment portal, or recruitment SaaS platform.',
    coverImage: 'https://images.unsplash.com/photo-1542744173-8e7e53415bb0?w=1000&auto=format&fit=crop&q=80',
    demoUrl: 'https://recruitflowpro.onlinefreegamezone.online/',
    demoVideoUrl: '',
    docUrl: 'https://docs.kiaantechnology.com/recruitflow-pro',
    screenshots: [
      { 
        url: 'https://images.unsplash.com/photo-1542744173-8e7e53415bb0?w=1000&auto=format&fit=crop&q=80', 
        caption: 'Super Admin Command Center & Metrics Dashboard' 
      },
      { 
        url: 'https://images.unsplash.com/photo-1551836022-d5d88e9218df?w=1000&auto=format&fit=crop&q=80', 
        caption: 'Employer ATS Candidate Pipeline & Interview Scheduler' 
      },
      { 
        url: 'https://images.unsplash.com/photo-1497215728101-856f4ea42174?w=1000&auto=format&fit=crop&q=80', 
        caption: 'Jobseeker Career Portal & Resume Builder Dashboard' 
      },
      { 
        url: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1000&auto=format&fit=crop&q=80', 
        caption: 'SaaS Subscription Plans & Billing Gateway Engine' 
      }
    ],
    demoAccounts: [
      { 
        role: 'Super Admin Console', 
        url: 'https://recruitflowpro.onlinefreegamezone.online/admin/login', 
        email: 'admin@demo.com', 
        password: 'password',
        note: 'Full command center access for platform monitoring, employer verification, and SEO.'
      },
      { 
        role: 'Employer / Business Workspace', 
        url: 'https://recruitflowpro.onlinefreegamezone.online/', 
        email: 'demo@employer.com', 
        password: 'Demo@123',
        note: 'Post jobs, review applicant resumes, manage ATS pipeline, and schedule interviews.'
      },
      { 
        role: 'Jobseeker / Student Portal', 
        url: 'https://recruitflowpro.onlinefreegamezone.online/', 
        email: 'demo@student.com', 
        password: 'Demo@123',
        note: 'Browse job opportunities, track submitted applications, and manage career profile.'
      }
    ],
    techSpecs: {
      framework: 'Laravel 13',
      language: 'PHP 8.2, PHP 8.3',
      database: 'MySQL 8.0+ / MariaDB',
      frontend: 'Modern Responsive UI (Blade, Tailwind/Vanilla CSS, Vanilla JS)',
      architecture: 'Laravel MVC Architecture & Repository Service Pattern',
      filesIncluded: '.php, .css, .html, .sql, .xml, JavaScript .js, Dockerfile, Documentation',
      softwareVersion: 'v2.4.0',
      firstRelease: '14 August 2026',
      lastUpdate: '26 August 2026'
    },
    requirements: [
      'PHP 8.2 or higher (PHP 8.3 fully supported)',
      'Laravel 13 framework core runtime',
      'MySQL 8.0+ or MariaDB database server',
      'Apache or Nginx Web Server with mod_rewrite enabled',
      'Composer package manager installed on server',
      'Required PHP Extensions (OpenSSL, PDO, Mbstring, Tokenizer, XML, Ctype, JSON, cURL, Fileinfo, GD)',
      'URL Rewriting Support enabled in web server host configuration',
      'SSL/HTTPS Certificate Recommended for production data security',
      'Writable Laravel Storage & Bootstrap Cache Directories (chmod 775)'
    ],
    installInstructions: [
      'Upload and unpack the Laravel application zip bundle onto your production web hosting server.',
      'Create a dedicated MySQL database and database user with full GRANT privileges.',
      'Copy .env.example to .env and configure database connection parameters (DB_DATABASE, DB_USERNAME, DB_PASSWORD).',
      'Configure application domain URL (APP_URL) and SMTP email server settings.',
      'Install Composer dependencies: composer install --optimize-autoloader --no-dev',
      'Generate encryption key: php artisan key:generate',
      'Run database schema migrations and seed initial platform data: php artisan migrate --seed',
      'Link public storage for candidate resume and logo uploads: php artisan storage:link',
      'Point your web server (Nginx/Apache) document root to the /public folder.',
      'Access the portal in your browser and log in to the Super Admin Command Center using default credentials.'
    ],
    featureGroups: [
      {
        title: 'Super Admin Management',
        icon: 'ShieldCheck',
        items: [
          'Command Center Executive Dashboard',
          'Employer Verification & Account Controls',
          'Jobseeker Directory & Profile Verification',
          'Job Posting Moderation & Quality Check',
          'Application Monitoring & Real-time Metrics',
          'SEO Keywords & Meta Tag Management',
          'SEO Landing Pages Dynamic Engine',
          'Job Categories & Industry Management',
          'CMS Content, Blog & Announcements Moderation',
          'Campus Hiring & Bulk Placement Portal',
          'Security, Role Permissions & System Logs'
        ]
      },
      {
        title: 'Employer Features & ATS Pipeline',
        icon: 'Briefcase',
        items: [
          'Dedicated Employer Workspace & Company Profile',
          'Create & Publish Job Vacancies with Templates',
          'Visual Kanban ATS Candidate Pipeline',
          'Interview Scheduler with Calendar Sync',
          'Candidate Talent Pool & Direct Sourcing Search',
          'Team Members & HR Role Permission Management',
          'Real-time Chat Hub with Prospective Candidates',
          'Subscription, Plan Invoices & Usage Tracking'
        ]
      },
      {
        title: 'Jobseeker Portal & Career Experience',
        icon: 'User',
        items: [
          'Professional Jobseeker Career Dashboard',
          'Advanced Job Search with Dynamic Filters & City SEO',
          'One-Click Job Applications & Application Tracking',
          'Dynamic Resume Builder & PDF Attachment Manager',
          'Automated Instant Job Match Alerts',
          'Skill Badges, Gamification Points & Profile Views Counter',
          'Referral Engine & Career Milestones Rewards',
          'In-depth Profile Analytics & Visibility Score'
        ]
      },
      {
        title: 'SaaS Monetization & Invoicing',
        icon: 'CreditCard',
        items: [
          'Tiered Subscription Plans Management',
          'Automated Stripe, Razorpay & Gateway Billing',
          'Employer Job Posting Limits & Quota Tracking',
          'AI Resume Screening Credit Management',
          'Instant PDF Tax Invoices & GST Reporting'
        ]
      },
      {
        title: 'SEO & Content Management Engine',
        icon: 'Globe',
        items: [
          'Automated High-Performance SEO Landing Pages',
          'Job & Category Structured Schema (JSON-LD)',
          'City-specific & Location SEO Routing',
          'Integrated Blog & Career Guidance Publisher',
          'Custom CMS Static Pages & Compliance Documents'
        ]
      }
    ],
    features: [
      'Modern Laravel 13 Recruitment SaaS with complete MVC codebase',
      'Super Admin Command Center with real-time analytics',
      'Employer Workspace with full ATS candidate pipeline',
      'Jobseeker Dashboard with resume builder and alerts',
      'Subscription & SaaS Billing with customizable plans',
      'Live Chat & Real-Time Communication Hub',
      'Advanced SEO & Dynamic City Landing Pages Engine',
      '100% Responsive interface for desktop, tablet, and mobile'
    ],
    modules: [
      'Super Admin Command Center',
      'Employer Dashboard & ATS Pipeline',
      'Jobseeker Portal & Resume Manager',
      'SaaS Subscription & Billing Engine',
      'Live Chat & Notifications System',
      'SEO & Content Management Suite'
    ],
    techStack: 'Laravel 13, PHP 8.2/8.3, MySQL 8.0+, Tailwind/Vanilla CSS, Blade Templates, Docker Ready',
    pricing: {
      isApproved: true,
      priceDisplay: '₹1,499',
      pricingNote: 'Regular Perpetual License. One-time fee, 100% self-hosted, includes complete source code.'
    },
    pricingTiers: {
      regular: '₹1,499',
      extended: '₹64,999',
      installationService: '₹2,999'
    },
    tags: ['job board', 'laravel', 'job portal', 'recruitment', 'saas', 'ats', 'candidate management', 'recruitment platform', 'employer dashboard', 'applicant tracking'],
    customizationAvailable: true,
    status: 'published',
    isFlagship: true,
    isFeatured: true
  },
  {
    id: 'kiaan-erp-enterprise',
    slug: 'kiaan-erp-enterprise',
    name: 'KiaanERP Enterprise',
    category: 'Enterprise Resource Planning',
    categoryId: 'erp',
    shortDesc: 'Complete business management software for finance, inventory, purchasing, and operations.',
    fullDesc: 'KiaanERP Enterprise is an all-in-one business software solution designed to streamline your daily commercial operations. It unites financial accounting, multi-currency ledger management, procurement workflows, and real-time operational reporting into a single intuitive system that you can install on your own servers or cloud.',
    whoShouldUse: 'Mid-sized to large enterprises, distributors, and manufacturing businesses that need centralized financial control, automated purchasing, and transparent operational ledgers.',
    coverImage: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1000&auto=format&fit=crop&q=80',
    demoUrl: 'https://erp.kiaantechnology.com',
    demoVideoUrl: '',
    docUrl: 'https://docs.kiaantechnology.com/erp-enterprise',
    screenshots: [
      { 
        url: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1000&auto=format&fit=crop&q=80', 
        caption: 'Operational Dashboard & Real-Time Executive KPI Analytics' 
      },
      { 
        url: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1000&auto=format&fit=crop&q=80', 
        caption: 'Multi-Currency Financial Ledger & Consolidated Profit/Loss' 
      },
      { 
        url: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=1000&auto=format&fit=crop&q=80', 
        caption: 'Automated Procurement Approvals & Vendor Price History' 
      }
    ],
    demoAccounts: [
      { 
        role: 'System Administrator', 
        url: 'https://erp.kiaantechnology.com/admin', 
        email: 'admin@kiaantechnology.com', 
        password: 'password',
        note: 'Complete administrative access to general ledger, user permissions, and tax configuration.'
      },
      { 
        role: 'Finance Officer / Auditor', 
        url: 'https://erp.kiaantechnology.com', 
        email: 'finance@demo.com', 
        password: 'Demo@123',
        note: 'Review balance sheets, bank reconciliations, and voucher journals.'
      }
    ],
    techSpecs: {
      framework: 'Node.js (Express) & React 19',
      language: 'TypeScript / Node.js 20 LTS',
      database: 'MySQL 8.0+ / PostgreSQL 16+',
      frontend: 'React 19 SPA with Vite & Modern Glassmorphism UI',
      architecture: 'Clean Architecture with Domain-Driven Design & RESTful APIs',
      filesIncluded: 'Source Code, Docker Compose cluster, SQL schema, Environment config, Documentation',
      softwareVersion: 'v3.1.2',
      firstRelease: 'January 2026',
      lastUpdate: 'September 2026'
    },
    requirements: [
      'Node.js 20 LTS or higher / Docker Engine 24+',
      'MySQL 8.0+ or MariaDB 10.11+ database server',
      'Linux Ubuntu 22.04 / 24.04 LTS or Cloud VPS',
      'Minimum 2 CPU Cores and 4 GB RAM recommended',
      'Nginx Web Server for Reverse Proxy and SSL Termination',
      'SSL/HTTPS Certificate (Let\'s Encrypt supported)'
    ],
    installInstructions: [
      'Clone repository bundle or extract deployment archive on your Linux host.',
      'Copy .env.example to .env and configure DB_HOST, DB_USER, DB_PASSWORD, and PORT.',
      'Launch container cluster using Docker Compose: docker compose up -d',
      'Execute database initialization migration: npm run db:migrate',
      'Configure Nginx reverse proxy with SSL certificate pointing to port 3000.',
      'Open browser and log in with default administrator credentials.'
    ],
    featureGroups: [
      {
        title: 'Financial Accounting & General Ledger',
        icon: 'CreditCard',
        items: [
          'Multi-Currency General Ledger with Real-Time Balance Sheet',
          'Automated Profit & Loss, Trial Balance, and Cash Flow Reports',
          'Bank Statement Reconciliation with Automated Matching',
          'Tax & GST-Compliant Invoicing and Voucher Generation'
        ]
      },
      {
        title: 'Procurement & Vendor Hierarchy',
        icon: 'Briefcase',
        items: [
          'Purchase Requisition and Multi-Level Approval Workflows',
          'Vendor Performance Rating and Historical Price Comparison',
          'Automated Goods Received Notes (GRN) Verification'
        ]
      },
      {
        title: 'Enterprise Security & Governance',
        icon: 'ShieldCheck',
        items: [
          'Granular Role-Based Staff Permissions (RBAC)',
          'Immutable Audit Logs for All Financial Ledger Entries',
          'Two-Factor Authentication (2FA) Support'
        ]
      }
    ],
    features: [
      'Multi-currency financial ledger with real-time balance sheets and profit/loss reports',
      'Automated purchase order workflows with customizable multi-step approval hierarchies',
      'GST-compliant invoicing, tax calculation, and automated ledger synchronization',
      'Role-based staff permissions with detailed activity audit logs for accounting integrity',
      'Bank reconciliation and automated payment receipt generation',
      'REST APIs for seamless integration with external business applications'
    ],
    modules: [
      'Financial Accounting & General Ledger',
      'Purchase Orders & Vendor Management',
      'Sales Orders & Customer Invoicing',
      'Multi-Branch Consolidated Reporting',
      'Staff Access Roles & Permissions',
      'Tax & GST Calculation Engine'
    ],
    techStack: 'React frontend, Node.js (Express) backend, MySQL relational database. Compatible with Linux (Ubuntu/Debian), Docker, AWS, or GCP.',
    pricing: {
      isApproved: true,
      priceDisplay: '₹1,799',
      pricingNote: 'Perpetual single-domain license with dedicated server deployment assistance.'
    },
    pricingTiers: {
      regular: '₹1,799',
      extended: '₹99,999',
      installationService: '₹4,999'
    },
    tags: ['erp', 'financial accounting', 'procurement', 'multi-currency', 'gst invoicing', 'docker', 'self-hosted', 'mysql'],
    customizationAvailable: true,
    status: 'published',
    isFlagship: true,
    isFeatured: true
  },
  {
    id: 'kiaan-pulse-crm',
    slug: 'kiaan-pulse-crm',
    name: 'Kiaan Pulse CRM',
    category: 'Customer Relationship Mgmt',
    categoryId: 'crm',
    shortDesc: 'Sales pipeline, lead management, and automated customer communication software.',
    fullDesc: 'Kiaan Pulse CRM gives your sales and support teams complete visibility into client relationships. Track prospective deals through visual Kanban stages, automate follow-up reminders, synchronize customer communications, and measure sales representative velocity with actionable reporting.',
    whoShouldUse: 'B2B sales teams, agencies, real estate firms, and service consultancies looking to organize client leads and prevent lost sales opportunities.',
    coverImage: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=1000&auto=format&fit=crop&q=80',
    demoUrl: 'https://crm.kiaantechnology.com',
    demoVideoUrl: '',
    docUrl: 'https://docs.kiaantechnology.com/pulse-crm',
    screenshots: [
      { 
        url: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=1000&auto=format&fit=crop&q=80', 
        caption: 'Visual Deal Pipeline Kanban with Probability Weights' 
      },
      { 
        url: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1000&auto=format&fit=crop&q=80', 
        caption: 'Sales Representative Performance & Conversion Velocity' 
      },
      { 
        url: 'https://images.unsplash.com/photo-1551836022-d5d88e9218df?w=1000&auto=format&fit=crop&q=80', 
        caption: 'Omnichannel Contact Activity Timeline' 
      }
    ],
    demoAccounts: [
      { 
        role: 'Sales Director', 
        url: 'https://crm.kiaantechnology.com', 
        email: 'sales.director@demo.com', 
        password: 'password',
        note: 'Oversee full pipeline, assign leads, and inspect conversion reports.'
      },
      { 
        role: 'Account Executive', 
        url: 'https://crm.kiaantechnology.com', 
        email: 'rep@demo.com', 
        password: 'Demo@123',
        note: 'Manage individual lead stages, log call notes, and generate proposals.'
      }
    ],
    techSpecs: {
      framework: 'Node.js & React 19',
      language: 'JavaScript / Node.js 20',
      database: 'MySQL 8.0+ / Redis for WebSockets',
      frontend: 'React 19 SPA, Tailwind/Vanilla CSS, Lucide Icons',
      architecture: 'Event-Driven Real-time WebSocket Architecture',
      filesIncluded: 'Frontend bundle, Node API backend, SQL migrations, Docker Compose, Postman collection',
      softwareVersion: 'v2.1.0',
      firstRelease: 'March 2026',
      lastUpdate: 'September 2026'
    },
    requirements: [
      'Node.js 20 LTS or Docker Engine',
      'MySQL 8.0+ Database Server',
      'Redis 7.0+ for WebSocket state (optional, included in Docker)',
      '1 GB RAM minimum for production container',
      'Linux VPS (Ubuntu 22.04 or 24.04)'
    ],
    installInstructions: [
      'Download package and extract on your server.',
      'Configure database credentials in .env file.',
      'Execute: npm install && npm run build',
      'Run database schema setup: npm run db:migrate',
      'Start application with PM2 or Docker Compose: docker compose up -d'
    ],
    featureGroups: [
      {
        title: 'Lead & Pipeline Management',
        icon: 'Briefcase',
        items: [
          'Visual Drag-and-Drop Deal Stages',
          'Lead Scoring & Stage Probability Weighting',
          'Automated Lead Assignment by Territory'
        ]
      },
      {
        title: 'Omnichannel Communication',
        icon: 'MessageSquare',
        items: [
          'Unified Email & Call Activity Logging',
          'WhatsApp Webhook Notification Bridge',
          'Automated Task Reminders for Follow-ups'
        ]
      }
    ],
    features: [
      'Visual drag-and-drop Kanban pipeline with custom deal stages and probability weights',
      'Omnichannel contact timeline syncing email, phone notes, and WhatsApp messages',
      'Automated task reminders for rep follow-ups, quotes, and contract expirations',
      'Sales performance dashboards tracking revenue targets and conversion rates'
    ],
    modules: [
      'Lead & Contact Management',
      'Visual Deal Pipeline',
      'Communication Timeline',
      'Sales Targets & Activity Tracking',
      'Proposal & Quote Generator'
    ],
    techStack: 'React, Node.js (Express), MySQL database, WebSocket for real-time lead updates.',
    pricing: {
      isApproved: true,
      priceDisplay: '₹1,699',
      pricingNote: 'Perpetual license with full deployment support on your own server.'
    },
    pricingTiers: {
      regular: '₹1,699',
      extended: '₹69,999',
      installationService: '₹2,999'
    },
    tags: ['crm', 'sales pipeline', 'leads', 'kanban', 'self-hosted', 'react', 'mysql'],
    customizationAvailable: true,
    status: 'published',
    isFlagship: false,
    isFeatured: true
  },
  {
    id: 'kiaan-workforce-hrms',
    slug: 'kiaan-workforce-hrms',
    name: 'Kiaan Workforce HRMS',
    category: 'Human Resource Management',
    categoryId: 'hrms',
    shortDesc: 'Employee lifecycle, biometric attendance, leave tracking, and payroll management.',
    fullDesc: 'Kiaan Workforce HRMS handles complete employee operations from recruitment and onboarding to biometric attendance tracking, leave requests, and automated statutory payroll runs with PF, ESI, and tax deductions.',
    whoShouldUse: 'Companies with 20 to 2,000+ employees seeking automated payroll calculation, biometric integration, and an employee self-service portal.',
    coverImage: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=1000&auto=format&fit=crop&q=80',
    demoUrl: 'https://hrms.kiaantechnology.com',
    demoVideoUrl: '',
    docUrl: 'https://docs.kiaantechnology.com/workforce-hrms',
    screenshots: [
      { 
        url: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=1000&auto=format&fit=crop&q=80', 
        caption: 'Employee Attendance & Shift Roster Management' 
      },
      {
        url: 'https://images.unsplash.com/photo-1551836022-d5d88e9218df?w=1000&auto=format&fit=crop&q=80',
        caption: 'Automated Statutory Payroll Calculation & Pay Slip Generator'
      }
    ],
    demoAccounts: [
      { 
        role: 'HR Administrator', 
        url: 'https://hrms.kiaantechnology.com', 
        email: 'hr.admin@demo.com', 
        password: 'password',
        note: 'Manage employees, biometric sync, and execute monthly payroll runs.'
      },
      { 
        role: 'Employee Self-Service', 
        url: 'https://hrms.kiaantechnology.com/portal', 
        email: 'employee@demo.com', 
        password: 'Demo@123',
        note: 'Apply for leave, check shift roster, and download salary slips.'
      }
    ],
    techSpecs: {
      framework: 'Node.js & React 19',
      language: 'JavaScript / Node.js 20',
      database: 'MySQL 8.0+',
      frontend: 'React 19 Responsive Dashboard',
      architecture: 'Modular HR & Payroll Engine',
      filesIncluded: 'Source Code, SQL, Docker, Documentation',
      softwareVersion: 'v2.0.4',
      firstRelease: 'February 2026',
      lastUpdate: 'August 2026'
    },
    requirements: [
      'Node.js 20+ / Docker Engine',
      'MySQL 8.0+ Database Server',
      'Biometric device API endpoint (optional)',
      'Linux VPS Server'
    ],
    installInstructions: [
      'Unpack package onto your Linux server.',
      'Configure database credentials in .env.',
      'Run docker compose up -d or npm start.',
      'Access HR Admin portal and import employee master data.'
    ],
    featureGroups: [
      {
        title: 'Employee Lifecycle & Attendance',
        icon: 'User',
        items: [
          'Biometric Fingerprint & RFID Device API Bridge',
          'Shift Rosters, Overtime & Leave Request Approvals',
          'Digital Document Locker for Employee Records'
        ]
      },
      {
        title: 'Statutory Payroll Engine',
        icon: 'CreditCard',
        items: [
          'One-Click Monthly Payroll Generation',
          'PF, ESI, Professional Tax & TDS Formulas',
          'Automated Bulk Pay Slip PDF Generation'
        ]
      }
    ],
    features: [
      'Automated payroll calculation with customizable rules for PF, ESI, TDS, and allowances',
      'Direct API bridge for standard biometric and RFID attendance hardware',
      'Employee self-service portal for payslip downloads, leave applications, and tax declarations',
      'Organizational charts, employee document storage, and asset allocation tracking'
    ],
    modules: [
      'Employee Directory & Documents',
      'Biometric Attendance Bridge',
      'Leave Management & Holidays',
      'Statutory Payroll & Payslips',
      'Employee Self-Service Portal'
    ],
    techStack: 'React, Node.js, MySQL. Compatible with standard Linux servers and cloud hosts.',
    pricing: {
      isApproved: true,
      priceDisplay: '₹1,999',
      pricingNote: 'Perpetual license. Includes payroll compliance updates.'
    },
    pricingTiers: {
      regular: '₹1,999',
      extended: '₹79,999',
      installationService: '₹3,499'
    },
    tags: ['hrms', 'payroll', 'attendance', 'biometric', 'salary slips', 'self-hosted'],
    customizationAvailable: true,
    status: 'published',
    isFlagship: false,
    isFeatured: true
  },
  {
    id: 'kiaan-flow-inventory',
    slug: 'kiaan-flow-inventory',
    name: 'Kiaan Flow Inventory & WMS',
    category: 'Supply Chain & Inventory',
    categoryId: 'inventory',
    shortDesc: 'Multi-warehouse stock balancing, batch expiry alerts, and barcode dispatch management.',
    fullDesc: 'Kiaan Flow Inventory is a warehouse management system designed to track stock levels accurately across multiple physical depots, manage batch numbers and expiration dates, generate barcodes, and automate purchase reorder warnings.',
    whoShouldUse: 'Distributors, FMCG wholesalers, pharma logistics depots, and multi-location retail chains needing real-time stock control.',
    coverImage: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=1000&auto=format&fit=crop&q=80',
    demoUrl: 'https://wms.kiaantechnology.com',
    demoVideoUrl: '',
    docUrl: 'https://docs.kiaantechnology.com/flow-inventory',
    screenshots: [
      { 
        url: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=1000&auto=format&fit=crop&q=80', 
        caption: 'Warehouse Depot Visual Stock Heatmap & Low Stock Alerts' 
      },
      { 
        url: 'https://images.unsplash.com/photo-1553413077-190dd305871c?w=1000&auto=format&fit=crop&q=80', 
        caption: 'Batch Tracking, Expiry Locks & Barcode Dispatch Station' 
      }
    ],
    demoAccounts: [
      { 
        role: 'Warehouse Operations Manager', 
        url: 'https://wms.kiaantechnology.com', 
        email: 'warehouse.manager@demo.com', 
        password: 'password',
        note: 'Inspect warehouse bin locations, dispatch orders, and generate inventory valuation.'
      }
    ],
    techSpecs: {
      framework: 'Node.js & React 19',
      language: 'JavaScript / Node.js 20',
      database: 'MySQL 8.0+',
      frontend: 'React 19 Barcode-Optimized UI',
      architecture: 'High-Throughput Inventory Service',
      filesIncluded: 'Source Code, SQL, Docker, Barcode Printer Drivers Guide',
      softwareVersion: 'v1.8.0',
      firstRelease: 'March 2026',
      lastUpdate: 'August 2026'
    },
    requirements: [
      'Node.js 20+ or Docker Engine',
      'MySQL 8.0+ Database Server',
      'Barcode / QR Scanner hardware support (USB/HID/Bluetooth)'
    ],
    installInstructions: [
      'Extract code package on server.',
      'Configure database credentials in .env.',
      'Run docker compose up -d.',
      'Access warehouse dashboard and configure warehouse bin locations.'
    ],
    featureGroups: [
      {
        title: 'Depot & Warehouse Management',
        icon: 'Package',
        items: [
          'Multi-Depot Stock Transfers & In-Transit Tracking',
          'Bin Location Architecture (Aisle, Rack, Shelf, Bin)',
          'Automated Low-Stock Reorder Triggers'
        ]
      },
      {
        title: 'Quality & Expiry Compliance',
        icon: 'ShieldCheck',
        items: [
          'Batch & Lot Number Tracking with FIFO/LIFO Dispatch',
          'Automatic Expiration Locking for Regulated Goods',
          'Instant Barcode & Thermal Label Generator'
        ]
      }
    ],
    features: [
      'Multi-warehouse stock tracking with automated inter-depot transfer orders',
      'Batch and lot tracking with strict first-in, first-out (FIFO) and expiry locking',
      'Barcode and QR code generation for thermal label printers',
      'Minimum stock alert rules that trigger automated purchase requisitions'
    ],
    modules: [
      'Multi-Warehouse Inventory Ledger',
      'Batch & Expiry Date Controller',
      'Barcode & Label Printing',
      'Goods Receipt & Dispatch Inspection',
      'Stock Audit & Physical Reconciliation'
    ],
    techStack: 'React, Node.js, MySQL, Redis cache. Compatible with barcode scanners and thermal printers.',
    pricing: {
      isApproved: true,
      priceDisplay: '₹29,999',
      pricingNote: 'Perpetual license with unlimited warehouse locations.'
    },
    pricingTiers: {
      regular: '₹29,999',
      extended: '₹69,999',
      installationService: '₹2,999'
    },
    tags: ['wms', 'warehouse', 'inventory', 'barcode', 'batch tracking', 'fifo', 'self-hosted'],
    customizationAvailable: true,
    status: 'published',
    isFlagship: false,
    isFeatured: true
  },
  {
    id: 'kiaan-swift-pos',
    slug: 'kiaan-swift-pos',
    name: 'Kiaan Swift POS & Billing',
    category: 'Billing & Point of Sale',
    categoryId: 'pos',
    shortDesc: 'Fast counter billing, barcode scanning, offline capability, and thermal receipt printing.',
    fullDesc: 'Kiaan Swift POS is an agile retail checkout software built for high-speed counter billing. Featuring instant barcode scanning, keyboard-only shortcuts, offline transaction queuing, and seamless receipt printer integration.',
    whoShouldUse: 'Supermarkets, apparel stores, hardware shops, and retail chains that demand zero checkout lag and offline billing resilience.',
    coverImage: 'https://images.unsplash.com/photo-1556742049-0a67e5572293?w=1000&auto=format&fit=crop&q=80',
    demoUrl: 'https://pos.kiaantechnology.com',
    demoVideoUrl: '',
    docUrl: 'https://docs.kiaantechnology.com/swift-pos',
    screenshots: [
      { 
        url: 'https://images.unsplash.com/photo-1556742049-0a67e5572293?w=1000&auto=format&fit=crop&q=80', 
        caption: 'High-Speed Counter Billing Interface with Touch & Shortcut Support' 
      },
      { 
        url: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1000&auto=format&fit=crop&q=80', 
        caption: 'Daily Cash Drawer Reconciliation & End of Day Z-Report' 
      }
    ],
    demoAccounts: [
      { 
        role: 'Head Cashier / Store Manager', 
        url: 'https://pos.kiaantechnology.com', 
        email: 'pos.manager@demo.com', 
        password: 'password',
        note: 'Inspect register shifts, cash float, and sales reports.'
      }
    ],
    techSpecs: {
      framework: 'React 19 & Offline IndexedDB Service Worker',
      language: 'JavaScript / Node.js 20',
      database: 'SQLite local offline + MySQL 8.0+ master sync',
      frontend: 'React 19 Touch & Keyboard-First Layout',
      architecture: 'Offline-First Progressive Architecture',
      filesIncluded: 'POS Web App, Sync Server, SQL, ESC/POS Printer Drivers',
      softwareVersion: 'v2.2.0',
      firstRelease: 'February 2026',
      lastUpdate: 'August 2026'
    },
    requirements: [
      'Modern web browser (Chrome, Edge, Firefox) on tablet or PC',
      'Node.js 20 server for centralized data synchronization',
      'Thermal receipt printer (ESC/POS compatible via USB or Network)'
    ],
    installInstructions: [
      'Deploy sync backend using Node.js or Docker.',
      'Configure store tax rates (GST / VAT) and register terminal IDs.',
      'Open POS frontend on counter terminals and pair thermal receipt printer.'
    ],
    featureGroups: [
      {
        title: 'Counter Speed & Hardware',
        icon: 'CreditCard',
        items: [
          'Sub-second item scanning with barcode reader integration',
          'Direct thermal receipt printing (ESC/POS 2-inch and 3-inch)',
          'Cash drawer kick trigger via printer interface'
        ]
      },
      {
        title: 'Offline Resiliency',
        icon: 'ShieldCheck',
        items: [
          'Offline queue storing sales locally during internet outages',
          'Automatic background sync to central server upon reconnect',
          'Daily register open/close cash float tally'
        ]
      }
    ],
    features: [
      'Sub-second item lookup via barcode scanner, touch screen, or keyboard shortcuts',
      'Offline-capable billing with automatic synchronization when internet reconnects',
      'Supports thermal receipt printers (ESC/POS), barcode label printers, and cash drawers',
      'Daily register shift management with cash drawer open/close tally'
    ],
    modules: [
      'Quick Counter Billing',
      'Barcode & Product Catalog',
      'Cash Drawer & Shift Settlement',
      'Thermal Printer Engine',
      'Customer Loyalty Points'
    ],
    techStack: 'React PWA, Node.js sync server, SQLite/MySQL. ESC/POS thermal printer support.',
    pricing: {
      isApproved: true,
      priceDisplay: '₹19,999',
      pricingNote: 'Perpetual license. Unlimited billing counters within single store.'
    },
    pricingTiers: {
      regular: '₹19,999',
      extended: '₹49,999',
      installationService: '₹1,999'
    },
    tags: ['pos', 'billing', 'thermal printing', 'offline pos', 'retail', 'barcode', 'self-hosted'],
    customizationAvailable: true,
    status: 'published',
    isFlagship: false,
    isFeatured: true
  },
  {
    id: 'kiaan-flow-ai',
    slug: 'kiaan-flow-ai',
    name: 'Kiaan Flow AI Engine',
    category: 'AI & Automation',
    categoryId: 'automation',
    shortDesc: 'Automated invoice data extraction, customer intent routing, and webhook workflow engine.',
    fullDesc: 'Kiaan Flow AI Engine automates tedious manual tasks by extracting structured data from vendor invoice PDFs, routing customer inquiries, and orchestrating cross-system business events without requiring expensive third-party SaaS subscriptions.',
    whoShouldUse: 'Businesses processing hundreds of monthly purchase bills, invoices, or customer support queries looking to automate data entry.',
    coverImage: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=1000&auto=format&fit=crop&q=80',
    demoUrl: 'https://ai.kiaantechnology.com',
    demoVideoUrl: '',
    docUrl: 'https://docs.kiaantechnology.com/flow-ai',
    screenshots: [
      { 
        url: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=1000&auto=format&fit=crop&q=80', 
        caption: 'Invoice OCR Parser & Table Extractor' 
      },
      {
        url: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=1000&auto=format&fit=crop&q=80',
        caption: 'Visual Drag-and-Drop Workflow & Webhook Trigger Builder'
      }
    ],
    demoAccounts: [
      { 
        role: 'AI Operations Specialist', 
        url: 'https://ai.kiaantechnology.com', 
        email: 'ai.admin@demo.com', 
        password: 'password',
        note: 'Inspect document OCR pipelines, configure webhook endpoints, and test parsing accuracy.'
      }
    ],
    techSpecs: {
      framework: 'Python FastAPI & Node.js Bridge',
      language: 'Python 3.11+ / Node.js 20',
      database: 'PostgreSQL & pgvector for document embeddings',
      frontend: 'React 19 Visual Pipeline Canvas',
      architecture: 'Microservice Event Pipeline with Celery Task Queue',
      filesIncluded: 'FastAPI Backend, React Web UI, Docker Compose cluster, Postman specs',
      softwareVersion: 'v1.4.0',
      firstRelease: 'April 2026',
      lastUpdate: 'September 2026'
    },
    requirements: [
      'Docker Engine 24+ and Docker Compose',
      'Python 3.11+ / Node.js 20',
      'PostgreSQL 15+ with pgvector support',
      '4 GB RAM minimum for local OCR parser execution',
      'Linux VPS Server (Ubuntu 22.04 / 24.04)'
    ],
    installInstructions: [
      'Clone repository onto Linux host.',
      'Configure environment credentials (.env).',
      'Run: docker compose up -d --build',
      'Access AI Engine canvas at http://localhost:8000'
    ],
    featureGroups: [
      {
        title: 'Document OCR & Parsing',
        icon: 'FileText',
        items: [
          'Automatic PDF Invoice Header & Line Item Extraction',
          'Confidence Scoring & Human-in-the-Loop Review Panel',
          'Export to JSON, CSV, or direct ERP database injection'
        ]
      },
      {
        title: 'Workflow Orchestration',
        icon: 'Sparkles',
        items: [
          'Universal Inbound & Outbound Webhook Dispatcher',
          'Conditional Branching on Business Rules',
          'Self-Hosted Internal Knowledge Base Assistant'
        ]
      }
    ],
    features: [
      'Automated invoice PDF text and table extraction directly into ERP purchase vouchers',
      'Visual drag-and-drop workflow trigger builder for business events',
      'Self-hosted company knowledge assistant for internal employee standard operating procedures',
      'Webhooks listener for connecting external landing pages, payment gateways, and databases'
    ],
    modules: [
      'Document OCR & Extraction',
      'Visual Workflow Builder',
      'Knowledge Base Assistant',
      'Universal Webhook Dispatcher'
    ],
    techStack: 'React, Node.js, Python OCR Service, MySQL.',
    pricing: {
      isApproved: true,
      priceDisplay: '₹39,999',
      pricingNote: 'Dedicated setup assistance and server deployment included.'
    },
    pricingTiers: {
      regular: '₹39,999',
      extended: '₹89,999',
      installationService: '₹3,999'
    },
    tags: ['ai', 'ocr', 'automation', 'webhooks', 'invoice parser', 'fastapi', 'self-hosted'],
    customizationAvailable: true,
    status: 'published',
    isFlagship: false,
    isFeatured: true
  },
  {
    id: 'kiaan-cloth-rental',
    slug: 'kiaan-cloth-rental',
    name: 'Kiaan Cloth Rental & Boutique Suite',
    category: 'Retail & Rental Management',
    categoryId: 'industry',
    shortDesc: 'End-to-end garment rental, boutique inventory, fitting calendar, and security deposit billing platform.',
    fullDesc: 'Kiaan Cloth Rental & Boutique Suite is a complete self-hosted management platform built for ethnic wear studios, bridal boutiques, tuxedo rentals, and costume houses. Track every outfit by SKU, size, and alteration status, prevent double bookings with a visual rental calendar, and automate security deposits, late fees, and laundry turnarounds.',
    whoShouldUse: 'Bridal & ethnic wear rental studios, tuxedo & suit hire shops, fashion boutiques, and costume rental agencies.',
    coverImage: '/posters/cloth-rental.jpg',
    demoUrl: 'https://kiaansoftwaredemo.shop/clothrental',
    demoVideoUrl: '',
    docUrl: 'https://docs.kiaantechnology.com/cloth-rental',
    screenshots: [
      {
        url: '/posters/cloth-rental.jpg',
        caption: 'Boutique Rental Calendar & Garment Availability Matrix'
      }
    ],
    demoAccounts: [
      {
        role: 'Boutique Admin',
        url: 'https://kiaansoftwaredemo.shop/clothrental',
        email: 'admin@demo.com',
        password: 'password',
        note: 'Explore garment catalog, rental bookings, deposit ledger, and alteration schedules.'
      }
    ],
    techSpecs: {
      framework: 'Laravel 11 / React',
      language: 'PHP 8.2+ / JavaScript',
      database: 'MySQL 8.0+',
      frontend: 'Responsive SaaS UI (Tailwind CSS)',
      architecture: 'Modular MVC & REST API',
      filesIncluded: 'Full Source Code, SQL Schema, Setup Guide',
      softwareVersion: 'v2.1.0',
      firstRelease: 'May 2026',
      lastUpdate: 'October 2026'
    },
    requirements: [
      'PHP 8.2+ & Composer',
      'MySQL 8.0+ / MariaDB',
      'Nginx or Apache Web Server with SSL'
    ],
    installInstructions: [
      'Upload source code to your web server and configure .env.',
      'Run database migrations and seed demo boutique catalog.',
      'Point web root to /public and launch the portal.'
    ],
    featureGroups: [
      {
        title: 'Rental & Inventory Control',
        icon: 'Package',
        items: [
          'Garment Inventory & Size Matrix',
          'Rental Booking & Return Calendar',
          'Laundry & Dry-Clean Turnaround Tracking'
        ]
      },
      {
        title: 'Billing & Customer Care',
        icon: 'CreditCard',
        items: [
          'Deposit, Alteration & Damage Billing',
          'Customer Measurement Profiles',
          'WhatsApp & SMS Return Reminders'
        ]
      }
    ],
    features: [
      'Conflict-free rental booking calendar with buffer days for dry-cleaning',
      'Refundable security deposit tracking and automated damage/late-fee calculation',
      'Customer fitting measurements, alteration notes, and pickup/return receipts',
      'Barcode/QR garment tagging for fast counter check-in and check-out'
    ],
    modules: [
      'Garment Inventory & Size Matrix',
      'Rental Booking & Return Calendar',
      'Deposit, Alteration & Damage Billing',
      'Customer Measurement Profiles',
      'Laundry & Dry-Clean Tracking'
    ],
    techStack: 'Laravel, React, MySQL, Tailwind CSS.',
    pricing: {
      isApproved: true,
      priceDisplay: '₹1,599',
      pricingNote: 'One-time commercial license with full source code.'
    },
    pricingTiers: {
      regular: '₹1,599',
      extended: '₹4,999',
      installationService: '₹1,499'
    },
    tags: ['cloth rental', 'boutique', 'garment', 'booking', 'pos', 'inventory'],
    customizationAvailable: true,
    status: 'published',
    isFlagship: false,
    isFeatured: true
  },
  {
    id: 'kiaan-umrah-travel',
    slug: 'kiaan-umrah-travel',
    name: 'Kiaan Umrah & Travel Agency CRM',
    category: 'Travel & Pilgrimage Booking',
    categoryId: 'industry',
    shortDesc: 'Complete Umrah, Hajj, and tour operator platform for package builders, visa tracking, and pilgrim rooming.',
    fullDesc: 'Kiaan Umrah & Travel Agency CRM streamlines operations for Umrah/Hajj operators and travel agencies. Build tiered Makkah & Madinah packages, track visa processing and flight PNRs, manage group rooming lists, and collect installment payments with automated receipts.',
    whoShouldUse: 'Umrah & Hajj tour operators, religious travel agencies, B2B travel consolidators, and group tour planners.',
    coverImage: '/posters/umrah-travel.jpg',
    demoUrl: 'https://kiaansoftwaredemo.shop/umrahtravel',
    demoVideoUrl: '',
    docUrl: 'https://docs.kiaantechnology.com/umrah-travel',
    screenshots: [
      {
        url: '/posters/umrah-travel.jpg',
        caption: 'Umrah Package Builder & Pilgrim Booking Console'
      }
    ],
    demoAccounts: [
      {
        role: 'Agency Admin',
        url: 'https://kiaansoftwaredemo.shop/umrahtravel',
        email: 'admin@demo.com',
        password: 'password',
        note: 'Manage Umrah packages, pilgrim visas, hotel allotments, and installment ledgers.'
      }
    ],
    techSpecs: {
      framework: 'Laravel / React',
      language: 'PHP 8.2+ / JavaScript',
      database: 'MySQL 8.0+',
      frontend: 'Modern Responsive Travel Portal',
      architecture: 'MVC + Multi-Agent Role Architecture',
      filesIncluded: 'Full Source Code, SQL Dump, Deployment Docs',
      softwareVersion: 'v2.0.0',
      firstRelease: 'June 2026',
      lastUpdate: 'October 2026'
    },
    requirements: [
      'PHP 8.2+ / Node.js',
      'MySQL 8.0+ / MariaDB',
      'Apache or Nginx with HTTPS'
    ],
    installInstructions: [
      'Deploy application files and configure database credentials in .env.',
      'Import SQL schema and configure agency branding.',
      'Access admin dashboard to publish Umrah & tour packages.'
    ],
    featureGroups: [
      {
        title: 'Packages & Pilgrim Logistics',
        icon: 'Layers',
        items: [
          'Umrah & Hajj Package Builder',
          'Visa, Flight & Hotel Allocation',
          'Pilgrim Group & Rooming Lists'
        ]
      },
      {
        title: 'Finance & Sub-Agents',
        icon: 'CreditCard',
        items: [
          'Installment & Multi-Currency Billing',
          'Agent Commission & Inquiry Portal',
          'Passport & Document Vault'
        ]
      }
    ],
    features: [
      'Dynamic Umrah & Hajj package builder with hotel star ratings and Makkah/Madinah distance',
      'End-to-end pilgrim visa status tracking, passport vault, and flight PNR management',
      'Automated hotel rooming lists and group bus manifest generation',
      'Installment payment schedules, multi-currency invoicing, and B2B sub-agent commissions'
    ],
    modules: [
      'Umrah & Hajj Package Builder',
      'Visa, Flight & Hotel Allocation',
      'Pilgrim Group & Rooming Lists',
      'Installment & Multi-Currency Billing',
      'Agent Commission & Inquiry Portal'
    ],
    techStack: 'React, Laravel, MySQL, Tailwind CSS.',
    pricing: {
      isApproved: true,
      priceDisplay: '₹1,899',
      pricingNote: 'One-time commercial license with full source code.'
    },
    pricingTiers: {
      regular: '₹1,899',
      extended: '₹5,499',
      installationService: '₹1,499'
    },
    tags: ['umrah', 'hajj', 'travel', 'booking', 'visa', 'crm', 'pilgrimage'],
    customizationAvailable: true,
    status: 'published',
    isFlagship: false,
    isFeatured: true
  },
  {
    id: 'kiaan-truck-logistics',
    slug: 'kiaan-truck-logistics',
    name: 'Kiaan Fleet & Trucking Portal',
    category: 'Logistics & Fleet Transport',
    categoryId: 'industry',
    shortDesc: 'Modern trucking company website, freight quote calculator, load booking, and fleet dispatch portal.',
    fullDesc: 'Kiaan Fleet & Trucking Portal combines a conversion-focused logistics website with a practical fleet & load management backend. Shippers can request instant freight quotes, book trucks online, and track consignments, while dispatchers manage drivers, vehicles, and compliance documents.',
    whoShouldUse: 'Trucking companies, freight brokers, goods transport agencies, and commercial fleet operators.',
    coverImage: '/posters/truck-website.jpg',
    demoUrl: 'https://kiaansoftwaredemo.shop/truckwebsite',
    demoVideoUrl: '',
    docUrl: 'https://docs.kiaantechnology.com/truck-logistics',
    screenshots: [
      {
        url: '/posters/truck-website.jpg',
        caption: 'Freight Quote Portal & Fleet Dispatch Dashboard'
      }
    ],
    demoAccounts: [
      {
        role: 'Fleet Dispatcher',
        url: 'https://kiaansoftwaredemo.shop/truckwebsite',
        email: 'admin@demo.com',
        password: 'password',
        note: 'View load inquiries, assign trucks & drivers, and manage freight quotes.'
      }
    ],
    techSpecs: {
      framework: 'React + Node.js / Laravel',
      language: 'JavaScript / PHP',
      database: 'MySQL 8.0+',
      frontend: 'Responsive Logistics Web App',
      architecture: 'REST API + Admin Console',
      filesIncluded: 'Source Code, Database Schema, Documentation',
      softwareVersion: 'v1.8.0',
      firstRelease: 'July 2026',
      lastUpdate: 'October 2026'
    },
    requirements: [
      'Node.js 18+ or PHP 8.2+',
      'MySQL 8.0+',
      'Linux VPS or Cloud Hosting'
    ],
    installInstructions: [
      'Upload project files and configure .env settings.',
      'Import database schema and run initial seed.',
      'Customize company fleet details and start accepting load quotes.'
    ],
    featureGroups: [
      {
        title: 'Freight & Dispatch',
        icon: 'Package',
        items: [
          'Fleet Showcase & Load Quote Engine',
          'Shipment Booking & Dispatch Board',
          'Freight Rate & Route Calculator'
        ]
      },
      {
        title: 'Fleet & Tracking',
        icon: 'Layers',
        items: [
          'Driver & Vehicle Compliance Logs',
          'Client Consignment Tracking Portal',
          'Service & Maintenance Reminders'
        ]
      }
    ],
    features: [
      'Interactive freight quote calculator by weight, distance, and truck type',
      'Online load booking portal with instant dispatcher notifications',
      'Truck & driver registry with license, insurance, and permit expiry alerts',
      'Live consignment status portal for B2B shipping clients'
    ],
    modules: [
      'Fleet Showcase & Load Quote Engine',
      'Shipment Booking & Dispatch Board',
      'Driver & Vehicle Compliance Logs',
      'Freight Rate & Route Calculator',
      'Client Consignment Tracking Portal'
    ],
    techStack: 'React, Node.js, MySQL, Tailwind CSS.',
    pricing: {
      isApproved: true,
      priceDisplay: '₹1,499',
      pricingNote: 'One-time commercial license with full source code.'
    },
    pricingTiers: {
      regular: '₹1,499',
      extended: '₹4,499',
      installationService: '₹1,499'
    },
    tags: ['trucking', 'logistics', 'fleet', 'freight', 'transport', 'dispatch'],
    customizationAvailable: true,
    status: 'published',
    isFlagship: false,
    isFeatured: true
  },
  {
    id: 'kiaan-gym-fitness',
    slug: 'kiaan-gym-fitness',
    name: 'Kiaan Gym & Fitness Studio Pro',
    category: 'Fitness & Membership SaaS',
    categoryId: 'industry',
    shortDesc: 'All-in-one gym management software for member check-ins, memberships, trainer schedules, and POS billing.',
    fullDesc: 'Kiaan Gym & Fitness Studio Pro automates daily operations for gyms, CrossFit boxes, yoga studios, and fitness chains. Manage member subscriptions, renewal reminders, trainer class schedules, personalized workout/diet plans, and supplement POS billing from one clean dashboard.',
    whoShouldUse: 'Gyms, fitness clubs, personal training studios, yoga & pilates centers, and multi-branch wellness franchises.',
    coverImage: '/posters/gym-fitness.jpg',
    demoUrl: 'https://kiaansoftwaredemo.shop/gym',
    demoVideoUrl: '',
    docUrl: 'https://docs.kiaantechnology.com/gym-pro',
    screenshots: [
      {
        url: '/posters/gym-fitness.jpg',
        caption: 'Gym Membership & Attendance Analytics Dashboard'
      }
    ],
    demoAccounts: [
      {
        role: 'Gym Manager',
        url: 'https://kiaansoftwaredemo.shop/gym',
        email: 'admin@demo.com',
        password: 'password',
        note: 'Explore member check-ins, membership renewals, trainer slots, and billing.'
      }
    ],
    techSpecs: {
      framework: 'Laravel / React',
      language: 'PHP 8.2+ / JavaScript',
      database: 'MySQL 8.0+',
      frontend: 'Responsive SaaS Dashboard',
      architecture: 'Multi-Branch MVC Architecture',
      filesIncluded: 'Full Source Code, SQL Schema, Setup Docs',
      softwareVersion: 'v2.3.0',
      firstRelease: 'May 2026',
      lastUpdate: 'October 2026'
    },
    requirements: [
      'PHP 8.2+ & MySQL 8.0+',
      'Apache or Nginx Web Server',
      'Optional QR/Biometric scanner for front-desk check-in'
    ],
    installInstructions: [
      'Upload application package and configure .env database settings.',
      'Run migrations and seed default membership plans.',
      'Log in as Admin to onboard members and trainers.'
    ],
    featureGroups: [
      {
        title: 'Memberships & Access',
        icon: 'Users',
        items: [
          'Member Check-in & Biometric Sync',
          'Subscription Plans & Auto-Renewals',
          'Trainer Scheduling & Workout Plans'
        ]
      },
      {
        title: 'Wellness & POS',
        icon: 'CreditCard',
        items: [
          'Diet Chart & Body Metrics Tracker',
          'POS Supplements & Locker Billing',
          'Automated Expiry & Fee Alerts'
        ]
      }
    ],
    features: [
      'QR & biometric member check-in with instant active/expired membership alerts',
      'Flexible monthly, quarterly, and personal training subscription plans',
      'Trainer booking calendar, workout templates, and body progress tracking',
      'Integrated POS for gym merchandise, protein supplements, and locker rentals'
    ],
    modules: [
      'Member Check-in & Biometric Sync',
      'Subscription Plans & Auto-Renewals',
      'Trainer Scheduling & Workout Plans',
      'Diet Chart & Body Metrics Tracker',
      'POS Supplements & Locker Billing'
    ],
    techStack: 'React, Laravel, MySQL, Tailwind CSS.',
    pricing: {
      isApproved: true,
      priceDisplay: '₹1,399',
      pricingNote: 'One-time commercial license with full source code.'
    },
    pricingTiers: {
      regular: '₹1,399',
      extended: '₹3,999',
      installationService: '₹1,499'
    },
    tags: ['gym', 'fitness', 'membership', 'trainer', 'workout', 'pos'],
    customizationAvailable: true,
    status: 'published',
    isFlagship: false,
    isFeatured: true
  },
  {
    id: 'kiaan-primeroute-dispatch',
    slug: 'kiaan-primeroute-dispatch',
    name: 'PrimeRoute Delivery & Route Optimizer',
    category: 'Supply Chain & Dispatch',
    categoryId: 'inventory',
    shortDesc: 'Smart last-mile delivery dispatch, multi-stop route optimization, live GPS tracking, and proof-of-delivery.',
    fullDesc: 'PrimeRoute Delivery & Route Optimizer empowers courier networks, e-commerce fleets, and distribution teams to plan optimal multi-stop routes, monitor drivers in real time, capture digital Proof of Delivery (POD), and send automated customer ETA updates.',
    whoShouldUse: 'Last-mile delivery fleets, courier & parcel companies, distribution warehouses, and field service teams.',
    coverImage: '/posters/prime-route.jpg',
    demoUrl: 'https://kiaansoftwaredemo.shop/primeroute',
    demoVideoUrl: '',
    docUrl: 'https://docs.kiaantechnology.com/primeroute',
    screenshots: [
      {
        url: '/posters/prime-route.jpg',
        caption: 'Live Route Optimization & Driver Dispatch Map'
      }
    ],
    demoAccounts: [
      {
        role: 'Dispatch Controller',
        url: 'https://kiaansoftwaredemo.shop/primeroute',
        email: 'admin@demo.com',
        password: 'password',
        note: 'Test route optimization, driver assignment, and live delivery status tracking.'
      }
    ],
    techSpecs: {
      framework: 'React + Node.js',
      language: 'TypeScript / JavaScript',
      database: 'MySQL 8.0+ / Redis',
      frontend: 'React Dispatch Console',
      architecture: 'Event-Driven Dispatch & Tracking API',
      filesIncluded: 'Web Console, API Server, SQL Schema, Docs',
      softwareVersion: 'v2.2.0',
      firstRelease: 'June 2026',
      lastUpdate: 'October 2026'
    },
    requirements: [
      'Node.js 20+ & MySQL 8.0+',
      'Linux VPS with SSL',
      'Optional Google Maps / Mapbox API Key'
    ],
    installInstructions: [
      'Clone package, configure .env and map provider keys.',
      'Run database migrations and start backend API.',
      'Launch dispatcher console to create manifests and routes.'
    ],
    featureGroups: [
      {
        title: 'Routing & Tracking',
        icon: 'Layers',
        items: [
          'Live Route Optimization & GPS Tracking',
          'Multi-Stop Manifest & Driver App',
          'Automated Customer ETA Alerts'
        ]
      },
      {
        title: 'Delivery & Accounting',
        icon: 'CheckCircle2',
        items: [
          'Proof of Delivery (POD) & e-Sign',
          'Fuel, Toll & Trip Expense Ledger',
          'COD Collection Reconciliation'
        ]
      }
    ],
    features: [
      'Automated multi-stop route sequencing to cut fuel costs and delivery time',
      'Real-time driver GPS tracking with live shareable customer ETA links',
      'Digital Proof of Delivery (e-signature, photo capture, and timestamp)',
      'Trip expense ledger, COD reconciliation, and driver performance analytics'
    ],
    modules: [
      'Live Route Optimization & GPS Tracking',
      'Proof of Delivery (POD) & e-Sign',
      'Multi-Stop Manifest & Driver App',
      'Fuel, Toll & Trip Expense Ledger',
      'Automated Customer ETA Alerts'
    ],
    techStack: 'React, Node.js, MySQL, Maps API.',
    pricing: {
      isApproved: true,
      priceDisplay: '₹1,799',
      pricingNote: 'One-time commercial license with full source code.'
    },
    pricingTiers: {
      regular: '₹1,799',
      extended: '₹5,499',
      installationService: '₹1,499'
    },
    tags: ['route optimization', 'delivery', 'dispatch', 'gps', 'logistics', 'pod'],
    customizationAvailable: true,
    status: 'published',
    isFlagship: true,
    isFeatured: true
  },
  {
    id: 'kiaan-emp-monitoring',
    slug: 'kiaan-emp-monitoring',
    name: 'Kiaan Employee Monitoring & TimeTrack',
    category: 'Workforce Productivity & HRMS',
    categoryId: 'hrms',
    shortDesc: 'Remote & hybrid workforce monitoring with automated timesheets, app/URL analytics, and activity tracking.',
    fullDesc: 'Kiaan Employee Monitoring & TimeTrack gives operations and HR leaders transparent visibility into remote and hybrid teams. Track active work hours, idle time, app and website usage, optional periodic screenshots, and project-wise timesheets in one privacy-aware dashboard.',
    whoShouldUse: 'Remote software agencies, BPOs, IT teams, operations managers, and distributed enterprises.',
    coverImage: '/posters/emp-monitoring.jpg',
    demoUrl: 'https://kiaansoftwaredemo.shop/empmonitoring',
    demoVideoUrl: '',
    docUrl: 'https://docs.kiaantechnology.com/emp-monitoring',
    screenshots: [
      {
        url: '/posters/emp-monitoring.jpg',
        caption: 'Team Productivity Timeline & App Usage Analytics'
      }
    ],
    demoAccounts: [
      {
        role: 'Operations Admin',
        url: 'https://kiaansoftwaredemo.shop/empmonitoring',
        email: 'admin@demo.com',
        password: 'password',
        note: 'Inspect employee timelines, app/URL reports, and automated timesheets.'
      }
    ],
    techSpecs: {
      framework: 'React + Node.js / Laravel',
      language: 'JavaScript / PHP 8.2+',
      database: 'MySQL 8.0+',
      frontend: 'Real-Time Workforce Dashboard',
      architecture: 'REST API + Lightweight Agent Sync',
      filesIncluded: 'Admin Web App, API Backend, SQL Schema, Docs',
      softwareVersion: 'v2.0.1',
      firstRelease: 'July 2026',
      lastUpdate: 'October 2026'
    },
    requirements: [
      'Node.js 20+ or PHP 8.2+',
      'MySQL 8.0+ / MariaDB',
      'SSL-enabled Linux VPS'
    ],
    installInstructions: [
      'Deploy backend and web dashboard onto your server.',
      'Configure .env and run database migrations.',
      'Create team departments and invite employees to start tracking.'
    ],
    featureGroups: [
      {
        title: 'Activity & Productivity',
        icon: 'BarChart3',
        items: [
          'Live Activity & Screenshot Capture',
          'App, URL & Idle Time Analytics',
          'Project Task & Productivity Scoring'
        ]
      },
      {
        title: 'Attendance & Timesheets',
        icon: 'Users',
        items: [
          'Automated Timesheets & Shift Logs',
          'Remote Team Attendance Dashboard',
          'Exportable Payroll-Ready Hours'
        ]
      }
    ],
    features: [
      'Real-time employee online/idle status with configurable screenshot intervals',
      'Detailed application and website categorization (productive vs. unproductive)',
      'Automated daily & weekly timesheets linked to client projects and tasks',
      'Shift attendance compliance and downloadable productivity reports'
    ],
    modules: [
      'Live Activity & Screenshot Capture',
      'App, URL & Idle Time Analytics',
      'Automated Timesheets & Shift Logs',
      'Project Task & Productivity Scoring',
      'Remote Team Attendance Dashboard'
    ],
    techStack: 'React, Node.js, MySQL, Tailwind CSS.',
    pricing: {
      isApproved: true,
      priceDisplay: '₹1,699',
      pricingNote: 'One-time commercial license with full source code.'
    },
    pricingTiers: {
      regular: '₹1,699',
      extended: '₹4,999',
      installationService: '₹1,499'
    },
    tags: ['employee monitoring', 'time tracking', 'productivity', 'remote team', 'hrms'],
    customizationAvailable: true,
    status: 'published',
    isFlagship: false,
    isFeatured: true
  },
  {
    id: 'kiaan-ai-media-studio',
    slug: 'kiaan-ai-media-studio',
    name: 'Kiaan AI Image & Video Generator',
    category: 'AI & Creative Automation',
    categoryId: 'automation',
    shortDesc: 'Self-hosted SaaS platform for AI text-to-image generation, AI video synthesis, credit wallets, and subscriptions.',
    fullDesc: 'Kiaan AI Image & Video Generator is a turnkey generative AI SaaS platform. Launch your own branded creative studio where users generate high-resolution images and short AI videos from text prompts, purchase credit packs or monthly plans, and manage their asset library.',
    whoShouldUse: 'AI SaaS founders, marketing agencies, content studios, and entrepreneurs launching generative media platforms.',
    coverImage: '/posters/ai-media-studio.jpg',
    demoUrl: 'https://kiaansoftwaredemo.shop/imagevideogenerator',
    demoVideoUrl: '',
    docUrl: 'https://docs.kiaantechnology.com/ai-media-studio',
    screenshots: [
      {
        url: '/posters/ai-media-studio.jpg',
        caption: 'AI Prompt Studio & Generated Media Gallery'
      }
    ],
    demoAccounts: [
      {
        role: 'Studio Creator / Admin',
        url: 'https://kiaansoftwaredemo.shop/imagevideogenerator',
        email: 'admin@demo.com',
        password: 'password',
        note: 'Test prompt-to-image/video workflows, style presets, and credit wallet.'
      }
    ],
    techSpecs: {
      framework: 'React + Node.js / Python Bridge',
      language: 'TypeScript / Python',
      database: 'MySQL / PostgreSQL',
      frontend: 'Dark-Mode AI Studio UI',
      architecture: 'Async Job Queue + Model API Gateway',
      filesIncluded: 'Frontend Studio, Backend API, SQL Schema, Docs',
      softwareVersion: 'v1.5.0',
      firstRelease: 'August 2026',
      lastUpdate: 'October 2026'
    },
    requirements: [
      'Node.js 20+ & MySQL/PostgreSQL',
      'API keys for preferred image/video inference provider',
      'S3-compatible object storage for generated media'
    ],
    installInstructions: [
      'Configure .env with database, storage, and AI model API keys.',
      'Run schema migrations and seed credit packages.',
      'Launch studio and start generating AI images and videos.'
    ],
    featureGroups: [
      {
        title: 'Generative AI Studio',
        icon: 'Sparkles',
        items: [
          'Text-to-Image & Style Transfer Engine',
          'AI Video Synthesis & Motion Studio',
          'Prompt Library & Asset Gallery'
        ]
      },
      {
        title: 'SaaS Monetization',
        icon: 'CreditCard',
        items: [
          'Credit Wallet & SaaS Subscription Plans',
          'API Keys & Webhook Export Pipeline',
          'Usage Analytics & Admin Controls'
        ]
      }
    ],
    features: [
      'Prompt-based AI image and video generation with aspect ratio and style presets',
      'Built-in SaaS credit wallet, tiered subscriptions, and payment gateway hooks',
      'Personal asset gallery with one-click HD download and prompt history',
      'Developer API keys and webhook notifications for automated media pipelines'
    ],
    modules: [
      'Text-to-Image & Style Transfer Engine',
      'AI Video Synthesis & Motion Studio',
      'Credit Wallet & SaaS Subscription Plans',
      'Prompt Library & Asset Gallery',
      'API Keys & Webhook Export Pipeline'
    ],
    techStack: 'React, Node.js, AI Inference APIs, MySQL.',
    pricing: {
      isApproved: true,
      priceDisplay: '₹1,999',
      pricingNote: 'One-time commercial license with full source code.'
    },
    pricingTiers: {
      regular: '₹1,999',
      extended: '₹5,999',
      installationService: '₹1,999'
    },
    tags: ['ai', 'image generator', 'video generator', 'saas', 'generative ai', 'automation'],
    customizationAvailable: true,
    status: 'published',
    isFlagship: false,
    isFeatured: true
  },
  {
    id: 'kiaan-whatsapp-lead-crm',
    slug: 'kiaan-whatsapp-lead-crm',
    name: 'Kiaan WhatsApp Lead CRM',
    category: 'WhatsApp & Sales CRM',
    categoryId: 'crm',
    shortDesc: 'Omnichannel WhatsApp lead capture, automated drip follow-ups, shared team inbox, and deal pipeline.',
    fullDesc: 'Kiaan WhatsApp Lead CRM turns WhatsApp inquiries into closed deals. Capture leads from click-to-WhatsApp ads, assign chats to sales reps automatically, run broadcast campaigns, and track every conversation through a visual Kanban pipeline.',
    whoShouldUse: 'Sales teams, marketing agencies, real estate brokers, and D2C brands closing deals over WhatsApp.',
    coverImage: '/posters/whatsapp-lead-crm.svg',
    demoUrl: 'https://kiaansoftwaredemo.shop/whatsappleadcrm',
    demoVideoUrl: '',
    docUrl: 'https://docs.kiaantechnology.com/whatsapp-lead-crm',
    screenshots: [{ url: '/posters/whatsapp-lead-crm.svg', caption: 'WhatsApp Shared Inbox & Lead Pipeline' }],
    demoAccounts: [{ role: 'Sales Admin', url: 'https://kiaansoftwaredemo.shop/whatsappleadcrm', email: 'admin@demo.com', password: 'password', note: 'Test WhatsApp lead routing, broadcast templates, and deal stages.' }],
    techSpecs: { framework: 'React + Node.js', language: 'JavaScript / Node.js 20', database: 'MySQL 8.0+', frontend: 'Responsive CRM Inbox UI', architecture: 'Webhook + REST API', filesIncluded: 'Full Source Code, SQL Schema, Docs', softwareVersion: 'v2.1.0', firstRelease: 'June 2026', lastUpdate: 'October 2026' },
    requirements: ['Node.js 20+', 'MySQL 8.0+', 'WhatsApp Cloud API / Gateway'],
    installInstructions: ['Configure .env and WhatsApp webhook token.', 'Run database migrations and start server.', 'Connect sales agents to the shared inbox.'],
    featureGroups: [
      { title: 'WhatsApp Lead Capture', icon: 'Users', items: ['WhatsApp Lead Inbox & Auto-Routing', 'Drip Campaigns & Broadcast Templates', 'Deal Pipeline & Follow-Up Reminders'] }
    ],
    features: ['Shared multi-agent WhatsApp inbox with instant lead assignment', 'Automated drip follow-ups and template broadcasts', 'Visual sales pipeline with conversion analytics'],
    modules: ['WhatsApp Lead Inbox & Auto-Routing', 'Drip Campaigns & Broadcast Templates', 'Deal Pipeline & Follow-Up Reminders', 'Agent Performance & SLA Tracking'],
    techStack: 'React, Node.js, MySQL, WhatsApp API.',
    pricing: { isApproved: true, priceDisplay: '₹1,699', pricingNote: 'One-time commercial license with full source code.' },
    pricingTiers: { regular: '₹1,699', extended: '₹4,999', installationService: '₹1,499' },
    tags: ['whatsapp', 'crm', 'leads', 'sales', 'automation'],
    customizationAvailable: true,
    status: 'published',
    isFlagship: false,
    isFeatured: true
  },
  {
    id: 'kiaan-laundry-hub',
    slug: 'kiaan-laundry-hub',
    name: 'LaundryHub Dry-Clean & Wash POS',
    category: 'Laundry & Dry-Clean SaaS',
    categoryId: 'pos',
    shortDesc: 'Complete laundry & dry-cleaning POS with garment tagging, pickup/delivery scheduling, and SMS alerts.',
    fullDesc: 'LaundryHub Dry-Clean & Wash POS streamlines store and pickup-delivery operations for laundromats and dry-cleaning chains. Print garment tags, track wash/press/ready stages, manage route pickups, and notify customers automatically when orders are ready.',
    whoShouldUse: 'Laundromats, dry-cleaning franchises, steam-press outlets, and on-demand laundry startups.',
    coverImage: '/posters/laundry-hub.svg',
    demoUrl: 'https://kiaansoftwaredemo.shop/laundryhub',
    demoVideoUrl: '',
    docUrl: 'https://docs.kiaantechnology.com/laundryhub',
    screenshots: [{ url: '/posters/laundry-hub.svg', caption: 'Laundry POS Counter & Order Stage Tracker' }],
    demoAccounts: [{ role: 'Store Manager', url: 'https://kiaansoftwaredemo.shop/laundryhub', email: 'admin@demo.com', password: 'password', note: 'Create laundry orders, print tags, and manage pickup/delivery slots.' }],
    techSpecs: { framework: 'Laravel / React', language: 'PHP 8.2+ / JavaScript', database: 'MySQL 8.0+', frontend: 'Touch-Friendly POS UI', architecture: 'MVC + REST API', filesIncluded: 'Full Source Code, SQL Schema, Docs', softwareVersion: 'v2.0.0', firstRelease: 'May 2026', lastUpdate: 'October 2026' },
    requirements: ['PHP 8.2+', 'MySQL 8.0+', 'Thermal Receipt Printer (optional)'],
    installInstructions: ['Upload files and configure .env.', 'Import SQL schema and set store pricing.', 'Start billing and tagging garments.'],
    featureGroups: [
      { title: 'Order & Garment Workflow', icon: 'Package', items: ['Garment Tagging & Wash Stage Tracking', 'Pickup & Delivery Slot Scheduler', 'Thermal POS Billing & Ready Alerts'] }
    ],
    features: ['Per-piece and per-kg pricing with stain/fabric notes', 'Barcode garment tags and wash-press-ready status board', 'Doorstep pickup & delivery driver assignment'],
    modules: ['Garment Tagging & Wash Stage Tracking', 'Pickup & Delivery Slot Scheduler', 'Thermal POS Billing & Ready Alerts', 'Customer Wallet & Prepaid Packages'],
    techStack: 'React, Laravel, MySQL, Tailwind CSS.',
    pricing: { isApproved: true, priceDisplay: '₹1,499', pricingNote: 'One-time commercial license with full source code.' },
    pricingTiers: { regular: '₹1,499', extended: '₹4,499', installationService: '₹1,499' },
    tags: ['laundry', 'dry clean', 'pos', 'billing', 'pickup'],
    customizationAvailable: true,
    status: 'published',
    isFlagship: false,
    isFeatured: true
  },
  {
    id: 'kiaan-construction-build',
    slug: 'kiaan-construction-build',
    name: 'ConstructionBuild Project & Site ERP',
    category: 'Construction & Contracting ERP',
    categoryId: 'erp',
    shortDesc: 'Site progress tracking, BOQ & material procurement, contractor billing, and labor attendance ERP.',
    fullDesc: 'ConstructionBuild Project & Site ERP gives builders, civil contractors, and real estate developers real-time control over every construction site. Manage BOQs, material indents, subcontractor RA bills, daily site logs, and project budgets in one platform.',
    whoShouldUse: 'Civil contractors, real estate builders, infrastructure firms, and project management consultancies.',
    coverImage: '/posters/construction-build.jpg',
    demoUrl: 'https://kiaansoftwaredemo.shop/constructionbuild',
    demoVideoUrl: '',
    docUrl: 'https://docs.kiaantechnology.com/constructionbuild',
    screenshots: [{ url: '/posters/construction-build.jpg', caption: 'Site Costing, BOQ & Material Indent Console' }],
    demoAccounts: [{ role: 'Project Director', url: 'https://kiaansoftwaredemo.shop/constructionbuild', email: 'admin@demo.com', password: 'password', note: 'Inspect site budgets, BOQ progress, and contractor bills.' }],
    techSpecs: { framework: 'Laravel / React', language: 'PHP 8.2+ / JavaScript', database: 'MySQL 8.0+', frontend: 'Enterprise Construction ERP UI', architecture: 'Multi-Site Modular ERP', filesIncluded: 'Full Source Code, SQL Schema, Docs', softwareVersion: 'v2.4.0', firstRelease: 'April 2026', lastUpdate: 'October 2026' },
    requirements: ['PHP 8.2+', 'MySQL 8.0+', 'Nginx / Apache with SSL'],
    installInstructions: ['Deploy source bundle and configure .env.', 'Run migrations and seed sample BOQ templates.', 'Create sites and assign site engineers.'],
    featureGroups: [
      { title: 'Site & BOQ Control', icon: 'Layers', items: ['BOQ & Site Material Indents', 'Subcontractor RA Billing & Ledger', 'Daily Site Progress & Labor Logs'] }
    ],
    features: ['Bill of Quantities (BOQ) vs. actual material consumption tracking', 'Subcontractor work orders, RA bills, and retention money ledger', 'Daily site progress photos, labor muster roll, and equipment logs'],
    modules: ['BOQ & Site Material Indents', 'Subcontractor RA Billing & Ledger', 'Daily Site Progress & Labor Logs', 'Vendor PO & Site Stock Transfers'],
    techStack: 'React, Laravel, MySQL, Tailwind CSS.',
    pricing: { isApproved: true, priceDisplay: '₹1,899', pricingNote: 'One-time commercial license with full source code.' },
    pricingTiers: { regular: '₹1,899', extended: '₹5,999', installationService: '₹1,999' },
    tags: ['construction', 'erp', 'boq', 'contractor', 'real estate'],
    customizationAvailable: true,
    status: 'published',
    isFlagship: true,
    isFeatured: true
  },
  {
    id: 'kiaan-b2b-portal',
    slug: 'kiaan-b2b-portal',
    name: 'Kiaan B2B Wholesale & Trade Portal',
    category: 'B2B Commerce & Wholesale',
    categoryId: 'industry',
    shortDesc: 'Multi-tier B2B wholesale ordering portal with dealer pricing, MOQ rules, RFQ quotes, and credit limits.',
    fullDesc: 'Kiaan B2B Wholesale & Trade Portal empowers manufacturers, distributors, and wholesalers to accept bulk orders online. Set customer-specific price tiers, minimum order quantities, credit limits, and RFQ negotiations with GST-compliant invoicing.',
    whoShouldUse: 'Wholesalers, distributors, manufacturers, and B2B trading companies.',
    coverImage: '/posters/b2b-portal.jpg',
    demoUrl: 'https://kiaansoftwaredemo.shop/businesstobusiness',
    demoVideoUrl: '',
    docUrl: 'https://docs.kiaantechnology.com/b2b-portal',
    screenshots: [{ url: '/posters/b2b-portal.jpg', caption: 'B2B Dealer Catalog & Bulk Order Matrix' }],
    demoAccounts: [{ role: 'Wholesale Admin', url: 'https://kiaansoftwaredemo.shop/businesstobusiness', email: 'admin@demo.com', password: 'password', note: 'Manage dealer tiers, bulk RFQs, and credit terms.' }],
    techSpecs: { framework: 'React + Node.js', language: 'JavaScript / Node.js 20', database: 'MySQL 8.0+', frontend: 'B2B Trade Portal UI', architecture: 'Multi-Tier Pricing Engine', filesIncluded: 'Full Source Code, SQL Schema, Docs', softwareVersion: 'v2.1.0', firstRelease: 'June 2026', lastUpdate: 'October 2026' },
    requirements: ['Node.js 20+', 'MySQL 8.0+', 'SSL-enabled VPS'],
    installInstructions: ['Configure .env and database connection.', 'Run schema migrations and seed dealer catalog.', 'Onboard wholesale buyers and price tiers.'],
    featureGroups: [
      { title: 'Wholesale & Dealers', icon: 'Package', items: ['Tiered Dealer Pricing & MOQ Rules', 'Bulk Quick-Order & RFQ Quotes', 'Credit Limits & Net-30 Invoicing'] }
    ],
    features: ['Custom price lists and volume discounts per dealer group', 'Request-for-Quote (RFQ) workflow and one-click reorder matrix', 'Credit limit enforcement and Net-15/30/60 statement tracking'],
    modules: ['Tiered Dealer Pricing & MOQ Rules', 'Bulk Quick-Order & RFQ Quotes', 'Credit Limits & Net-30 Invoicing', 'GST Invoice & Dispatch Tracking'],
    techStack: 'React, Node.js, MySQL, Tailwind CSS.',
    pricing: { isApproved: true, priceDisplay: '₹1,799', pricingNote: 'One-time commercial license with full source code.' },
    pricingTiers: { regular: '₹1,799', extended: '₹5,499', installationService: '₹1,499' },
    tags: ['b2b', 'wholesale', 'distributor', 'rfq', 'trade'],
    customizationAvailable: true,
    status: 'published',
    isFlagship: false,
    isFeatured: true
  },
  {
    id: 'kiaan-flight-booking-crm',
    slug: 'kiaan-flight-booking-crm',
    name: 'Kiaan Flight Booking & Travel CRM',
    category: 'Aviation & Travel CRM',
    categoryId: 'crm',
    shortDesc: 'Flight itinerary builder, PNR & fare quote tracking, passenger CRM, and agency commission billing.',
    fullDesc: 'Kiaan Flight Booking & Travel CRM is built for air ticketing agencies and corporate travel desks. Manage flight inquiries, compare fare quotes, track PNR ticketing & cancellations, store frequent flyer profiles, and automate agency service fee invoicing.',
    whoShouldUse: 'Air ticketing agencies, corporate travel desks, OTA startups, and travel consolidators.',
    coverImage: '/posters/flight-booking-crm.svg',
    demoUrl: 'https://kiaansoftwaredemo.shop/flightbookingcrm',
    demoVideoUrl: '',
    docUrl: 'https://docs.kiaantechnology.com/flight-booking-crm',
    screenshots: [{ url: '/posters/flight-booking-crm.svg', caption: 'Flight PNR Desk & Passenger Itinerary CRM' }],
    demoAccounts: [{ role: 'Ticketing Manager', url: 'https://kiaansoftwaredemo.shop/flightbookingcrm', email: 'admin@demo.com', password: 'password', note: 'Manage flight PNRs, fare quotes, and corporate client billing.' }],
    techSpecs: { framework: 'Laravel / React', language: 'PHP 8.2+ / JavaScript', database: 'MySQL 8.0+', frontend: 'Travel Desk CRM UI', architecture: 'MVC + REST API', filesIncluded: 'Full Source Code, SQL Schema, Docs', softwareVersion: 'v1.9.0', firstRelease: 'July 2026', lastUpdate: 'October 2026' },
    requirements: ['PHP 8.2+', 'MySQL 8.0+', 'Apache / Nginx'],
    installInstructions: ['Upload code and configure .env.', 'Import SQL schema and configure agency details.', 'Start managing flight quotes and PNRs.'],
    featureGroups: [
      { title: 'Ticketing & CRM', icon: 'Users', items: ['PNR & Flight Itinerary Manager', 'Multi-Option Fare Quote Builder', 'Corporate Travel & Markup Billing'] }
    ],
    features: ['Structured PNR, airline, and departure alert tracking', 'Shareable multi-option flight quote PDFs for clients', 'Passport expiry alerts, GST invoices, and airline commission ledger'],
    modules: ['PNR & Flight Itinerary Manager', 'Multi-Option Fare Quote Builder', 'Corporate Travel & Markup Billing', 'Passenger Passport & Visa Vault'],
    techStack: 'React, Laravel, MySQL, Tailwind CSS.',
    pricing: { isApproved: true, priceDisplay: '₹1,699', pricingNote: 'One-time commercial license with full source code.' },
    pricingTiers: { regular: '₹1,699', extended: '₹4,999', installationService: '₹1,499' },
    tags: ['flight', 'travel', 'crm', 'pnr', 'ticketing'],
    customizationAvailable: true,
    status: 'published',
    isFlagship: false,
    isFeatured: true
  },
  {
    id: 'kiaan-easybill-pos',
    slug: 'kiaan-easybill-pos',
    name: 'EasyBill GST Invoicing & POS Suite',
    category: 'Billing & Point of Sale',
    categoryId: 'pos',
    shortDesc: 'Lightning-fast GST billing, barcode POS checkout, e-way bill ready exports, and expense ledger.',
    fullDesc: 'EasyBill GST Invoicing & POS Suite simplifies retail and wholesale billing. Generate GST-compliant invoices in seconds, scan barcodes at the counter, track customer udhar/credit balances, and export GSTR-1/GSTR-3B ready tax reports.',
    whoShouldUse: 'Retail stores, supermarkets, electronics shops, wholesalers, and small-to-medium businesses.',
    coverImage: '/posters/easy-bill.svg',
    demoUrl: 'https://kiaansoftwaredemo.shop/easybill',
    demoVideoUrl: '',
    docUrl: 'https://docs.kiaantechnology.com/easybill',
    screenshots: [{ url: '/posters/easy-bill.svg', caption: 'Fast GST Billing Terminal & Tax Summary' }],
    demoAccounts: [{ role: 'Billing Cashier', url: 'https://kiaansoftwaredemo.shop/easybill', email: 'admin@demo.com', password: 'password', note: 'Create GST invoices, scan items, and review tax reports.' }],
    techSpecs: { framework: 'React + Node.js', language: 'JavaScript', database: 'MySQL 8.0+', frontend: 'Keyboard-First POS UI', architecture: 'REST API + Offline Cache', filesIncluded: 'Full Source Code, SQL Schema, Docs', softwareVersion: 'v2.5.0', firstRelease: 'March 2026', lastUpdate: 'October 2026' },
    requirements: ['Node.js 18+', 'MySQL 8.0+', 'Thermal or A4 Printer'],
    installInstructions: ['Configure .env and MySQL credentials.', 'Run migrations and set GSTIN & HSN defaults.', 'Launch POS billing counter.'],
    featureGroups: [
      { title: 'Billing & GST', icon: 'CreditCard', items: ['Sub-Second Barcode GST Billing', 'GSTR-1 / HSN Summary Exports', 'Party Udhar & Payment Reminders'] }
    ],
    features: ['A4, A5, and 80mm thermal invoice printing with UPI QR', 'Automated CGST/SGST/IGST calculation by state code', 'Customer credit ledger, supplier bills, and profit-loss summary'],
    modules: ['Sub-Second Barcode GST Billing', 'GSTR-1 / HSN Summary Exports', 'Party Udhar & Payment Reminders', 'Stock Alerts & Expense Tracker'],
    techStack: 'React, Node.js, MySQL, Tailwind CSS.',
    pricing: { isApproved: true, priceDisplay: '₹1,299', pricingNote: 'One-time commercial license with full source code.' },
    pricingTiers: { regular: '₹1,299', extended: '₹3,999', installationService: '₹1,499' },
    tags: ['billing', 'gst', 'pos', 'invoicing', 'retail'],
    customizationAvailable: true,
    status: 'published',
    isFlagship: false,
    isFeatured: true
  },
  {
    id: 'kiaan-ai-shop-manager',
    slug: 'kiaan-ai-shop-manager',
    name: 'AI ShopManager Smart Retail Suite',
    category: 'AI & Retail Automation',
    categoryId: 'automation',
    shortDesc: 'AI-powered retail store manager with smart demand forecasting, auto-reorder alerts, and sales copilot.',
    fullDesc: 'AI ShopManager Smart Retail Suite brings predictive intelligence to retail and e-commerce stores. Forecast SKU demand, prevent stockouts with AI reorder suggestions, analyze basket trends, and chat with your store data using an integrated AI copilot.',
    whoShouldUse: 'Multi-store retailers, D2C brands, pharmacy/grocery chains, and modern shop owners.',
    coverImage: '/posters/ai-shop-manager.svg',
    demoUrl: 'https://kiaansoftwaredemo.shop/aishopmanager',
    demoVideoUrl: '',
    docUrl: 'https://docs.kiaantechnology.com/ai-shop-manager',
    screenshots: [{ url: '/posters/ai-shop-manager.svg', caption: 'AI Demand Forecast & Smart Store Dashboard' }],
    demoAccounts: [{ role: 'Store Owner', url: 'https://kiaansoftwaredemo.shop/aishopmanager', email: 'admin@demo.com', password: 'password', note: 'Explore AI restock alerts, margin insights, and smart store analytics.' }],
    techSpecs: { framework: 'React + Node.js / Python', language: 'TypeScript / Python', database: 'MySQL / PostgreSQL', frontend: 'AI Retail Analytics UI', architecture: 'REST API + Forecast Engine', filesIncluded: 'Full Source Code, SQL Schema, Docs', softwareVersion: 'v1.6.0', firstRelease: 'August 2026', lastUpdate: 'October 2026' },
    requirements: ['Node.js 20+', 'MySQL 8.0+', 'AI API Key (optional)'],
    installInstructions: ['Set .env variables and database URL.', 'Run migrations and import sample catalog.', 'Launch AI ShopManager dashboard.'],
    featureGroups: [
      { title: 'AI Store Intelligence', icon: 'Cpu', items: ['AI Demand & Restock Forecasting', 'Smart Margin & Dead-Stock Alerts', 'Natural-Language Store Copilot'] }
    ],
    features: ['Automated reorder point predictions based on sales velocity', 'Dead-stock detection and bundle discount recommendations', 'Daily store health digest with profit and category insights'],
    modules: ['AI Demand & Restock Forecasting', 'Smart Margin & Dead-Stock Alerts', 'Natural-Language Store Copilot', 'POS & Catalog Inventory Sync'],
    techStack: 'React, Node.js, Python AI, MySQL.',
    pricing: { isApproved: true, priceDisplay: '₹1,799', pricingNote: 'One-time commercial license with full source code.' },
    pricingTiers: { regular: '₹1,799', extended: '₹5,499', installationService: '₹1,499' },
    tags: ['ai', 'retail', 'shop', 'forecasting', 'automation'],
    customizationAvailable: true,
    status: 'published',
    isFlagship: false,
    isFeatured: true
  },
  {
    id: 'kiaan-sales-analytics',
    slug: 'kiaan-sales-analytics',
    name: 'Kiaan Sales Analytics & Revenue BI',
    category: 'Sales Intelligence & BI',
    categoryId: 'crm',
    shortDesc: 'Executive revenue intelligence, rep quota leaderboards, funnel velocity metrics, and cohort forecasting.',
    fullDesc: 'Kiaan Sales Analytics & Revenue BI gives CROs and sales managers crystal-clear visibility into pipeline health, rep quotas, win/loss reasons, and MRR/ARR growth. Turn raw CRM and billing data into actionable boardroom dashboards.',
    whoShouldUse: 'B2B sales teams, SaaS founders, revenue operations (RevOps) teams, and regional sales managers.',
    coverImage: '/posters/sales-analytics.svg',
    demoUrl: 'https://kiaansoftwaredemo.shop/salesanalytics',
    demoVideoUrl: '',
    docUrl: 'https://docs.kiaantechnology.com/sales-analytics',
    screenshots: [{ url: '/posters/sales-analytics.svg', caption: 'Revenue Forecasting & Sales Quota BI' }],
    demoAccounts: [{ role: 'VP of Sales', url: 'https://kiaansoftwaredemo.shop/salesanalytics', email: 'admin@demo.com', password: 'password', note: 'Inspect revenue cohorts, rep leaderboards, and funnel conversion rates.' }],
    techSpecs: { framework: 'React + Node.js', language: 'TypeScript / JavaScript', database: 'MySQL / PostgreSQL', frontend: 'Interactive BI Charts UI', architecture: 'Aggregation API + Scheduled ETL', filesIncluded: 'Full Source Code, SQL Schema, Docs', softwareVersion: 'v2.0.0', firstRelease: 'June 2026', lastUpdate: 'October 2026' },
    requirements: ['Node.js 20+', 'MySQL 8.0+', 'Modern Browser'],
    installInstructions: ['Configure .env and connect data sources.', 'Run migrations and seed demo sales cohorts.', 'Open executive BI dashboard.'],
    featureGroups: [
      { title: 'Revenue & Pipeline BI', icon: 'BarChart3', items: ['Pipeline Velocity & Win-Rate BI', 'Rep Quota & Commission Leaderboards', 'MRR, Churn & Cohort Forecasting'] }
    ],
    features: ['Real-time quota attainment tracking across teams and territories', 'Stage-by-stage funnel drop-off and deal velocity heatmaps', 'Exportable boardroom PDF/CSV reports and scheduled email digests'],
    modules: ['Pipeline Velocity & Win-Rate BI', 'Rep Quota & Commission Leaderboards', 'MRR, Churn & Cohort Forecasting', 'Territory & Channel Attribution'],
    techStack: 'React, Node.js, MySQL, Recharts.',
    pricing: { isApproved: true, priceDisplay: '₹1,599', pricingNote: 'One-time commercial license with full source code.' },
    pricingTiers: { regular: '₹1,599', extended: '₹4,999', installationService: '₹1,499' },
    tags: ['sales', 'analytics', 'bi', 'revenue', 'forecasting'],
    customizationAvailable: true,
    status: 'published',
    isFlagship: false,
    isFeatured: true
  },
  {
    id: 'kiaan-care-nurture',
    slug: 'kiaan-care-nurture',
    name: 'CareNurture Patient & Eldercare CRM',
    category: 'Homecare & Wellness CRM',
    categoryId: 'industry',
    shortDesc: 'Caregiver shift scheduling, patient care plans, vitals logging, and family update portal.',
    fullDesc: 'CareNurture Patient & Eldercare CRM is designed for home healthcare agencies, senior care centers, and nursing services. Match caregivers to patients, log daily vitals and medication checklists, track shift visits, and keep families updated in real time.',
    whoShouldUse: 'Home healthcare agencies, eldercare & assisted living centers, and nursing service providers.',
    coverImage: '/posters/care-nurture.svg',
    demoUrl: 'https://kiaansoftwaredemo.shop/carenurture',
    demoVideoUrl: '',
    docUrl: 'https://docs.kiaantechnology.com/carenurture',
    screenshots: [{ url: '/posters/care-nurture.svg', caption: 'Caregiver Roster & Patient Care Plan Console' }],
    demoAccounts: [{ role: 'Care Coordinator', url: 'https://kiaansoftwaredemo.shop/carenurture', email: 'admin@demo.com', password: 'password', note: 'Manage caregiver shifts, patient vitals, and family care logs.' }],
    techSpecs: { framework: 'Laravel / React', language: 'PHP 8.2+ / JavaScript', database: 'MySQL 8.0+', frontend: 'Clean Healthcare CRM UI', architecture: 'Role-Based MVC', filesIncluded: 'Full Source Code, SQL Schema, Docs', softwareVersion: 'v1.9.0', firstRelease: 'July 2026', lastUpdate: 'October 2026' },
    requirements: ['PHP 8.2+', 'MySQL 8.0+', 'SSL-enabled Hosting'],
    installInstructions: ['Upload files and configure .env.', 'Run database migrations.', 'Add patients, care plans, and caregivers.'],
    featureGroups: [
      { title: 'Caregiving & Vitals', icon: 'Users', items: ['Caregiver Shift & Visit Roster', 'Medication & Vitals Checklists', 'Family Portal & Incident Alerts'] }
    ],
    features: ['Drag-and-drop caregiver shift scheduling with visit check-ins', 'Daily medication administration and vitals trend logs', 'Secure family portal for visit summaries and billing'],
    modules: ['Caregiver Shift & Visit Roster', 'Medication & Vitals Checklists', 'Family Portal & Incident Alerts', 'Care Plan & Subscription Billing'],
    techStack: 'React, Laravel, MySQL, Tailwind CSS.',
    pricing: { isApproved: true, priceDisplay: '₹1,699', pricingNote: 'One-time commercial license with full source code.' },
    pricingTiers: { regular: '₹1,699', extended: '₹4,999', installationService: '₹1,499' },
    tags: ['care', 'eldercare', 'homecare', 'nursing', 'patient'],
    customizationAvailable: true,
    status: 'published',
    isFlagship: false,
    isFeatured: true
  },
  {
    id: 'kiaan-healthcare-hms',
    slug: 'kiaan-healthcare-hms',
    name: 'Kiaan Healthcare Hospital & HMS',
    category: 'Hospital & Healthcare HMS',
    categoryId: 'industry',
    shortDesc: 'Full hospital management system with OPD/IPD beds, e-prescriptions, lab diagnostics, and pharmacy.',
    fullDesc: 'Kiaan Healthcare Hospital & HMS unifies hospital operations across reception, doctors, wards, laboratory, pharmacy, and billing. Manage patient EMRs, IPD bed occupancy, diagnostic lab reports, and insurance/TPA claims in one integrated suite.',
    whoShouldUse: 'Multi-specialty hospitals, nursing homes, diagnostic centers, and medical groups.',
    coverImage: '/posters/healthcare-hms.svg',
    demoUrl: 'https://kiaansoftwaredemo.shop/healthcare',
    demoVideoUrl: '',
    docUrl: 'https://docs.kiaantechnology.com/healthcare-hms',
    screenshots: [{ url: '/posters/healthcare-hms.svg', caption: 'Hospital OPD/IPD & Pharmacy Command Center' }],
    demoAccounts: [{ role: 'Hospital Admin', url: 'https://kiaansoftwaredemo.shop/healthcare', email: 'admin@demo.com', password: 'password', note: 'Explore OPD queue, IPD ward beds, lab orders, and pharmacy billing.' }],
    techSpecs: { framework: 'Laravel / React', language: 'PHP 8.2+ / JavaScript', database: 'MySQL 8.0+', frontend: 'Medical-Grade HMS UI', architecture: 'Modular Multi-Department HMS', filesIncluded: 'Full Source Code, SQL Schema, Docs', softwareVersion: 'v3.0.0', firstRelease: 'April 2026', lastUpdate: 'October 2026' },
    requirements: ['PHP 8.2+', 'MySQL 8.0+', 'Nginx / Apache with SSL'],
    installInstructions: ['Deploy bundle and configure .env.', 'Run migrations and seed hospital departments.', 'Onboard doctors, nurses, and lab staff.'],
    featureGroups: [
      { title: 'Clinical & Hospital Ops', icon: 'ShieldCheck', items: ['OPD Queue & IPD Bed Management', 'EMR, Lab Reports & Pharmacy POS', 'TPA Insurance & Discharge Billing'] }
    ],
    features: ['Complete OPD token queue, doctor scheduling, and digital Rx', 'IPD ward & bed allocation with nursing chart and discharge summary', 'Integrated pathology lab test orders and pharmacy batch inventory'],
    modules: ['OPD Queue & IPD Bed Management', 'EMR, Lab Reports & Pharmacy POS', 'TPA Insurance & Discharge Billing', 'Doctor Payouts & Diagnostic Logs'],
    techStack: 'React, Laravel, MySQL, Tailwind CSS.',
    pricing: { isApproved: true, priceDisplay: '₹1,999', pricingNote: 'One-time commercial license with full source code.' },
    pricingTiers: { regular: '₹1,999', extended: '₹6,499', installationService: '₹1,999' },
    tags: ['healthcare', 'hospital', 'hms', 'emr', 'pharmacy', 'lab'],
    customizationAvailable: true,
    status: 'published',
    isFlagship: true,
    isFeatured: true
  },
  {
    id: 'kiaan-elora-interiors',
    slug: 'kiaan-elora-interiors',
    name: 'Elora Interiors & Studio Project Hub',
    category: 'Interior Design & Architecture',
    categoryId: 'industry',
    shortDesc: 'Interior design studio portal for moodboards, 3D/BOQ client approvals, vendor POs, and milestone billing.',
    fullDesc: 'Elora Interiors & Studio Project Hub is crafted for interior designers, architects, and turnkey decor studios. Present moodboards and room-wise BOQs to clients, capture design sign-offs, track carpenter/vendor milestones, and manage stage payments.',
    whoShouldUse: 'Interior design studios, architecture firms, modular kitchen brands, and turnkey decor contractors.',
    coverImage: '/posters/elora-interiors.svg',
    demoUrl: 'https://kiaansoftwaredemo.shop/elorainteriors',
    demoVideoUrl: '',
    docUrl: 'https://docs.kiaantechnology.com/elora-interiors',
    screenshots: [{ url: '/posters/elora-interiors.svg', caption: 'Design Studio Portfolio & Room BOQ Tracker' }],
    demoAccounts: [{ role: 'Design Principal', url: 'https://kiaansoftwaredemo.shop/elorainteriors', email: 'admin@demo.com', password: 'password', note: 'View client moodboards, room-wise estimates, and site milestones.' }],
    techSpecs: { framework: 'React + Node.js', language: 'JavaScript', database: 'MySQL 8.0+', frontend: 'Luxury Studio Portal UI', architecture: 'REST API + Client Portal', filesIncluded: 'Full Source Code, SQL Schema, Docs', softwareVersion: 'v1.8.0', firstRelease: 'July 2026', lastUpdate: 'October 2026' },
    requirements: ['Node.js 18+', 'MySQL 8.0+', 'SSL Hosting'],
    installInstructions: ['Configure .env and media storage.', 'Run migrations and seed studio portfolio.', 'Invite clients to review proposals.'],
    featureGroups: [
      { title: 'Design & Execution', icon: 'Layers', items: ['Moodboards & Client Sign-Offs', 'Room-Wise BOQ & Material Specs', 'Milestone Billing & Vendor Tracking'] }
    ],
    features: ['Interactive client portal for 3D renders, moodboards, and approvals', 'Room-by-room material & furniture BOQ estimator', 'Execution milestone tracker with contractor & vendor payment logs'],
    modules: ['Moodboards & Client Sign-Offs', 'Room-Wise BOQ & Material Specs', 'Milestone Billing & Vendor Tracking', 'Studio Portfolio & Lead Capture'],
    techStack: 'React, Node.js, MySQL, Tailwind CSS.',
    pricing: { isApproved: true, priceDisplay: '₹1,599', pricingNote: 'One-time commercial license with full source code.' },
    pricingTiers: { regular: '₹1,599', extended: '₹4,999', installationService: '₹1,499' },
    tags: ['interior design', 'architecture', 'boq', 'studio', 'decor'],
    customizationAvailable: true,
    status: 'published',
    isFlagship: false,
    isFeatured: true
  },
  {
    id: 'kiaan-electronics-repairs',
    slug: 'kiaan-electronics-repairs',
    name: 'Kiaan Electronics Repair & JobCard POS',
    category: 'Repair Shop & Service POS',
    categoryId: 'pos',
    shortDesc: 'Mobile, laptop & electronics repair ticketing with IMEI/serial logs, spare parts stock, and warranty POS.',
    fullDesc: 'Kiaan Electronics Repair & JobCard POS helps mobile, laptop, and appliance service centers run smoothly. Create repair job cards with device photos and IMEI/serial numbers, track technician diagnosis, deduct spare parts from inventory, and send SMS repair status links.',
    whoShouldUse: 'Mobile & laptop repair shops, electronics service centers, and authorized warranty workshops.',
    coverImage: '/posters/electronics-repairs.svg',
    demoUrl: 'https://kiaansoftwaredemo.shop/electronicsrepairs',
    demoVideoUrl: '',
    docUrl: 'https://docs.kiaantechnology.com/electronics-repairs',
    screenshots: [{ url: '/posters/electronics-repairs.svg', caption: 'Repair JobCard Queue & Spare Parts POS' }],
    demoAccounts: [{ role: 'Service Manager', url: 'https://kiaansoftwaredemo.shop/electronicsrepairs', email: 'admin@demo.com', password: 'password', note: 'Create repair tickets, assign technicians, and bill spare parts.' }],
    techSpecs: { framework: 'Laravel / React', language: 'PHP 8.2+ / JavaScript', database: 'MySQL 8.0+', frontend: 'Service Workshop POS UI', architecture: 'MVC + REST API', filesIncluded: 'Full Source Code, SQL Schema, Docs', softwareVersion: 'v2.2.0', firstRelease: 'May 2026', lastUpdate: 'October 2026' },
    requirements: ['PHP 8.2+', 'MySQL 8.0+', 'Barcode / Ticket Printer'],
    installInstructions: ['Upload source and configure .env.', 'Run migrations and set repair checklists.', 'Start logging device job cards.'],
    featureGroups: [
      { title: 'JobCards & Spares', icon: 'Package', items: ['IMEI / Serial JobCard Intake', 'Technician Diagnosis & Status SMS', 'Spare Parts Stock & Warranty POS'] }
    ],
    features: ['Pre-repair device condition checklist, pattern/PIN notes, and intake photos', 'Live repair stage board (Diagnosing, Waiting Parts, Ready for Pickup)', 'Spare parts inventory deduction and service warranty tracking'],
    modules: ['IMEI / Serial JobCard Intake', 'Technician Diagnosis & Status SMS', 'Spare Parts Stock & Warranty POS', 'Customer Live Ticket Lookup'],
    techStack: 'React, Laravel, MySQL, Tailwind CSS.',
    pricing: { isApproved: true, priceDisplay: '₹1,499', pricingNote: 'One-time commercial license with full source code.' },
    pricingTiers: { regular: '₹1,499', extended: '₹4,499', installationService: '₹1,499' },
    tags: ['repair', 'electronics', 'mobile repair', 'jobcard', 'pos'],
    customizationAvailable: true,
    status: 'published',
    isFlagship: false,
    isFeatured: true
  },
  {
    id: 'kiaan-casesphere-legal',
    slug: 'kiaan-casesphere-legal',
    name: 'CaseSphere Legal & Case Management',
    category: 'LegalTech & Law Practice',
    categoryId: 'industry',
    shortDesc: 'Law firm case docket, court hearing calendar, legal document vault, and retainer time-billing.',
    fullDesc: 'CaseSphere Legal & Case Management organizes case files, court hearing dates, client retainers, and legal briefs for law firms and independent advocates. Never miss a hearing deadline with automated court calendar alerts and searchable evidence folders.',
    whoShouldUse: 'Law firms, independent advocates, corporate legal departments, and compliance consultancies.',
    coverImage: '/posters/case-sphere.svg',
    demoUrl: 'https://kiaansoftwaredemo.shop/casesphere',
    demoVideoUrl: '',
    docUrl: 'https://docs.kiaantechnology.com/casesphere',
    screenshots: [{ url: '/posters/case-sphere.svg', caption: 'Legal Case Docket & Court Hearing Calendar' }],
    demoAccounts: [{ role: 'Managing Partner', url: 'https://kiaansoftwaredemo.shop/casesphere', email: 'admin@demo.com', password: 'password', note: 'Manage active court cases, hearing dates, and client retainers.' }],
    techSpecs: { framework: 'React + Node.js', language: 'TypeScript / JavaScript', database: 'MySQL 8.0+', frontend: 'Legal Practice Workspace UI', architecture: 'Role-Based REST API', filesIncluded: 'Full Source Code, SQL Schema, Docs', softwareVersion: 'v2.0.0', firstRelease: 'June 2026', lastUpdate: 'October 2026' },
    requirements: ['Node.js 20+', 'MySQL 8.0+', 'SSL Hosting'],
    installInstructions: ['Configure .env and document storage.', 'Run migrations and create practice areas.', 'Add cases, clients, and hearing schedules.'],
    featureGroups: [
      { title: 'Cases & Billing', icon: 'Briefcase', items: ['Case Docket & Court Hearing Calendar', 'Encrypted Legal Document Vault', 'Retainer, Billable Hours & Invoicing'] }
    ],
    features: ['Centralized case timeline with opposing counsel, judge, and next hearing date', 'Encrypted evidence & pleading vault with version history', 'Billable hours timer, retainer balance tracking, and client invoicing'],
    modules: ['Case Docket & Court Hearing Calendar', 'Encrypted Legal Document Vault', 'Retainer, Billable Hours & Invoicing', 'Client Portal & Task Deadlines'],
    techStack: 'React, Node.js, MySQL, Tailwind CSS.',
    pricing: { isApproved: true, priceDisplay: '₹1,799', pricingNote: 'One-time commercial license with full source code.' },
    pricingTiers: { regular: '₹1,799', extended: '₹5,499', installationService: '₹1,499' },
    tags: ['legal', 'law firm', 'case management', 'court', 'retainer'],
    customizationAvailable: true,
    status: 'published',
    isFlagship: false,
    isFeatured: true
  },
  {
    id: 'kiaan-wellness-spa',
    slug: 'kiaan-wellness-spa',
    name: 'Kiaan Wellness & Spa Booking Suite',
    category: 'Salon, Spa & Wellness SaaS',
    categoryId: 'industry',
    shortDesc: 'Online appointment booking, therapist roster, membership packages, and spa POS checkout.',
    fullDesc: 'Kiaan Wellness & Spa Booking Suite delivers a serene booking and management experience for spas, salons, and wellness retreats. Clients book slots online, managers assign treatment rooms and therapists, and front desks handle packages, tips, and retail POS.',
    whoShouldUse: 'Day spas, luxury salons, ayurveda & wellness centers, and aesthetic clinics.',
    coverImage: '/posters/wellness-spa.svg',
    demoUrl: 'https://kiaansoftwaredemo.shop/wellnessspa',
    demoVideoUrl: '',
    docUrl: 'https://docs.kiaantechnology.com/wellness-spa',
    screenshots: [{ url: '/posters/wellness-spa.svg', caption: 'Spa Appointment Calendar & Therapist Roster' }],
    demoAccounts: [{ role: 'Spa Director', url: 'https://kiaansoftwaredemo.shop/wellnessspa', email: 'admin@demo.com', password: 'password', note: 'View room bookings, therapist commissions, and wellness packages.' }],
    techSpecs: { framework: 'Laravel / React', language: 'PHP 8.2+ / JavaScript', database: 'MySQL 8.0+', frontend: 'Modern Wellness Booking UI', architecture: 'MVC + Booking Engine', filesIncluded: 'Full Source Code, SQL Schema, Docs', softwareVersion: 'v2.1.0', firstRelease: 'May 2026', lastUpdate: 'October 2026' },
    requirements: ['PHP 8.2+', 'MySQL 8.0+', 'SSL Hosting'],
    installInstructions: ['Upload code and configure .env.', 'Run migrations and seed spa services.', 'Enable online booking widget for clients.'],
    featureGroups: [
      { title: 'Bookings & Wellness', icon: 'Users', items: ['Online Slot & Room Booking Engine', 'Therapist Roster & Commissions', 'Gift Cards, Packages & Spa POS'] }
    ],
    features: ['24/7 online appointment booking with room & therapist conflict checks', 'Automated WhatsApp/SMS appointment reminders to reduce no-shows', 'Prepaid session packages, gift vouchers, and therapist commission reports'],
    modules: ['Online Slot & Room Booking Engine', 'Therapist Roster & Commissions', 'Gift Cards, Packages & Spa POS', 'Client Preferences & Loyalty'],
    techStack: 'React, Laravel, MySQL, Tailwind CSS.',
    pricing: { isApproved: true, priceDisplay: '₹1,499', pricingNote: 'One-time commercial license with full source code.' },
    pricingTiers: { regular: '₹1,499', extended: '₹4,499', installationService: '₹1,499' },
    tags: ['spa', 'salon', 'wellness', 'booking', 'appointments'],
    customizationAvailable: true,
    status: 'published',
    isFlagship: false,
    isFeatured: true
  },
  {
    id: 'kiaan-clinic-management',
    slug: 'kiaan-clinic-management',
    name: 'Kiaan Clinic & OPD Management Pro',
    category: 'Clinic & Doctor Practice',
    categoryId: 'industry',
    shortDesc: 'Doctor appointment tokens, digital e-prescriptions, patient vitals history, and clinic billing.',
    fullDesc: 'Kiaan Clinic & OPD Management Pro is tailored for busy doctors, dental clinics, and polyclinics. Manage walk-in & online appointment tokens, write digital prescriptions in seconds, review past visits, and generate clean consultation receipts.',
    whoShouldUse: 'Private clinics, dental & eye clinics, polyclinics, and independent medical practitioners.',
    coverImage: '/posters/clinic-management.svg',
    demoUrl: 'https://kiaansoftwaredemo.shop/clinicmanagement',
    demoVideoUrl: '',
    docUrl: 'https://docs.kiaantechnology.com/clinic-management',
    screenshots: [{ url: '/posters/clinic-management.svg', caption: 'Clinic OPD Queue & Digital Prescription Pad' }],
    demoAccounts: [{ role: 'Clinic Doctor / Admin', url: 'https://kiaansoftwaredemo.shop/clinicmanagement', email: 'admin@demo.com', password: 'password', note: 'Manage OPD tokens, write e-prescriptions, and bill consultations.' }],
    techSpecs: { framework: 'Laravel / React', language: 'PHP 8.2+ / JavaScript', database: 'MySQL 8.0+', frontend: 'Clean Clinical OPD UI', architecture: 'MVC + REST API', filesIncluded: 'Full Source Code, SQL Schema, Docs', softwareVersion: 'v2.3.0', firstRelease: 'April 2026', lastUpdate: 'October 2026' },
    requirements: ['PHP 8.2+', 'MySQL 8.0+', 'Apache / Nginx'],
    installInstructions: ['Configure .env and MySQL database.', 'Run migrations and add doctor profiles.', 'Start managing clinic appointments and Rx.'],
    featureGroups: [
      { title: 'OPD & Prescriptions', icon: 'ShieldCheck', items: ['OPD Token Queue & Slot Booking', 'One-Click Digital e-Prescription', 'Patient Vitals & Visit History'] }
    ],
    features: ['Live waiting-room token display and doctor slot scheduling', 'Fast medicine & dosage templates for printable/WhatsApp e-prescriptions', 'Complete patient visit history, allergies, and consultation billing'],
    modules: ['OPD Token Queue & Slot Booking', 'One-Click Digital e-Prescription', 'Patient Vitals & Visit History', 'Consultation & Procedure Billing'],
    techStack: 'React, Laravel, MySQL, Tailwind CSS.',
    pricing: { isApproved: true, priceDisplay: '₹1,599', pricingNote: 'One-time commercial license with full source code.' },
    pricingTiers: { regular: '₹1,599', extended: '₹4,999', installationService: '₹1,499' },
    tags: ['clinic', 'opd', 'doctor', 'prescription', 'healthcare'],
    customizationAvailable: true,
    status: 'published',
    isFlagship: false,
    isFeatured: true
  },
  {
    id: 'kiaan-kidworld-preschool',
    slug: 'kiaan-kidworld-preschool',
    name: 'KidWorld Preschool & Daycare Portal',
    category: 'Preschool & Childcare SaaS',
    categoryId: 'industry',
    shortDesc: 'Child check-in/out security, daily activity & meal logs, parent photo feed, and tuition fee billing.',
    fullDesc: 'KidWorld Preschool & Daycare Portal connects preschools and daycare centers with parents. Staff record attendance, naps, meals, and classroom photo moments, while parents receive real-time updates and pay monthly tuition fees online.',
    whoShouldUse: 'Preschools, kindergartens, daycare nurseries, and after-school activity centers.',
    coverImage: '/posters/kidworld.svg',
    demoUrl: 'https://kiaansoftwaredemo.shop/kidworld',
    demoVideoUrl: '',
    docUrl: 'https://docs.kiaantechnology.com/kidworld',
    screenshots: [{ url: '/posters/kidworld.svg', caption: 'Daycare Daily Activity & Parent Feed Console' }],
    demoAccounts: [{ role: 'Preschool Director', url: 'https://kiaansoftwaredemo.shop/kidworld', email: 'admin@demo.com', password: 'password', note: 'Explore child attendance, daily meal/nap logs, and fee invoices.' }],
    techSpecs: { framework: 'React + Node.js', language: 'JavaScript', database: 'MySQL 8.0+', frontend: 'Playful & Clean Childcare UI', architecture: 'REST API + Parent Portal', filesIncluded: 'Full Source Code, SQL Schema, Docs', softwareVersion: 'v1.9.0', firstRelease: 'June 2026', lastUpdate: 'October 2026' },
    requirements: ['Node.js 18+', 'MySQL 8.0+', 'SSL Hosting'],
    installInstructions: ['Configure .env and storage settings.', 'Run migrations and create classrooms.', 'Onboard teachers, children, and parents.'],
    featureGroups: [
      { title: 'Childcare & Parents', icon: 'Users', items: ['QR Child Check-In & Pickup Security', 'Daily Meal, Nap & Activity Logs', 'Parent Photo Feed & Fee Billing'] }
    ],
    features: ['Verified guardian pickup PIN/QR check-in and attendance logs', 'Teacher-friendly daily reports for meals, naps, and learning milestones', 'Automated monthly daycare fee invoicing and payment receipts'],
    modules: ['QR Child Check-In & Pickup Security', 'Daily Meal, Nap & Activity Logs', 'Parent Photo Feed & Fee Billing', 'Staff Ratio & Classroom Roster'],
    techStack: 'React, Node.js, MySQL, Tailwind CSS.',
    pricing: { isApproved: true, priceDisplay: '₹1,499', pricingNote: 'One-time commercial license with full source code.' },
    pricingTiers: { regular: '₹1,499', extended: '₹4,499', installationService: '₹1,499' },
    tags: ['preschool', 'daycare', 'childcare', 'school', 'parents'],
    customizationAvailable: true,
    status: 'published',
    isFlagship: false,
    isFeatured: true
  },
  {
    id: 'kiaan-property-tracker',
    slug: 'kiaan-property-tracker',
    name: 'PropertyTracker Real Estate & Rent OS',
    category: 'Real Estate & Property Mgmt',
    categoryId: 'industry',
    shortDesc: 'Unit & tenant registry, automated rent invoicing, lease renewals, and maintenance ticket tracking.',
    fullDesc: 'PropertyTracker Real Estate & Rent OS simplifies portfolio management for landlords, co-living operators, and commercial property managers. Track vacant/occupied units, automate monthly rent & utility bills, monitor lease expiries, and resolve tenant maintenance tickets.',
    whoShouldUse: 'Property managers, real estate landlords, co-living/PG operators, and commercial mall/office owners.',
    coverImage: '/posters/property-tracker.svg',
    demoUrl: 'https://kiaansoftwaredemo.shop/propertytracker',
    demoVideoUrl: '',
    docUrl: 'https://docs.kiaantechnology.com/property-tracker',
    screenshots: [{ url: '/posters/property-tracker.svg', caption: 'Unit Occupancy & Rent Collection Dashboard' }],
    demoAccounts: [{ role: 'Property Manager', url: 'https://kiaansoftwaredemo.shop/propertytracker', email: 'admin@demo.com', password: 'password', note: 'Manage buildings, tenant leases, rent dues, and repair tickets.' }],
    techSpecs: { framework: 'Laravel / React', language: 'PHP 8.2+ / JavaScript', database: 'MySQL 8.0+', frontend: 'Modern PropTech UI', architecture: 'Multi-Property MVC', filesIncluded: 'Full Source Code, SQL Schema, Docs', softwareVersion: 'v2.4.0', firstRelease: 'May 2026', lastUpdate: 'October 2026' },
    requirements: ['PHP 8.2+', 'MySQL 8.0+', 'SSL Hosting'],
    installInstructions: ['Upload code and configure .env.', 'Run migrations and add properties/units.', 'Assign tenants and enable auto rent billing.'],
    featureGroups: [
      { title: 'Units & Leases', icon: 'Building2', items: ['Building, Unit & Tenant Registry', 'Automated Monthly Rent & Utilities', 'Maintenance Tickets & Lease Alerts'] }
    ],
    features: ['Portfolio occupancy overview across residential & commercial units', 'Automated monthly rent invoices, late fees, and security deposit ledger', 'Tenant portal for rent receipts and maintenance photo tickets'],
    modules: ['Building, Unit & Tenant Registry', 'Automated Monthly Rent & Utilities', 'Maintenance Tickets & Lease Alerts', 'Owner Payout & Expense Statements'],
    techStack: 'React, Laravel, MySQL, Tailwind CSS.',
    pricing: { isApproved: true, priceDisplay: '₹1,699', pricingNote: 'One-time commercial license with full source code.' },
    pricingTiers: { regular: '₹1,699', extended: '₹4,999', installationService: '₹1,499' },
    tags: ['property', 'real estate', 'rent', 'tenant', 'lease'],
    customizationAvailable: true,
    status: 'published',
    isFlagship: false,
    isFeatured: true
  },
  {
    id: 'kiaan-woodcraft-portal',
    slug: 'kiaan-woodcraft-portal',
    name: 'WoodCraft Furniture & Millwork Portal',
    category: 'Custom Furniture & Manufacturing',
    categoryId: 'inventory',
    shortDesc: 'Custom furniture order configurator, timber & BOM costing, workshop job tracking, and dealer portal.',
    fullDesc: 'WoodCraft Furniture & Millwork Portal is purpose-built for custom furniture makers, modular woodwork factories, and timber studios. Capture custom dimensions and finish specs, calculate timber & hardware BOM costs, and track workshop stages from cutting to polish and delivery.',
    whoShouldUse: 'Custom furniture workshops, modular joinery factories, carpentry studios, and B2B furniture brands.',
    coverImage: '/posters/woodcraft-portal.svg',
    demoUrl: 'https://kiaansoftwaredemo.shop/woodcraftportal',
    demoVideoUrl: '',
    docUrl: 'https://docs.kiaantechnology.com/woodcraft-portal',
    screenshots: [{ url: '/posters/woodcraft-portal.svg', caption: 'Custom Woodwork Order & Workshop Stage Tracker' }],
    demoAccounts: [{ role: 'Workshop Admin', url: 'https://kiaansoftwaredemo.shop/woodcraftportal', email: 'admin@demo.com', password: 'password', note: 'Configure custom furniture orders, timber BOMs, and production stages.' }],
    techSpecs: { framework: 'React + Node.js', language: 'JavaScript', database: 'MySQL 8.0+', frontend: 'Craft & Manufacturing Portal UI', architecture: 'REST API + Workshop Tracker', filesIncluded: 'Full Source Code, SQL Schema, Docs', softwareVersion: 'v1.7.0', firstRelease: 'July 2026', lastUpdate: 'October 2026' },
    requirements: ['Node.js 18+', 'MySQL 8.0+', 'SSL Hosting'],
    installInstructions: ['Configure .env and MySQL database.', 'Run migrations and seed wood/finish catalog.', 'Start tracking custom furniture jobs.'],
    featureGroups: [
      { title: 'Millwork & Production', icon: 'Package', items: ['Custom Dimension & Finish Quotes', 'Timber & Hardware BOM Costing', 'Workshop Stage & Delivery Tracker'] }
    ],
    features: ['Custom furniture configurator for dimensions, wood species, and finishes', 'Automated Bill of Materials (timber, ply, laminate, hardware) estimation', 'Floor-level job tracking across cutting, joinery, polishing, and dispatch'],
    modules: ['Custom Dimension & Finish Quotes', 'Timber & Hardware BOM Costing', 'Workshop Stage & Delivery Tracker', 'Dealer & Showrooms Order Portal'],
    techStack: 'React, Node.js, MySQL, Tailwind CSS.',
    pricing: { isApproved: true, priceDisplay: '₹1,599', pricingNote: 'One-time commercial license with full source code.' },
    pricingTiers: { regular: '₹1,599', extended: '₹4,999', installationService: '₹1,499' },
    tags: ['woodcraft', 'furniture', 'millwork', 'carpentry', 'manufacturing'],
    customizationAvailable: true,
    status: 'published',
    isFlagship: false,
    isFeatured: true
  }
];

export const CATEGORIES = [
  { id: 'erp', name: 'ERP Systems', shortName: 'ERP', icon: 'Layers', fullName: 'Enterprise Resource Planning', shortDesc: 'Complete business management for finance, operations, and purchasing.' },
  { id: 'crm', name: 'CRM Systems', shortName: 'CRM', icon: 'Users', fullName: 'Customer Relationship Management', shortDesc: 'Track leads, organize customer deals, and automate sales reminders.' },
  { id: 'hrms', name: 'HRMS & Payroll', shortName: 'HRMS', icon: 'Briefcase', fullName: 'Human Resource Management', shortDesc: 'Employee attendance, leave records, and automated statutory payroll.' },
  { id: 'inventory', name: 'Inventory & WMS', shortName: 'Inventory', icon: 'Package', fullName: 'Supply Chain & Inventory', shortDesc: 'Multi-warehouse stock balancing, barcode dispatch, and expiry alerts.' },
  { id: 'pos', name: 'Billing & POS', shortName: 'POS & Billing', icon: 'CreditCard', fullName: 'Billing, POS & Invoicing', shortDesc: 'Fast counter billing with offline resilience and thermal receipt printing.' },
  { id: 'industry', name: 'Industry Solutions', shortName: 'Industry', icon: 'Building2', fullName: 'Specialized Industry Solutions', shortDesc: 'Tailored software for manufacturing, retail, logistics, healthcare, and services.' },
  { id: 'automation', name: 'AI & Automation', shortName: 'AI & Automate', icon: 'Cpu', fullName: 'AI & Business Automation', shortDesc: 'Automated invoice data extraction and cross-system workflow triggers.' }
];

export const INDUSTRIES = [
  {
    id: 'manufacturing',
    name: 'Manufacturing & Assembly',
    title: 'Manufacturing & Assembly',
    eyebrow: 'Production & Shop Floor',
    desc: 'End-to-end bill of materials (BOM), shop floor scheduling, inventory replenishment, and batch tracing for precision manufacturing.',
    description: 'End-to-end bill of materials (BOM), shop floor scheduling, inventory replenishment, and batch tracing for precision manufacturing.',
    recommendedPackages: ['KiaanERP Enterprise', 'Kiaan Flow Inventory & WMS'],
    highlights: [
      'Multi-level Bill of Materials (BOM) explosion',
      'Work order tracking & machine run-time allocation',
      'Raw material shortage forecasting & vendor scoring',
      'Traceable batch quality inspection stages'
    ],
    deploymentTimeline: 'Self-hosted Docker / Linux environment'
  },
  {
    id: 'retail',
    name: 'Retail & Supermarkets',
    title: 'Retail & Omnichannel Commerce',
    eyebrow: 'Fast-Moving Consumer Retail',
    desc: 'Synchronize brick-and-mortar checkout points with central warehouse inventory, real-time GST invoicing, and customer loyalty rewards.',
    description: 'Synchronize brick-and-mortar checkout points with central warehouse inventory, real-time GST invoicing, and customer loyalty rewards.',
    recommendedPackages: ['Kiaan Swift POS & Billing', 'Kiaan Flow Inventory & WMS', 'Kiaan Pulse CRM'],
    highlights: [
      'Unified inventory catalog across all counters and warehouses',
      'Sub-second billing with offline mode survival',
      'Integrated loyalty points and customer purchase history',
      'Centralized daily cash and digital payment settlement'
    ],
    deploymentTimeline: 'Counter terminal & server deployment'
  },
  {
    id: 'logistics',
    name: 'Logistics & Warehousing',
    title: 'Logistics, Fleet & Distribution',
    eyebrow: 'Supply Chain & Freight',
    desc: 'Dispatch planning, consignment tracking, multi-depot stock transfers, and automated transporter rate calculations.',
    description: 'Dispatch planning, consignment tracking, multi-depot stock transfers, and automated transporter rate calculations.',
    recommendedPackages: ['Kiaan Flow Inventory & WMS', 'KiaanERP Enterprise'],
    highlights: [
      'Consignment generation with barcoded packing slips',
      'In-transit stock visibility across transit hubs',
      'Transporter bill verification and freight ledger sync',
      'Proof of delivery (POD) document attachment'
    ],
    deploymentTimeline: 'Standard Linux / Cloud VM'
  },
  {
    id: 'healthcare',
    name: 'Healthcare & Clinics',
    title: 'Healthcare & Clinical Operations',
    eyebrow: 'Hospitality & Health Facilities',
    desc: 'Patient appointment scheduling, pharmacy batch & expiry management, doctor consultation billing, and staff shifts.',
    description: 'Patient appointment scheduling, pharmacy batch & expiry management, doctor consultation billing, and staff shifts.',
    recommendedPackages: ['Kiaan Workforce HRMS', 'Kiaan Swift POS & Billing', 'Kiaan Pulse CRM'],
    highlights: [
      'Strict medicine batch and expiry date dispatch locks',
      'Doctor roster management and attendance shifts',
      'IPD / OPD billing workflows with insurance claims logging',
      'Secure patient communication and reminder workflows'
    ],
    deploymentTimeline: 'Self-hosted clinical server'
  },
  {
    id: 'services',
    name: 'Professional Services',
    title: 'Professional & Financial Services',
    eyebrow: 'Consulting, Legal & IT Agencies',
    desc: 'Project milestone billing, timesheet tracking, deal velocity management, and automated tax reporting for consulting firms.',
    description: 'Project milestone billing, timesheet tracking, deal velocity management, and automated tax reporting for consulting firms.',
    recommendedPackages: ['Kiaan Pulse CRM', 'KiaanERP Enterprise', 'Kiaan Workforce HRMS'],
    highlights: [
      'Timesheet logging linked directly to project deliverables',
      'Milestone-based retainer and invoicing triggers',
      'Employee utilization and project margin analysis',
      'Client relationship history and document storage'
    ],
    deploymentTimeline: 'Cloud or dedicated hosting'
  },
  {
    id: 'tech',
    name: 'Technology & SaaS',
    title: 'Technology & SaaS Companies',
    eyebrow: 'ISVs & Digital Platforms',
    desc: 'Turnkey foundational codebases with integrated licensing servers, customer billing, and authentication ready for white-labeling.',
    description: 'Turnkey foundational codebases with integrated licensing servers, customer billing, and authentication ready for white-labeling.',
    recommendedPackages: ['RecruitFlow Pro – Complete Recruitment SaaS Platform', 'Kiaan Automate AI Engine', 'Kiaan Pulse CRM'],
    highlights: [
      'Clean modular MVC / Service layer architecture in Node.js & React / Laravel',
      'Ready-to-use centralized cryptographic licensing system',
      'Complete REST APIs with OpenAPI specifications',
      'Zero vendor lock-in with clean full source ownership'
    ],
    deploymentTimeline: 'Instant package download upon license issue'
  }
];

export const CUSTOMIZATION_SERVICES = [
  {
    id: 'module-extension',
    title: 'Custom Module Development',
    badge: 'Tailored Logic',
    description: 'Need specialized business rules, custom reports, or proprietary tax algorithms? Our engineers build dedicated modules that plug cleanly into standard Kiaan products.',
    timeline: 'Scope-Based Estimate',
    deliverables: ['Custom Express routes', 'React UI components', 'MySQL schema migrations', 'Integration unit tests']
  },
  {
    id: 'third-party-integration',
    title: 'ERP & Hardware Integrations',
    badge: 'Connectivity',
    description: 'Connect Kiaan software with existing SAP/Tally accounting, proprietary IoT sensors, weighbridges, custom payment gateways, or legacy internal databases.',
    timeline: 'Scope-Based Estimate',
    deliverables: ['Bi-directional sync workers', 'Webhook handlers', 'Failover logging queues', 'Full API documentation']
  },
  {
    id: 'white-labeling',
    title: 'Enterprise White-Labeling',
    badge: 'Brand Sovereignty',
    description: 'Deploy Kiaan software under your own corporate branding, custom domain names, specific color palettes, and dedicated mobile application builds.',
    timeline: 'Scope-Based Estimate',
    deliverables: ['Custom design tokens applied', 'Branded email templates', 'Custom favicon & splash screens', 'Signed mobile APK builds']
  },
  {
    id: 'dedicated-support',
    title: 'Dedicated Engineering SLA',
    badge: 'Mission Critical',
    description: 'For operations where downtime is not an option. Includes dedicated Slack/WhatsApp channels, priority issue response, and guaranteed upgrade assistance.',
    timeline: 'Annual Retainer',
    deliverables: ['Direct engineer access', 'Periodic security reviews', 'Automated backup validation', 'Priority patch backports']
  }
];

export const FAQS = [
  {
    q: 'Can we host the purchased software on our own AWS, GCP, or on-premise servers?',
    a: 'Yes, absolutely. All Kiaan software is architected for sovereign self-hosting. You can deploy packages to standard Ubuntu/Debian Linux virtual machines, Docker containers, or any cloud environment of your choice (AWS, GCP, DigitalOcean, Azure). Your database and business records remain strictly under your control.'
  },
  {
    q: 'How does domain-based license activation work if our domain or server changes?',
    a: 'Each license is bound to an authorized domain via our centralized License Cloud. If your company rebrands or migrates servers, you can initiate a Domain Transfer request directly inside your Customer Portal. Once verified, the old domain is cleanly released and your new domain is issued an updated signed token.'
  },
  {
    q: 'Is complete source code provided with the software packages?',
    a: 'We offer distinct licensing tiers: Standard Enterprise Deployments provide clean, production-ready build packages with configuration endpoints. For organizations requiring deep customization, we offer Developer Source Tiers with full, unobfuscated React frontend and Node.js backend codebases.'
  },
  {
    q: 'What happens if our production server loses internet connection to the License Cloud?',
    a: 'Our licensing architecture features an intelligent offline grace period policy. Once a license token is cryptographically signed and stored locally on your server, your application remains fully functional even during prolonged internet outages. Periodic re-verification is handled quietly in the background without user disruption.'
  },
  {
    q: 'How are software updates and security patches delivered?',
    a: 'When an update is released, you receive an automated notification in your Customer Portal. You can review detailed changelogs and release notes, and download the new verified release archive. Automated database migration scripts are included with every minor and major version bump.'
  },
  {
    q: 'Can Kiaan Technology customize features specifically for our business workflows?',
    a: 'Yes. Kiaan Technology provides direct bespoke engineering services. Because our in-house engineering team authored the complete platform architecture, we can adapt, extend, or build custom modules tailored exactly to your unique operational requirements.'
  },
  {
    q: 'Are there any recurring monthly subscription fees or per-user seat limits?',
    a: 'No. Unlike SaaS platforms that charge monthly per-user fees, all Kiaan Marketplace software is sold under a one-time perpetual license. You get unlimited internal users, administrative seats, and operational transactions with zero recurring subscription pressure.'
  },
  {
    q: 'How can we evaluate software and test features before purchasing?',
    a: 'Every software product in our catalog features an interactive live demo sandbox. You can log in using pre-configured Super Admin, Staff, or Customer accounts to test real workflows, inspect technical architecture documents, and browse full screenshot galleries directly from the marketplace.'
  }
];

export const DEFAULT_HERO_CONFIG = {
  titlePrefix: 'Production-Ready Business Software, ',
  titleHighlight: 'Built to Deploy & Scale',
  searchPlaceholder: 'Search software (e.g. ERP, CRM, Payroll, Invoicing, Inventory)...'
};

export const DEFAULT_LICENSES = [
  {
    id: 'LIC-9011',
    key: 'KT-ERP-7821-X99',
    product: 'KiaanERP Enterprise',
    productId: 'kiaan-erp-enterprise',
    clientName: 'Sharma Logistics Pvt Ltd',
    domain: 'erp.sharmalogistics.in',
    status: 'Active',
    licenseType: 'Single Domain Perpetual',
    issuedDate: '2026-09-15',
    validUntil: 'March 2027',
    supportTier: 'Priority Business'
  },
  {
    id: 'LIC-9012',
    key: 'KT-REC-5542-P81',
    product: 'RecruitFlow Pro – Complete Recruitment SaaS Platform',
    productId: 'recruitflow-pro-saas',
    clientName: 'Apex Staffing Solutions',
    domain: 'jobs.apexstaffing.co',
    status: 'Active',
    licenseType: 'SaaS Platform License',
    issuedDate: '2026-09-20',
    validUntil: 'September 2027',
    supportTier: 'Enterprise SLA'
  },
  {
    id: 'LIC-9013',
    key: 'KT-CRM-2290-K14',
    product: 'Kiaan Pulse CRM',
    productId: 'kiaan-pulse-crm',
    clientName: 'TechInfra Global',
    domain: 'crm.techinfra.org',
    status: 'Active',
    licenseType: 'Multi-Branch Perpetual',
    issuedDate: '2026-09-25',
    validUntil: 'October 2027',
    supportTier: 'Standard Support'
  }
];
