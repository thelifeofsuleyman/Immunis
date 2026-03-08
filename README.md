![alt text](image.png)


# Project Immunis: Phishing Awareness Simulator

## 🎓 Overview
**Project Immunis** is a custom-built, authorized phishing awareness simulator developed for the **French-Azerbaijani University (UFAZ)**. This project serves as a senior full-stack development and security engineering exercise to educate students on identifying and reporting phishing attempts in a safe, controlled environment.

The simulator mimics a "Security Update" for the UFAZ Moodle/Student Portal, providing a realistic but harmless experience that culminates in an educational "reveal" page.

---

## 🚀 Features

### 1. The Lure (Phishing Portal)
A pixel-perfect recreation of a University SSO login page using UFAZ's brand colors:
- **Primary Navy:** `#002D62`
- **Accent Red:** `#ED1C24`
- **High-Pressure Notice:** A mandatory system upgrade alert designed to trigger a quick, unthinking response.

### 2. Ethical Backend Logic
Security and privacy are paramount. The backend is designed with the following constraints:
- **Zero Password Storage:** The system checks if the password field is filled but **immediately discards the content**.
- **Metadata Logging:** Only non-sensitive data is logged to `results.json`:
  - `timestamp`: When the interaction occurred.
  - `user_agent`: The device and browser used.
  - `action_type`: Whether the user just clicked the link or submitted the form.

### 3. Educational Reveal Page
Once a student "logs in," they are redirected to a comprehensive awareness page:
- **Spot the Phish:** An interactive breakdown of the red flags present in the lure.
- **Reporting Mechanism:** Encourages the correct behavior of reporting suspicious activity to UFAZ IT.

---

## 🚩 The "Red Flags" (Learning Points)
The simulator intentionally includes three subtle flaws that students are taught to identify:
1.  **The Typo:** The footer contains a spelling error: *"French-Azerbaijani Univesrity"*.
2.  **Encryption Warning:** A simulated UI notice warns that the connection is "not encrypted (HTTP)", despite being a login portal.
3.  **Suspicious URL:** The form action points to an unusual path (`/auth/login-secure-v2`) rather than the standard university endpoint.

---

## 🛠️ Tech Stack
- **Frontend:** React 19, Tailwind CSS, Lucide React (Icons), Motion (Animations).
- **Backend:** Node.js with Express.
- **Build Tool:** Vite.
- **Runtime:** tsx (TypeScript Execution).

---

## 📦 Setup & Installation

### Prerequisites
- Node.js (v18 or higher)
- npm

### Installation
1. Clone the repository or extract the project files.
2. Install dependencies:
   ```bash
   npm install
   ```

### Running the Simulator
To start the full-stack application (Express server + Vite middleware):
```bash
npm run dev
```
The application will be available at `http://localhost:3000`.

---

## 📧 Email Lure Templates
The project includes templates for the simulated rollout in both English and Azerbaijani.

### English
**Subject:** [Urgent] Mandatory UFAZ Security Synchronization Required
> Dear {{student_name}},
> Our records indicate that your student account has not yet been synchronized with the new UFAZ Security Protocol. To prevent loss of access to Moodle and Office 365, you must re-authenticate immediately.

### Azerbaijani
**Mövzu:** [Təcili] UFAZ Təhlükəsizlik Sinxronizasiyası Tələb Olunur
> Hörmətli {{student_name}},
> Qeydlərimiz göstərir ki, tələbə hesabınız hələ yeni UFAZ Təhlükəsizlik Protokolu ilə sinxronlaşdırılmayıb. Moodle və Office 365-ə girişin dayandırılmaması üçün dərhal məlumatlarınızı təsdiqləməlisiniz.

---

## ⚖️ Ethical Disclaimer
This tool is for **educational purposes only**. It must only be used with explicit authorization from university administration and in compliance with local data privacy laws. No actual credentials are ever captured or stored by this software.

**Lead Architect:** Suleyman Shafizada  
**Project:** Project Immunis (Group Epstein)
