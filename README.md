# EZ - Accounts Payable - API Documentation

React-based API documentation portal matching the provided design: dark theme, left sidebar navigation, main content area, and right-hand code examples panel.

## Setup

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Build

```bash
npm run build
npm run preview
```

## Structure

- **Header** – Logo / title
- **Sidebar** – Search + navigation (Overview, Authentication, PO Master Upload, Quick Start, Understanding Results, Configuration, Troubleshooting)
- **Main content** – Documentation text with red-highlighted operation names and tables
- **Code panel** – Request/response examples (POST URL, headers, body, response) for the selected section

Content is sourced from *EZ - ACCOUNTS PAYABLE - API DOCUMENTATION.pdf* (GetToken, POMasterUpload, ap_decision_agent, configuration, troubleshooting, error codes).

## Push to GitHub

```bash
git init
git add .
git commit -m "Initial commit: EZ AP API documentation"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git
git push -u origin main
```
