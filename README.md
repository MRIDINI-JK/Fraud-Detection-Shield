CyberShield India — Fraud Detection & Awareness Platform

An AI-powered, India-focused cybersecurity suite tackling Malicious URLs, Phone Scams, UPI Fraud, and Aadhaar Deepfake KYC threats in real-time.


Table of Contents

Overview
Modules
Architecture
Tech Stack
Getting Started
API Reference
Folder Structure
Contributing
License


Overview
CyberShield India is a modular fraud detection platform designed around the most pressing cyber threats faced by Indian citizens and institutions. It provides real-time detection, user warnings, and AI-powered analysis across four core threat vectors.

Modules
1. Malicious URL Detector (keep as-is)
Identifies phishing, malware, and scam URLs using threat intelligence feeds and ML classifiers.

Real-time URL scanning via VirusTotal / Google Safe Browsing API
Homoglyph and lookalike domain detection
Blocklist management with community reporting
Browser extension and API endpoint support


2. Phone Scams / Digital Arrest Detector (hero module)
Detects and alerts users about phone-based scams including the increasingly prevalent "Digital Arrest" scam where fraudsters impersonate CBI, ED, or Police officers.

Call metadata analysis (caller ID spoofing detection)
AI voice pattern analysis for impersonation cues
Crowd-sourced scam number database (TRAI-linked)
Real-time push alerts when a known scam number calls
Awareness bot with Digital Arrest scenario simulations
Integration with DoT's Sanchar Saathi / TAFCOP portal


3. UPI Fraud Real-Time Warnings (replace/revamp)
Replaces the existing UPI fraud module with a next-gen real-time transaction risk engine.

Transaction anomaly scoring (amount, time, frequency, location)
Merchant/payee reputation lookup
Behavioral biometrics baseline per user
Real-time warning overlay for UPI apps via Android Accessibility Service
Integration with NPCI fraud API and RBI guidelines
SMS-based alert fallback for feature phone users


4. Aadhaar Deepfake KYC Checker (bonus module)
Detects AI-generated or manipulated Aadhaar card images submitted during KYC processes.

CNN-based deepfake detection on Aadhaar card images
Metadata forensics (EXIF analysis, compression artifacts)
Font and layout integrity verification against UIDAI templates
Face liveness detection to prevent photo-based spoofing
UIDAI Verify API cross-check (masked Aadhaar support)
Enterprise API for banks, NBFCs, and fintech onboarding flows


Architecture
+------------------------------------------------------------------+
|                        CyberShield India                         |
|                     API Gateway / Orchestrator                   |
+----------+--------------+--------------+------------------------+
           |              |              |              |
  +--------+-----+ +------+-----+ +------+-----+ +------+---------+
  | URL Scanner  | |Phone Scam  | |UPI Fraud   | |Aadhaar KYC     |
  |   Module     | | Detector   | |  Engine    | |Deepfake Check  |
  +--------+-----+ +------+-----+ +------+-----+ +------+---------+
           |              |              |              |
  +--------+--------------+--------------+--------------+----------+
  |                     Shared Services Layer                       |
  |  +-------------+  +--------------+  +---------------------+   |
  |  | ML Models   |  | Threat Intel |  | User Alert Engine   |   |
  |  | (FastAPI)   |  |   Database   |  | (Push/SMS/Email)    |   |
  |  +-------------+  +--------------+  +---------------------+   |
  |                     Apache Kafka                               |
  +-------+--------------+--------------+-------------------------+
          |              |              |
  +-------+------+ +-----+------+ +-----+------+
  | VirusTotal   | | TRAI/DoT   | | NPCI/UPI   |
  | Google SB    | | Sanchar    | | APIs       |
  | URLScan.io   | | Saathi     | |            |
  +--------------+ +------------+ +------------+

Tech Stack
LayerTechnologyBackend APIPython (FastAPI), Node.js (Express)ML/AI ModelsPyTorch, TensorFlow, Scikit-learn, HuggingFaceDeepfake EngineOpenCV, EfficientNet, FaceForensics++ datasetDatabasePostgreSQL (structured), Redis (real-time cache)Message QueueApache Kafka (real-time transaction events)Frontend/DashboardReact.js, Tailwind CSSMobileReact Native (Android-first for UPI integration)CloudAWS / GCP (India region — ap-south-1)External APIsVirusTotal, Google Safe Browsing, UIDAI, NPCI, TRAIAuthJWT + OTP (Aadhaar OTP for KYC module)DevOpsDocker, Kubernetes, GitHub Actions CI/CD

Getting Started
Prerequisites

Python 3.10+
Node.js 18+
Docker and Docker Compose
PostgreSQL 15+
Redis 7+