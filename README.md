# Training Web - Authentication & User Management System

<div align="center">

![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)
![Express](https://img.shields.io/badge/Express-000000?style=for-the-badge&logo=express&logoColor=white)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-316192?style=for-the-badge&logo=postgresql&logoColor=white)
![Passport](https://img.shields.io/badge/Passport-34E27A?style=for-the-badge&logo=passport&logoColor=white)

A full-stack authentication system featuring local and OAuth 2.0 (Google) login strategies.  
Built with Node.js, Express, PostgreSQL, and Passport.js.

[Demo](#-demo) • [Features](#-features) • [Quick Start](#-quick-start) • [Documentation](#-api-endpoints)

</div>

---

## 📸 Demo

> **Note:** Add screenshots of your application here once deployed

```
[Landing Page]  [Login Page]  [Dashboard]
```

## ✨ Features

### Authentication
- 🔐 **Local Authentication** - Username/password login with bcrypt encryption
- 🔑 **Google OAuth 2.0** - Social login integration
- 🛡️ **Session Management** - Secure express-session implementation
- 🚪 **Protected Routes** - Authentication middleware for access control

### Security
- 🔒 Password hashing with bcrypt (10 rounds)
- 🔑 Environment-based configuration
- 🛡️ SQL injection prevention with parameterized queries
- 🍪 Secure session cookies with configurable expiration

### Database
- 🗄️ PostgreSQL for reliable data persistence
- 👤 User management system
- 📊 Support for multiple login types (local/OAuth)

## 🛠️ Tech Stack

**Backend**
- Node.js & Express.js
- Passport.js (Local & Google OAuth 2.0)
- bcrypt for password hashing
- Express Session for session management

**Database**
- PostgreSQL

**Frontend**
- HTML5, CSS3, JavaScript
- Tailwind CSS (via CDN)
- Font Awesome icons

## 📋 Prerequisites

Ensure you have the following installed:

- [Node.js](https://nodejs.org/) (v14 or higher)
- [PostgreSQL](https://www.postgresql.org/) (v12 or higher)
- [Git](https://git-scm.com/)
- Google Cloud Console account (for OAuth credentials)

## 🚀 Quick Start

### 1️⃣ Clone the Repository

```bash
git clone https://github.com/Amon3422/trainingWeb.git
cd trainingWeb
```

### 2️⃣ Install Dependencies

```bash
npm install
```

### 3️⃣ Set Up PostgreSQL Database

**Option A: Using PostgreSQL directly**

```bash
# Start PostgreSQL service
sudo systemctl start postgresql  # Linux
# or
brew services start postgresql   # macOS

# Create database and user
sudo -u postgres psql

# In PostgreSQL prompt:
CREATE DATABASE trainingweb;
CREATE USER fool WITH PASSWORD 'fool';
GRANT ALL PRIVILEGES ON DATABASE trainingweb TO fool;
\c trainingweb

# Create users table
CREATE TABLE users (
    id SERIAL PRIMARY KEY,
    username VARCHAR(255) UNIQUE,
    email VARCHAR(255) UNIQUE,
    password_hash VARCHAR(255),
    google_id VARCHAR(255) UNIQUE,
    avatar_url VARCHAR(500),
    login_type VARCHAR(50) DEFAULT 'local',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

\q
```

**Option B: Using Docker**

```bash
docker run --name trainingweb-db \
  -e POSTGRES_PASSWORD=fool \
  -e POSTGRES_USER=fool \
  -e POSTGRES_DB=trainingweb \
  -p 5432:5432 \
  -d postgres

# Then execute the CREATE TABLE command above
docker exec -it trainingweb-db psql -U fool -d trainingweb -c "CREATE TABLE users (...);"
```

### 4️⃣ Configure Environment Variables

Copy the example environment file and update with your credentials:

```bash
cp .env.example .env
```

Edit `.env` with your values:

```env
# Google OAuth Configuration
GOOGLE_CLIENT_ID=your_google_client_id_here
GOOGLE_CLIENT_SECRET=your_google_client_secret_here
GOOGLE_CALLBACK_URL=http://localhost:3000/auth/google/callback

# Database Configuration
DB_USER=your_database_user
DB_HOST=localhost
DB_NAME=your_database_name
DB_PASSWORD=your_database_password
DB_PORT=5432

# Session Secret (Generate a random string)
SESSION_SECRET=your_random_session_secret_here

# Server Configuration
PORT=3000
NODE_ENV=development
```

### 5️⃣ Set Up Google OAuth (Optional)

<details>
<summary>Click to expand Google OAuth setup instructions</summary>

1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project or select an existing one
3. Navigate to **APIs & Services** > **Credentials**
4. Click **Create Credentials** > **OAuth client ID**
5. Configure the consent screen if prompted
6. Select **Web application** as application type
7. Add authorized redirect URI: `http://localhost:3000/auth/google/callback`
8. Copy the Client ID and Client Secret to your `.env` file

</details>

### 6️⃣ Run the Application

```bash
npm start
```

Visit **http://localhost:3000** in your browser 🎉

## 🧪 Testing the Application

1. **Landing Page**: Navigate to `http://localhost:3000`
2. **Sign Up**: Create a new account with username/password
3. **Login**: Sign in with your credentials
4. **Google OAuth**: Try "Sign in with Google" (requires OAuth setup)
5. **Dashboard**: Access the protected dashboard after login

## 📁 Project Structure

```
trainingWeb/
├── 📂 config/
│   └── passport.config.js       # Passport strategies (Local & OAuth)
├── 📂 public/
│   ├── 📂 css/
│   │   └── style.css            # Custom styles
│   └── 📂 images/               # Static images
├── 📂 repositories/
│   └── user.repository.js       # Database queries (PostgreSQL)
├── 📂 services/
│   └── auth.service.js          # Authentication business logic
├── 📂 views/
│   ├── index.html               # Landing page
│   ├── login.html               # Login page
│   ├── signup.html              # Registration page
│   └── myFavoriteCurve.html     # Protected dashboard
├── 📂 routes/                   # Route handlers (expandable)
├── app.js                       # Express app entry point
├── package.json                 # Dependencies & scripts
├── .env.example                 # Environment template
├── .gitignore                   # Git ignore rules
└── README.md                    # You are here!
```

## 🔒 Security Features

- Passwords are hashed using bcrypt before storage
- Environment variables protect sensitive credentials
- Session cookies with configurable expiration
- Protected routes require authentication
- SQL injection prevention with parameterized queries

## � API Endpoints

| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| GET | `/` | Landing page | ❌ |
| GET | `/login` | Login page | ❌ |
| POST | `/submit_login` | Process login credentials | ❌ |
| GET | `/signup` | Registration page | ❌ |
| POST | `/submit_signup` | Create new user account | ❌ |
| GET | `/myFavoriteCurve` | Protected dashboard | ✅ |
| GET | `/auth/google` | Initiate Google OAuth flow | ❌ |
| GET | `/auth/google/callback` | Google OAuth callback | ❌ |

## 🚀 Deployment

### Environment Variables for Production

Update these variables for production deployment:

```env
NODE_ENV=production
SESSION_SECRET=<strong-random-string-here>
GOOGLE_CALLBACK_URL=https://yourdomain.com/auth/google/callback
DB_HOST=<production-db-host>
DB_PASSWORD=<strong-db-password>
```

**Important Security Notes:**
- Use strong, randomly generated secrets for `SESSION_SECRET`
- Enable `cookie.secure=true` in production (requires HTTPS)
- Never commit `.env` to version control
- Use environment variable management on hosting platforms

### Recommended Hosting Platforms

| Platform | Database | Free Tier | Deployment |
|----------|----------|-----------|------------|
| **[Render](https://render.com)** | PostgreSQL included | ✅ Yes | Git-based |
| **[Railway](https://railway.app)** | PostgreSQL plugin | ✅ Yes | Git-based |
| **[Heroku](https://heroku.com)** | PostgreSQL addon | ❌ Paid | Git-based |
| **[Vercel](https://vercel.com)** | External DB needed | ✅ Yes | Git-based |
| **[DigitalOcean](https://digitalocean.com)** | Managed database | ❌ Paid | Git-based |

### Quick Deploy to Render

1. Push your code to GitHub
2. Sign up on [Render](https://render.com)
3. Create a new **Web Service** and connect your repository
4. Create a PostgreSQL database
5. Add environment variables in Render dashboard
6. Deploy! 🚀

## 🔄 Future Enhancements

- [ ] Password reset via email
- [ ] Email verification for new accounts
- [ ] User profile management (avatar, bio)
- [ ] Additional OAuth providers (GitHub, Facebook, Twitter)
- [ ] Rate limiting for login attempts
- [ ] Redis session store for scalability
- [ ] Admin dashboard with user management
- [ ] Two-factor authentication (2FA)
- [ ] Unit and integration tests
- [ ] API rate limiting
- [ ] Logging system (Winston/Morgan)

## 🐛 Troubleshooting

<details>
<summary><b>Database connection error (ECONNREFUSED)</b></summary>

**Problem:** `Error: connect ECONNREFUSED 127.0.0.1:5432`

**Solutions:**
1. Ensure PostgreSQL is running: `sudo systemctl status postgresql`
2. Check database credentials in `.env` file
3. Verify database exists: `psql -U fool -d trainingweb -c "\l"`
4. Check if port 5432 is available: `lsof -i :5432`

</details>

<details>
<summary><b>Google OAuth not working</b></summary>

**Problem:** OAuth redirect fails or shows error

**Solutions:**
1. Verify `GOOGLE_CLIENT_ID` and `GOOGLE_CLIENT_SECRET` in `.env`
2. Check authorized redirect URI in Google Cloud Console matches your callback URL
3. Ensure OAuth consent screen is configured properly
4. Try clearing browser cookies and cache

</details>

<details>
<summary><b>Session not persisting</b></summary>

**Problem:** User gets logged out on page refresh

**Solutions:**
1. Check if `SESSION_SECRET` is set in `.env`
2. Verify session middleware is properly configured in `app.js`
3. Check browser cookie settings (allow cookies)
4. In production, ensure `cookie.secure` matches your HTTPS setup

</details>

## 🤝 Contributing

Contributions are welcome! Here's how you can help:

1. **Fork** the repository
2. **Create** a feature branch (`git checkout -b feature/amazing-feature`)
3. **Commit** your changes (`git commit -m 'Add amazing feature'`)
4. **Push** to the branch (`git push origin feature/amazing-feature`)
5. **Open** a Pull Request

Please ensure your code follows the existing style and includes appropriate comments.

## 📄 License

This project is licensed under the **ISC License** - see the [LICENSE](LICENSE) file for details.

## 👤 Author

**Amon3422**
- GitHub: [@Amon3422](https://github.com/Amon3422)
- Repository: [trainingWeb](https://github.com/Amon3422/trainingWeb)

## 🙏 Acknowledgments

- [Passport.js](http://www.passportjs.org/) - Authentication middleware
- [Express.js](https://expressjs.com/) - Web framework
- [PostgreSQL](https://www.postgresql.org/) - Database
- [bcrypt](https://www.npmjs.com/package/bcrypt) - Password hashing
- [Tailwind CSS](https://tailwindcss.com/) - CSS framework

## 📚 Resources

- [Passport.js Documentation](http://www.passportjs.org/docs/)
- [Express.js Guide](https://expressjs.com/en/guide/routing.html)
- [PostgreSQL Tutorial](https://www.postgresqltutorial.com/)
- [Google OAuth 2.0 Setup](https://developers.google.com/identity/protocols/oauth2)

---

<div align="center">

⭐ **If you found this project helpful, please give it a star!** ⭐

Made with ❤️ by [Amon3422](https://github.com/Amon3422)

</div>
