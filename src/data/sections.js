const BASE_URL = 'https://demo.ezofis.com'

export const sections = [
  {
    id: 'overview',
    title: 'API Overview',
    subtitle: 'Accounts Payable API – Prototype',
    paragraphs: [
      'The EZ Accounts Payable API allows an application to validate invoices against Purchase Orders (POs) and facilitates automated interaction between ERP systems and the EZOFIS platform for invoice processing and approval workflows.',
      'The AP Agent (Accounts Payable Decision Agent) is an intelligent automation system designed to validate invoices against Purchase Orders using AI-powered matching algorithms. The agent automatically extracts invoice data, matches it against PO records, performs field-level comparisons, and makes approval decisions based on configurable thresholds.',
      'The API is RESTful and accepts JSON for requests and responses. All operations require authentication via a bearer token obtained from the GetToken endpoint. The platform supports PO Master Upload (Excel or base64), invoice submission, and decision outcomes such as APPROVED, PARTIALLY APPROVED, or REJECTED with detailed match scores and reasoning.',
    ],
    bullets: [
      { label: 'Intelligent Invoice Processing:', text: ' Extracts structured data from invoices using OCR and AI. Supports PDF and image inputs; normalizes vendor, amounts, line items, and payment terms for downstream validation.' },
      { label: 'PO Matching:', text: ' Automatically matches invoices to the most relevant Purchase Orders in the PO Master. Uses configurable field weights (vendor, PO number, currency, total due, line items) to compute a match score.' },
      { label: 'Field-Level Validation:', text: ' Compares header fields and line items with configurable weights. Returns side-by-side field matching and line-item matching in the response debug section for audit and review.' },
      { label: 'Decision Making:', text: ' Provides APPROVED (score > threshold), PARTIALLY APPROVED (within tolerance), or REJECTED decisions. Thresholds are configurable per request (e.g. approveThreshold, partialThreshold).' },
      { label: 'Back Order Detection:', text: ' Identifies partial shipments and outstanding quantities so that follow-up actions can be triggered for back orders or incomplete deliveries.' },
      { label: 'Payment Terms Extraction:', text: ' Parses and normalizes payment terms from invoices so that terms can be validated or synced with PO or contract data.' },
      { label: 'Supplier Validation:', text: ' Validates supplier information against PO records to ensure the invoice vendor matches the PO vendor and to reduce errors or fraud.' },
    ],
    code: null,
  },
  {
    id: 'gettoken',
    title: 'Authentication',
    subtitle: 'GetToken',
    paragraphs: [
      'Token-Based Authentication for EZOFIS External APIs. Before invoking any EZOFIS External APIs, a secure authentication token must be generated and validated. This token is required for all API requests related to the PO Master Upload and invoice validation processes.',
      'The token\'s validity period (expiry date and time) is configurable based on the customer\'s security and compliance policies. Once expired, a new token must be generated to continue API access.',
    ],
    code: {
      method: 'POST',
      url: `${BASE_URL}/api/GetToken`,
      headers: [
        'Content-Type: application/json',
      ],
      bodyLabel: 'REQUEST BODY',
      body: {
        email: 'string',
        password: 'string',
      },
      responseLabel: 'AUTHENTICATION RESPONSE',
      response: {
        access_token: 'eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9...',
        token_type: 'Bearer',
        expires_in: 86400,
        scope: 'api',
      },
    },
  },
  {
    id: 'pomaster',
    title: 'PO Master Upload',
    subtitle: 'POST /api/POMasterUpload',
    paragraphs: [
      'Purchase Order (PO) data from ERP systems through Excel upload, direct API integration, or database connectivity. It normalizes and stores PO data as a centralized knowledge source and applies an AI-based approach to intelligently compare received invoices against PO details at both header and line-item levels.',
      'It validates quantities, pricing, taxes, vendor information, and item descriptions, providing explainable match results, confidence scores, and audit-ready outputs.',
    ],
    bullets: [
      { label: 'PO Master Upload:', text: ' Accepts Excel (base64) to load PO master data.' },
    ],
    code: {
      method: 'POST',
      url: `${BASE_URL}/api/POMasterUpload`,
      headers: [
        'Content-Type: application/json',
        'Authorization: Bearer <token>',
      ],
      bodyLabel: 'REQUEST BODY',
      body: {
        masterFormExcelBase64: '<BASE64_OF_POMASTER_FORM_EXCEL_XLSX>',
      },
      responseLabel: 'RESPONSE',
      response: 'Uploaded Successfully',
    },
  },
  {
    id: 'quickstart',
    title: 'Quick Start',
    subtitle: 'AP Decision Agent – POST /api/ap_decision_agent',
    paragraphs: [
      'Main URL: https://demo.ezofis.com/',
      'Function: /api/ap_decision_agent',
      'Send the invoice document as base64 (PDF or image), optional thresholds, and field weights. The agent returns decision, score, reason, and debug comparison data.',
    ],
    code: {
      method: 'POST',
      url: `${BASE_URL}/api/ap_decision_agent`,
      headers: [
        'Content-Type: application/json',
        'Authorization: Bearer <token>',
      ],
      bodyLabel: 'REQUEST BODY',
      body: {
        invoiceDocumentBase64: '<BASE64_OF_INVOICE_PDF_OR_IMAGE>',
        approveThreshold: 85,
        partialThreshold: 60,
        tovalidatefields: [
          { invoice_field: 'vendor', weight: 20 },
          { invoice_field: 'po_number', weight: 30 },
          { invoice_field: 'currency', weight: 10 },
          { invoice_field: 'total_due', weight: 30 },
          { invoice_field: 'line_items', weight: 10 },
        ],
      },
      responseLabel: 'RESPONSE',
      response: {
        decision: 'APPROVED',
        score: 95.5,
        reason: 'Invoice approved with a matching score of 95.5%. Vendor and PO were successfully identified. All key header fields align within tolerance, and 2/2 line items matched perfectly.',
        debug: {
          'Side-by-side Field Matching': [],
          'Side-by-side Line Item matching': [],
        },
        po_row: {
          'PO Number': 'PO-12345',
          Vendor: 'ABC Suppliers Inc.',
          Currency: 'USD',
          'Total Amount': 125000.0,
        },
      },
    },
  },
  {
    id: 'results',
    title: 'Understanding the Results',
    subtitle: 'Decision types and score ranges',
    paragraphs: [
      'AP Agent evaluates each received invoice against the corresponding Purchase Order (PO) using a scoring-based validation mechanism. Based on the calculated match score, the invoice is automatically classified into a predefined decision category.',
      'Each decision is accompanied by a structured response containing the final decision, match score, human-readable reasoning, detailed comparison data, and the matched PO reference.',
    ],
    subsections: [
      {
        heading: 'Result determination',
        bullets: [
          'Success: All required data extracted, matching PO found, line items and total match, vendor matches, not a duplicate.',
          'Not Matching: PO found but discrepancies (e.g. wrong line items, total, or vendor).',
          'Duplicates: Same invoice number, vendor, and total amount already processed.',
          'OCR Extraction Failure: OCR failed or extracted data incomplete/inaccurate.',
          'PO Not Found: No matching PO in the PO Master.',
        ],
      },
      {
        heading: 'Decision types',
        table: {
          headers: ['Decision Type', 'Score Range', 'Description'],
          rows: [
            ['APPROVED', '> 90', 'Invoice fully matches the PO with no material discrepancies and is ready for payment.'],
            ['PARTIALLY APPROVED', '60 – 90', 'Invoice has minor variances within acceptable tolerance limits and requires manual review or approval.'],
            ['REJECTED', '< 60', 'Invoice contains significant mismatches against the PO and requires investigation or correction.'],
          ],
        },
      },
    ],
    code: null,
  },
  {
    id: 'configuration',
    title: 'Configuration Options',
    subtitle: 'Field weights and thresholds',
    paragraphs: [
      'Field weights must total 100. Thresholds (optional) set the minimum score for APPROVED and PARTIALLY APPROVED.',
    ],
    subsections: [
      {
        heading: 'Field weights (must total 100)',
        bullets: [
          'vendor – weight 20',
          'po_number – weight 30',
          'currency – weight 10',
          'total_due – weight 30',
          'line_items – weight 10',
        ],
      },
      {
        heading: 'Threshold settings (optional)',
        bullets: [
          'approvedthreshold: 90 — Minimum score for APPROVED',
          'partialthreshold: 60 — Minimum score for PARTIALLY APPROVED',
        ],
      },
    ],
    code: {
      method: null,
      url: null,
      bodyLabel: 'EXAMPLE CONFIG',
      body: {
        tovalidatefields: [
          { invoice_field: 'vendor', weight: 20 },
          { invoice_field: 'po_number', weight: 30 },
          { invoice_field: 'currency', weight: 10 },
          { invoice_field: 'total_due', weight: 30 },
          { invoice_field: 'line_items', weight: 10 },
        ],
        approvedthreshold: 90,
        partialthreshold: 60,
      },
      responseLabel: null,
      response: null,
    },
  },
  {
    id: 'troubleshooting',
    title: 'Troubleshooting',
    subtitle: 'Common errors and fixes',
    paragraphs: [],
    subsections: [
      {
        heading: 'Errors and fixes',
        bullets: [
          'Error: "Total of weights is 95, must be exactly 100" — Adjust weights so they sum to exactly 100.',
          'Error: "No PO data found" — Ensure the PO exists in the system with matching PO number.',
          'Low Score (< 60) — Check vendor name, PO number, and amounts; review the debug section for field-level mismatches.',
        ],
      },
      {
        heading: 'Error codes',
        table: {
          headers: ['Code', 'Meaning'],
          rows: [
            ['200', 'OK'],
            ['400', 'Bad Request (e.g. invalid input)'],
            ['401', 'Unauthorized (user details mismatched)'],
            ['404', 'Not Found'],
            ['406', 'Not Acceptable'],
            ['500', 'Internal Server Error'],
          ],
        },
      },
    ],
    code: null,
  },
]
