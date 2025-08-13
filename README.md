# Further – Technical Integration Support Challenge 2025

This repository contains my completed take-home exercise for the Further Integration Specialist role.

---

## **Project Overview**

The project implements all five tasks outlined in the challenge:

### **Task 1 – Form + GTM + GA4 Conversion**
- Built a local HTML form that collects:
  - First Name
  - Last Name
  - Email
  - Phone Number
- On submission:
  - Sends an event to Google Tag Manager.
  - GTM forwards the event to Google Analytics.
  - A GA4 goal/conversion is configured to track form completions.

### **Task 2 – Push to Zapier + Validation + Further API**
- The form also sends data to a Zapier webhook.
- In Zapier:
  - A Code by Zapier step validates email and phone number formats.
  - If valid:
    - Makes a direct API request to Further (per provided API key & community ID).
    - Confirms success response: `{ "success": "Created new Lead" }`
  - If invalid:
    - Adds the submission to a Google Sheet for review.

### **Task 3 – Deduplication Logic**
- Implemented logic in Zapier to detect if a phone number already exists from a prior lead.
- If a duplicate is found:
  - No new lead is created.
  - An email notification is sent to indicate a revisited form submission.

### **Task 4 – Styling & UX**
- Used HTML, CSS, and JavaScript to create a clean, minimal, and user-friendly design.
- Responsive layout with clear visual feedback after form submission.

### **Task 5 – SQL Queries**
The SQL queries and results for Task 5 are documented in [FURTHER-Task5-DylanAhearn.pdf](FURTHER-Task5-DylanAhearn.pdf).
- Implemented six SQL queries against the provided schema, covering:
  1. Author + book listings (with nulls if no books).
  2. USA authors.
  3. Authors with books, ordered by number of books.
  4. Count of books from USA authors.
  5. Books with discounts between 20% and 30%.
  6. Cheapest book per author (or -1 if none).
- Screenshots of query results are included in the submission PDF.

## **Implementation Notes**
- All features were implemented and tested locally with a working Google Tag Manager and Google Analytics 4 setup.
- Zapier automation was verified to validate inputs, push valid leads to Further, and log invalid leads to Google Sheets.
- Deduplication logic tested with repeated form submissions using the same phone number.
- SQL queries were written and tested using the provided schema in DB Browser SQLite.

---

## **Security Note**
For demonstration purposes in this take-home assignment, the Zapier webhook URL is **hard-coded** in `script.js`.  
In a production environment, this would be stored securely in an environment variable or moved to a backend endpoint to prevent public exposure.
