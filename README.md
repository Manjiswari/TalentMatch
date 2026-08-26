# TalentMatch — AI Resume Screening System

TalentMatch is an AI-powered resume screening application that helps recruiters analyze resumes against job descriptions and identify suitable candidates faster.

The application uses **Google Gemini AI** to extract structured information from resumes and job descriptions and to evaluate candidate-job compatibility.

## 🎥 Project Demo

Watch the complete project demo:

[▶️ TalentMatch — AI Resume Screening Demo](https://drive.google.com/file/d/1cxxFCt0JoZJD_Q_D3D693WtsTX0RdH0x/view?usp=sharing)

---

## 🚀 Features

### 📄 Resume Management

* Upload multiple resumes.
* Supports PDF and TXT resume files.
* AI extracts structured candidate information.
* View and edit extracted resume information.
* Delete resumes when no longer required.

### 💼 Job Description Analysis

* Paste a job description into the application.
* Gemini AI analyzes and converts it into structured information.
* Extracts:

  * Job title
  * Company
  * Location
  * Experience requirements
  * Required skills
  * Preferred skills
  * Qualifications
  * Responsibilities
  * Education
  * Certifications
  * Soft skills
  * Keywords
* View and edit analyzed job descriptions.

### 🤖 AI Resume Screening

* Select a resume and a job description.
* Gemini AI evaluates the candidate against the job requirements.
* Automatically generates a **match score from 1–10**.
* Generates an AI explanation describing:

  * Matching skills
  * Relevant experience
  * Missing requirements
  * Overall suitability
* Screen multiple unscreened resumes for a selected job description.

### 📊 Dashboard

The dashboard provides an overview of:

* Total resumes
* Total job descriptions
* AI screenings completed
* Average candidate match score

---

## 🧠 How AI Screening Works

The screening process follows these steps:

```text
Resume
   ↓
AI Resume Parsing
   ↓
Structured Candidate Data
   ↓
             ┌─────────────────┐
Job Description → AI Analysis │
             └─────────────────┘
                    ↓
             AI Resume Screening
                    ↓
             Match Score (1–10)
                    +
             Evaluation Summary
```

The AI considers:

* Required technical skills
* Preferred technical skills
* Work experience
* Education
* Qualifications
* Certifications
* Responsibilities
* Relevant projects
* Overall suitability

The evaluation is based only on the information provided in the resume and job description.

---

## 🛠️ Tech Stack

### Frontend

* React
* Vite
* Tailwind CSS
* React Router

### Backend

* Node.js
* Express.js
* REST APIs

### AI

* Google Gemini API
* Structured JSON responses
* AI-powered resume parsing
* AI-powered job description analysis
* AI-powered candidate screening

### Database

* SQL database
* Structured resume, job description, and screening records

---

## 📁 Project Structure

```text
Talent-Match/
│
├── backend/
│   ├── controllers/
│   ├── models/
│   ├── routes/
│   └── ...
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── App.jsx
│   │   └── ...
│   └── ...
│
├── README.md
└── ...
```

---

## 🔄 Application Workflow

### 1. Upload Resume

The recruiter uploads one or more candidate resumes.

TalentMatch sends the resume information to Gemini AI and converts the unstructured resume into structured candidate data.

### 2. Add Job Description

The recruiter pastes a job description.

Gemini AI analyzes the job description and extracts the important requirements and skills.

### 3. Run AI Screening

The recruiter selects:

```text
Resume + Job Description
```

TalentMatch sends both structured datasets to Gemini AI.

### 4. AI Evaluation

Gemini evaluates the candidate based on the job requirements and generates:

```text
Match Score: 1–10

Evaluation Summary:
- Strong matching skills
- Relevant experience
- Missing requirements
- Overall suitability
```

### 5. Compare Candidates

Multiple candidates can be screened against the same job description and the results can be sorted by their match score.

---

## 🔐 AI Evaluation

TalentMatch instructs the AI to:

* Base evaluations only on the provided information.
* Avoid inventing candidate experience or skills.
* Give greater importance to required skills and qualifications.
* Consider preferred skills as secondary factors.
* Provide a concise explanation for the generated score.

### Score Interpretation

| Score | Match       |
| ----- | ----------- |
| 1–2   | Very Poor   |
| 3–4   | Poor        |
| 5–6   | Moderate    |
| 7–8   | Good        |
| 9     | Very Strong |
| 10    | Excellent   |

---

## ⚙️ Installation

### Prerequisites

Make sure you have installed:

* Node.js
* npm
* A database used by the backend
* Google Gemini API key

### Clone the Repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
cd Talent-Match
```

### Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file and configure the required environment variables.

Example:

```env
GEMINI_API_KEY=your_gemini_api_key
```

Start the backend:

```bash
npm run dev
```

### Frontend Setup

Open another terminal:

```bash
cd frontend
npm install
```

Create/configure the frontend environment variables if required.

Example:

```env
VITE_BACKEND_URL=http://localhost:3000
```

Start the frontend:

```bash
npm run dev
```

Open the local URL shown by Vite in your browser.

---

## 📌 Main Modules

| Module              | Purpose                                           |
| ------------------- | ------------------------------------------------- |
| Dashboard           | View overall screening statistics                 |
| Resume Library      | Upload and manage resumes                         |
| Job Descriptions    | Create and manage job descriptions                |
| Screening Workspace | Run AI-powered candidate screening                |
| Screening Results   | Compare candidate match scores and AI evaluations |

---

## 🎯 Project Goal

The goal of TalentMatch is to reduce the manual effort involved in resume screening by using AI to understand resumes and job descriptions and provide structured candidate evaluations.

Instead of manually reviewing every resume against every requirement, recruiters can use TalentMatch to quickly identify candidates who are the strongest matches for a particular role.

---

## 👩‍💻 Author

**Manjiswari J**

B.Tech — Computer Science and Engineering (AI & ML)

VIT-AP University

---

## 📄 License

This project is intended for educational and demonstration purposes.
