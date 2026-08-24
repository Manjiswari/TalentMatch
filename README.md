# TalentLens

AI-powered resume screening and job matching system that helps recruiters analyze resumes, structure job descriptions, and evaluate candidates using Google Gemini AI.

## Overview

TalentLens is an AI-based recruitment application designed to simplify the initial candidate screening process.

The application allows recruiters to:

- Upload resumes in PDF format.
- Extract candidate information using AI.
- Convert unstructured resumes into structured candidate profiles.
- Enter job descriptions and convert them into structured job requirements.
- Store resumes and job descriptions in PostgreSQL.
- Compare candidates with job requirements using AI.
- Generate a candidate score out of 10.
- Provide an explanation for the screening score.
- View, edit, and delete resumes and job descriptions.

## Features

### Resume Management

- Upload one or multiple resumes.
- Extract text from PDF resumes.
- Identify whether the uploaded document is actually a resume.
- Extract:
  - Candidate name
  - Email
  - Phone
  - Location
  - Summary
  - Skills
  - Education
  - Experience
  - Projects
  - Certifications
  - Achievements
  - Links
- Store structured resume information in PostgreSQL.
- View and edit resume information.
- Delete resumes.

### Job Description Management

- Enter a job description.
- Use Google Gemini to analyze the job description.
- Extract:
  - Job title
  - Company
  - Location
  - Employment type
  - Work mode
  - Experience requirements
  - Salary
  - Responsibilities
  - Required skills
  - Preferred skills
  - Qualifications
  - Education
  - Certifications
  - Soft skills
  - Benefits
  - Keywords
- Store structured job descriptions in PostgreSQL.
- View, edit, and delete job descriptions.

### AI Resume Screening

TalentLens compares a candidate's resume with a selected job description using Google Gemini.

The system generates:

- Candidate score out of 10.
- Explanation for the score.
- Matching skills.
- Missing or weak skills.
- Overall suitability for the role.

## Application Workflow

```text
Resume Upload
      ↓
PDF Text Extraction
      ↓
Google Gemini AI
      ↓
Structured Resume
      ↓
PostgreSQL
      ↓
Job Description
      ↓
Google Gemini AI
      ↓
Structured Job Requirements
      ↓
PostgreSQL
      ↓
AI Screening
      ↓
Resume + Job Description
      ↓
Google Gemini AI
      ↓
Candidate Score + Reason