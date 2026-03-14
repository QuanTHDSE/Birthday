# A Small Surprise For You 🌸 - Quiz Web App

A beautiful, interactive quiz web application built with Express.js and MongoDB. Perfect as a personalized gift or fun activity.

## Features

✨ **Interactive Quiz Experience**
- 5 engaging questions with multiple choice options
- Real-time feedback with custom comments for correct/incorrect answers
- Beautiful, responsive Chakra UI-inspired design with red & yellow theme
- Visitor session tracking with UUID
- Progress tracking and results review

🎨 **Design Highlights**
- Modern, gradient-based UI with red (#DC2626) and yellow (#F59E0B) color scheme
- Responsive design for mobile, tablet, and desktop
- Smooth animations and transitions
- Dark mode support
- Circular image avatar with shadow effects

🔧 **Technical Features**
- RESTful API backend
- MongoDB database for persistent storage
- Cookie-based visitor session management
- Modular architecture (MVC pattern)
- Environment-based configuration

## Tech Stack

**Backend:**
- Node.js & Express.js
- MongoDB with Mongoose ODM
- EJS templating engine

**Frontend:**
- HTML5, CSS3 (with modern gradients and animations)
- Vanilla JavaScript (fetch API)
- Material Design Icons

**Tools:**
- Git version control
- dotenv for environment management

## Installation

### Prerequisites
- Node.js (v14+)
- MongoDB (local or Atlas connection string)
- npm or yarn

### Setup Steps

1. **Clone or navigate to the project:**
```bash
cd d:\DangQuan\birthdayPj\mia
```

2. **Install dependencies:**
```bash
npm install
```

3. **Create .env file:**
```bash
# Copy example
cp .env.example .env  # or create manually

# Add to .env:
MONGODB_URI=mongodb://localhost:27017/quiz_app
NODE_ENV=development
PORT=3000
```

4. **Seed the database with quiz questions:**
```bash
npm run seed
```

5. **Start the development server:**
```bash
npm start
```

Server will run on http://localhost:3000

## Configuration

### Environment Variables

| Variable      | Default                              | Description               |
| ------------- | ------------------------------------ | ------------------------- |
| `MONGODB_URI` | `mongodb://localhost:27017/quiz_app` | MongoDB connection string |
| `NODE_ENV`    | `development`                        | Environment mode          |
| `PORT`        | `3000`                               | Server port               |

### MongoDB Connection

**Local MongoDB:**
```
mongodb://localhost:27017/quiz_app
```

**MongoDB Atlas (Cloud):**
```
mongodb+srv://<username>:<password>@<cluster>.mongodb.net/quiz_app?retryWrites=true&w=majority
```

## API Endpoints

### 1. Get All Questions
```http
GET /api/questions
```

**Response:**
```json
[
  {
    "_id": 1,
    "question_text": "Khi nào chúng ta sẽ đi chơi net và xem phim?",
    "options": ["15/3", "22/3", "29/3", "5/4"]
  },
  ...
]
```

### 2. Start Quiz (Create Visitor Session)
```http
POST /api/start
```

**Response:**
```json
{
  "visitor_id": "550e8400-e29b-41d4-a716-446655440000"
}
```
Sets `visitor_id` cookie for session tracking.

### 3. Submit Answer
```http
POST /api/answer
Content-Type: application/json

{
  "visitor_id": "550e8400-e29b-41d4-a716-446655440000",
  "question_id": 1,
  "answer": "29/3"
}
```

**Response (Correct Answer):**
```json
{
  "success": true,
  "answer_id": "...",
  "is_correct": true,
  "comment": "Đúng rồi! 29/3 là ngày em nhớ ý nhất 💕"
}
```

**Response (Wrong Answer):**
```json
{
  "success": true,
  "answer_id": "...",
  "is_correct": false,
  "comment": "Sai rồi! Em không thích ngày kia 😅"
}
```

### 4. Get Results
```http
GET /api/result/:visitor_id
```

**Response:**
```json
[
  {
    "_id": "...",
    "visitor_id": "550e8400-e29b-41d4-a716-446655440000",
    "question_id": 1,
    "answer": "29/3",
    "created_at": "2026-03-14T10:30:00Z"
  },
  ...
]
```

## Project Structure

```
mia/
├── config/
│   └── db.js                 # MongoDB connection setup
├── controllers/
│   └── quizController.js     # Quiz business logic
├── models/
│   ├── Visitor.js            # Visitor schema (UUID sessions)
│   ├── Question.js           # Question schema with correct answers & comments
│   └── Answer.js             # Answer submission schema
├── middleware/
│   └── visitorMiddleware.js  # Cookie & visitor validation
├── routes/
│   ├── index.js              # Page routes (/intro, /quiz, /results)
│   └── api/
│       └── quiz.js           # API routes (/api/*)
├── views/
│   ├── intro.ejs             # Landing/intro page
│   ├── quiz.ejs              # Quiz question page
│   ├── results.ejs           # Results review page
│   ├── error.jade            # Error page
│   └── index.jade            # Legacy home page
├── public/                   # Static assets
├── bin/
│   └── www                   # Server entry point
├── app.js                    # Express app setup
├── seed.js                   # Database seed script
├── package.json              # Dependencies
├── .env                      # Environment variables
└── README.md                 # This file
```

## Database Schema

### Visitors Collection
```javascript
{
  _id: String (UUID),          // Primary key
  created_at: Date             // Session creation timestamp
}
```

### Questions Collection
```javascript
{
  _id: Number,                 // Question ID (1-5)
  question_text: String,       // Vietnamese question text
  options: [String],           // Multiple choice options
  correct_answer: String,      // Correct answer text
  correct_comment: String,     // Comment shown for correct answer
  wrong_comment: String        // Comment shown for wrong answer
}
```

### Answers Collection
```javascript
{
  _id: ObjectId,               // MongoDB auto-generated ID
  visitor_id: String (UUID),   // Reference to visitor
  question_id: Number,         // Reference to question
  answer: String,              // User's submitted answer
  created_at: Date             // Answer submission timestamp
}
```

## Usage Flow

```
1. User visits http://localhost:3000/
   ↓
2. Redirects to /intro page (landing screen)
   ↓
3. Click "START THE QUIZ" button
   ↓
4. POST /api/start → Creates visitor session with UUID
   ↓
5. Redirects to /quiz?visitor_id=...
   ↓
6. Display 5 questions one by one
   ↓
7. For each answer:
   - POST /api/answer with visitor_id, question_id, answer
   - Backend compares with correct_answer
   - Returns is_correct + comment
   - Show feedback to user
   ↓
8. After all 5 questions, show results summary
   ↓
9. Can click "Review Answers" or "Back Home"
   ↓
10. GET /api/result/:visitor_id → Show detailed results with scores
```

## Quiz Questions (Current)

1. **Khi nào chúng ta sẽ đi chơi net và xem phim?**
   - Correct: 29/3
   - Options: 15/3, 22/3, 29/3, 5/4

2. **Em hứa sẽ đặt chị đi ăn gì nếu chị lên vàng hoặc bạc?**
   - Correct: Mì cay
   - Options: Trà sữa, Mì cay, Lẩu, Gà rán

3. **Agent em chơi hay nhất trong Valorant là gì?**
   - Correct: Yoru
   - Options: Jett, Reyna, Yoru, Omen

4. **Em nhắn với chị lần đầu là ngày mấy?**
   - Correct: 24/2
   - Options: 20/2, 24/2, 1/3, 18/2

5. **Ngoài thích em chị còn thích gì không?**
   - Correct: Giỡn !!!
   - Options: Có, Không, Giỡn !!!

## Customization

### Change Quiz Questions
Edit `seed.js` file:
```javascript
const questions = [
  {
    _id: 1,
    question_text: "Your question here",
    options: ["Option 1", "Option 2", "Option 3", "Option 4"],
    correct_answer: "Option 1",
    correct_comment: "Correct feedback message",
    wrong_comment: "Incorrect feedback message"
  },
  // ... more questions
];
```

Then run: `npm run seed`

### Change Color Theme
Update colors in view files (intro.ejs, quiz.ejs, results.ejs):
- Replace `#DC2626` (Red) with your primary color
- Replace `#F59E0B` (Yellow/Orange) with your secondary color

Current gradient: `linear-gradient(135deg, #DC2626 0%, #F59E0B 100%)`

### Change Hero Image
In `intro.ejs`, update the image URL:
```html
<img src="YOUR_IMAGE_URL" alt="Hero">
```

## Scripts

```bash
# Install dependencies
npm install

# Seed database with quiz questions
npm run seed

# Start development server
npm start

# Git initialization (already done)
git init
```

## Troubleshooting

### Port 3000 Already in Use
```bash
# Kill the process
taskkill /F /IM node.exe

# Or use a different port
# Update .env: PORT=3001
npm start
```

### MongoDB Connection Error
```
Error: MongoNetworkError
```
- Ensure MongoDB is running locally: `mongod`
- Or update `MONGODB_URI` in `.env` with valid connection string

### Questions Not Showing
```bash
# Reseed the database
npm run seed

# Check MongoDB collections (MongoDB Compass)
# Database: quiz_app
# Collections: visitors, questions, answers
```

## License

Personal project - Created as a special gift ❤️

## Support

For issues or questions, check:
1. MongoDB connection in `.env`
2. All dependencies installed: `npm install`
3. Database seeded: `npm run seed`
4. Server running: `npm start`

---

**Made with ❤️ for Makima** 🌸
