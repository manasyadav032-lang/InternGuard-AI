# 🛡️ InternGuard-AI

### Apply Smart. Stay Safe.

An AI-powered internship scam detection and company verification platform designed to help students and job seekers identify suspicious internship offers, evaluate potential risks, and make informed career decisions.

![React](https://img.shields.io/badge/React-Frontend-61DAFB)
![Node.js](https://img.shields.io/badge/Node.js-Backend-339933)
![Express.js](https://img.shields.io/badge/Express.js-API-black)
![MongoDB](https://img.shields.io/badge/MongoDB-Database-47A248)
![Adaption AI](https://img.shields.io/badge/Adaption-AI-purple)
![Deployment](https://img.shields.io/badge/Deployment-Live-brightgreen)

## 🌐 Live Project

| Resource | Link |
|---|---|
| Live Website | [InternGuard-AI](https://intern-guard-ai.vercel.app) |
| Backend Health | [API Health Check](https://internguard-ai-backend.onrender.com/api/health) |
| Source Code | [GitHub Repository](https://github.com/manasyadav032-lang/InternGuard-AI) |

## 📌 Problem Statement

Students frequently encounter fraudulent internship offers through social media, emails, messaging platforms, and unofficial recruitment channels.

These offers may involve registration fees, fake company identities, unrealistic stipends, phishing attempts, or requests for sensitive information.

InternGuard-AI addresses this problem by combining AI-powered analysis, web-based research, and structured risk assessment in a single platform.

## 🚀 Key Features

- AI-powered internship offer analysis
- Company verification using web-based research
- Risk score generation from 0 to 100 when sufficient information is available
- Low, Medium, High, and Unknown risk classifications
- Scam indicators and red flag detection
- Evidence-based findings and source references
- Personalized safety recommendations
- Secure user registration and login
- JWT-based authentication
- Private analysis history
- Secure report deletion
- Interactive 3D cyber tunnel animation
- Animated AI scanning interface
- Responsive user interface

## 🛠️ Technology Stack

| Category | Technologies |
|---|---|
| Frontend | React.js, Vite, HTML5, CSS3, JavaScript |
| Backend | Node.js, Express.js |
| Database | MongoDB Atlas, Mongoose |
| Artificial Intelligence | Adaption AI, Qwen3.5-397B |
| Research | AI-powered Web Search |
| Authentication | JWT, bcryptjs |
| Security | Helmet, CORS, Express Rate Limit |
| Animations | Three.js, Framer Motion |
| Icons | Lucide React |
| API Communication | Axios |
| Routing | React Router |
| Version Control | Git, GitHub |
| Frontend Hosting | Vercel |
| Backend Hosting | Render |

## 🏗️ System Architecture

```text
                    USER
                      |
                      v
            React.js Frontend
                  Vercel
                      |
                 REST API
                      |
                      v
           Node.js + Express.js
                  Render
                      |
        +-------------+-------------+
        |             |             |
        v             v             v
   JWT Auth      Adaption AI    MongoDB Atlas
                      |
                      v
                 Web Search
                      |
                      v
              Risk Assessment
```

## 🧠 How It Works

1. The user creates an account and logs in.
2. The user submits internship offer details.
3. The backend validates the input and authentication token.
4. Adaption AI analyzes the internship offer.
5. Web search is used when relevant company information is available.
6. Potential scam indicators and available evidence are evaluated.
7. A structured risk assessment is generated.
8. The report is stored in MongoDB under the authenticated user's account.
9. The user can review or delete previous reports.

## 📊 Risk Classification

| Risk Score | Risk Level |
|---|---|
| 0–30 | Low Risk |
| Above 30 and below 70 | Medium Risk |
| 70–100 | High Risk |
| Insufficient information | Unknown |

Risk scores are indicative AI-generated assessments, not statistically calibrated fraud probabilities.

## 🔐 Security Features

- Password hashing using bcryptjs
- JWT authentication with token expiration
- Protected API endpoints
- User-specific report access
- Ownership-based report deletion
- Authentication and analysis rate limiting
- Request size and input validation
- Helmet security headers
- Environment-based CORS configuration
- Environment variable protection
- Restricted MongoDB network access
- Generic error responses to reduce sensitive information exposure
- Graceful server shutdown

## 📂 Project Structure

```text
InternGuard-AI/
│
├── client/
│   ├── src/
│   │   ├── components/
│   │   ├── context/
│   │   ├── pages/
│   │   ├── services/
│   │   ├── styles/
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── .env.example
│   ├── package.json
│   └── vercel.json
│
├── server/
│   ├── middleware/
│   │   └── authMiddleware.js
│   ├── models/
│   │   ├── User.js
│   │   └── Analysis.js
│   ├── routes/
│   │   └── auth.js
│   ├── services/
│   │   └── adaption.js
│   ├── .env.example
│   ├── index.js
│   └── package.json
│
├── .gitignore
└── README.md
```

## ⚙️ Local Installation

### Prerequisites

- Node.js 24.x
- npm
- Git
- MongoDB Atlas account
- Adaption AI API key

### 1. Clone the Repository

```bash
git clone https://github.com/manasyadav032-lang/InternGuard-AI.git
cd InternGuard-AI
```

### 2. Install Backend Dependencies

```bash
cd server
npm install
```

### 3. Configure Backend Environment

Create a `.env` file inside the `server` directory.

```env
PORT=5000
NODE_ENV=development
CLIENT_URL=http://localhost:5173
MONGODB_URI=your_mongodb_connection_string
ADAPTION_API_KEY=your_adaption_api_key
JWT_SECRET=your_secure_jwt_secret
TRUST_PROXY=0
```

Generate a secure JWT secret using:

```bash
node -e "console.log(require('crypto').randomBytes(64).toString('hex'))"
```

Ensure that the MongoDB database user has the required permissions and that your current IP address is authorized in MongoDB Atlas.

Never commit actual credentials or `.env` files to GitHub.

### 4. Start the Backend

```bash
npm start
```

Backend URL:

```text
http://localhost:5000
```

### 5. Install Frontend Dependencies

Open a separate terminal from the project root.

```bash
cd client
npm install
```

### 6. Configure Frontend Environment

Create a `.env` file inside the `client` directory.

```env
VITE_API_URL=http://localhost:5000/api
```

### 7. Start the Frontend

```bash
npm run dev
```

Frontend URL:

```text
http://localhost:5173
```

## 🔌 API Endpoints

| Method | Endpoint | Description | Authentication |
|---|---|---|---|
| GET | `/` | Backend status | No |
| GET | `/api/health` | Service and database health | No |
| POST | `/api/auth/register` | Register a user | No |
| POST | `/api/auth/login` | Authenticate a user | No |
| GET | `/api/auth/me` | Get user profile | Yes |
| POST | `/api/analyze` | Analyze internship offer | Yes |
| GET | `/api/history` | Retrieve private reports | Yes |
| DELETE | `/api/history/:id` | Delete an owned report | Yes |

Protected endpoints require an authorization header:

```http
Authorization: Bearer YOUR_JWT_TOKEN
```

### Example Analysis Request

```json
{
  "text": "A company is offering me an internship but asking for a registration fee of Rs 2000."
}
```

### Example Response Structure

```json
{
  "companyName": "Unknown",
  "riskScore": 95,
  "riskLevel": "High",
  "summary": "The requested registration fee is a significant warning sign.",
  "redFlags": [
    "Upfront registration fee"
  ],
  "verifiedFacts": [],
  "recommendations": [
    "Do not make payments before independent verification."
  ],
  "sources": []
}
```

The response above is illustrative. Actual AI-generated results may vary.

## ☁️ Deployment

| Component | Platform |
|---|---|
| Frontend | Vercel |
| Backend | Render |
| Database | MongoDB Atlas |
| Source Control | GitHub |

The frontend and backend are connected to the GitHub repository for automated deployments.

The frontend uses environment-based API configuration and Vercel SPA rewrites to support React Router navigation.

The backend uses production environment variables, dynamic port allocation, database connectivity checks, and restricted CORS configuration.

Free-tier hosting may introduce cold-start delays.

## 🧪 Testing

The following core workflows have been tested during development and live deployment:

- User registration
- User login
- JWT authentication
- AI internship analysis
- Report storage and retrieval
- Report deletion
- Cross-user deletion protection during local testing
- Backend health checks
- MongoDB connectivity
- Production frontend and backend integration
- React Router direct navigation and refresh

Comprehensive security auditing, automated test coverage, and cross-device compatibility testing remain areas for improvement.

## 🔮 Future Improvements

- Email and document-based internship analysis
- Screenshot and PDF upload support
- Suspicious recruitment domain detection
- Community-driven scam reporting
- Browser extension for internship verification
- Multilingual support
- Downloadable PDF analysis reports
- Automated security and integration testing
- Improved evidence-to-claim citation mapping
- More advanced fraud detection techniques

## ⚠️ Disclaimer

InternGuard-AI is an AI-assisted decision-support platform. It does not guarantee whether an internship offer is genuine or fraudulent.

AI-generated information may be incomplete or inaccurate. Users should independently verify internship offers through official company websites, verified recruiters, and trusted sources before sharing sensitive information or making payments.

## 👨‍💻 Developer

**Manas Yadav**

B.Tech — Computer Science and Engineering  
IIMT Engineering College

Full-Stack Development | MERN Stack | AI Integration

- [GitHub](https://github.com/manasyadav032-lang)
- [LinkedIn](https://www.linkedin.com/in/manas-yadav-a17019345/)
- [Portfolio](https://manasyadav032-lang.github.io/Portfolio/)

## 🙏 Acknowledgements

- Adaption AI
- React and Node.js communities
- MongoDB Atlas
- Vercel
- Render
- Open-source contributors

---

**Built to help students apply with confidence and stay safe from internship scams.**

### Apply Smart. Stay Safe. 🛡️