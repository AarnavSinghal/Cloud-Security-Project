# Secure Medical Report Portal (Cloud Security Project)

A cloud-based medical report portal where doctors can securely upload patient reports and patients can download them using temporary signed links.

This project demonstrates important cloud security concepts such as role-based access control, secure cloud storage, temporary signed URLs, and protected file access.

---

## Features

* Doctor login and dashboard
* Patient login and dashboard
* Role-based access control
* Secure file upload to cloud storage
* Temporary signed download links
* QR code-based report sharing
* File validation (type and size restrictions)
* Link expiration for secure access

---

## Technology Stack

**Frontend**

* HTML
* CSS
* JavaScript

**Cloud Storage**

* Supabase Storage

**Security Concepts Demonstrated**

* Role-based access control
* Temporary signed URLs
* Secure file validation
* Private cloud storage buckets

---

## Project Structure

```
login.html       → Login page

doctor.html      → Doctor dashboard (upload reports)

patient.html     → Patient dashboard (download reports)

script.js        → Application logic and cloud integration

style.css        → UI styling
```

---

## Setup Instructions

1. Create a Supabase project.

2. Create a storage bucket (example name: `Secure-files`).

3. Replace the placeholders in `script.js`:

```javascript
const supabaseUrl = "INSERT_YOUR_SUPABASE_URL"
const supabaseKey = "INSERT_YOUR_SUPABASE_ANON_KEY"
```

4. Open `login.html` in your browser.

---

## Demo Credentials

**Doctor Login**

```
username: doctor1
password: doctor123
```

**Patient Login**

```
username: patient1
password: patient123
```

---

## Security Features

* Private cloud storage bucket
* Signed URLs with expiration
* File type restrictions
* File size validation
* Role-based dashboard access
* Session protection using localStorage

---

## Future Improvements

* Patient-specific report folders
* Backend authentication
* Audit logging for uploads/downloads
* Multi-factor authentication
* Deployment to cloud hosting

---

## Contributors

* Himanshu Khobragade

---

## Project Type

Cloud Security / Web Security Demonstration
