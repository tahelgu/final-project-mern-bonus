# פרויקט גמר – MERN (React + Node + MongoDB)

פרויקט מלא בהתאם להנחיות: אתר עם צד לקוח וצד שרת, הרשמה/התחברות עם JWT, CRUD, מועדפים, חיפוש, עמוד פרטי תוכן, אודות, Header/Footer, רספונסיביות ועיצוב נקי.

## התקנה והרצה

### 1) שרת (server)
```bash
cd server
npm install
cp .env.example .env
# ערכי ברירת המחדל עובדים מקומית: PORT=4000, ORIGIN=http://localhost:5173
# עדכני MONGO_URI במידת הצורך ו-JWT_SECRET ארוך
npm run dev
```

בעת ההפעלה, אם אין נתונים – יתבצע Seed אוטומטי לפריטים, ותיווצר משתמשת אדמין:
- אימייל: `admin@example.com`
- סיסמה: `Admin1234!`

### 2) לקוח (client)
בחלון טרמינל נוסף:
```bash
cd client
npm install
npm run dev
```
פתחי: http://localhost:5173

> במידת הצורך ניתן להגדיר משתנה סביבה בצד הלקוח:
> צרי קובץ `.env` בתיקיית client עם:
> ```
> VITE_API_URL=http://localhost:4000/api
> ```

## משתמשים ותפקידים
- **user**: יכול לצפות בתוכן ולסמן מועדפים.
- **admin**: בנוסף יכול ליצור/לעדכן/למחוק פריטים דרך `/admin`.

## טופס הרשמה – דרישות סיסמה
לפחות 8 תווים, אות גדולה, אות קטנה, מספר, ותו מיוחד (!@#$%^&*()_-).

## מבנה הפרויקט
```
final-project-mern/
  client/   # React + Vite
  server/   # Node/Express + Mongo + JWT
  README.md
```

## עמידה בהנחיות
- React בצד לקוח, Node.js בצד שרת, MongoDB כבסיס נתונים.
- עיצוב ב-CSS, רספונסיבי, RTL, אלט לתמונות, favicon, title בקובץ index.html.
- Header קבוע ותפריט ניווט דינמי לפי סטטוס התחברות/הרשאות.
- דפי חובה: בית (כרטיסים + חיפוש + סינון + החלפת תצוגה), פרטי תוכן דינמי, מועדפים (נשמר בבסיס הנתונים), אודות, התחברות/הרשמה (עם ולידציות), וניהול (CRUD לאדמין).
- JWT נשמר ב-localStorage; אין שמירת סיסמאות/מייל בתוך ה-token מעבר לנדרש, והוא מוצפן.
- חיווי ויזואלי להצלחות/כשלונות עם Toastify.
- ולידציות בצד שרת (Joi) ובצד לקוח (Regex).
- Morgan Logger, חלוקה ל-Routes/Controllers/Models/Middleware.
- קוד נקי; ללא console.log בקוד האפליקציה (מלבד לוג של שרת ומונגו).
- שימוש ב-Axios עם interceptors ו-try/catch.
- Favorites נשמרים במסד, זמינים מכל מכשיר.

## העלאה ל-GitHub
- ודאי ש-`node_modules` לא נכלל (ברירת מחדל).
- העלי את כל התיקיות והקבצים ל-repo, כולל README.md.
- צרפי `.env.example`; את `.env` לא להעלות.
```bash
git init
git add .
git commit -m "Final project submission"
git branch -M main
git remote add origin <YOUR_REPO_URL>
git push -u origin main
```

בהצלחה!


## בונוסים שמומשו
- **Auto Logout**: התנתקות אוטומטית לאחר 4 שעות (גם פקיעת JWT וגם חוסר פעילות בצד לקוח).
- **Rate Limiting**: הגבלת עד 5000 קריאות ב־24 שעות למשתמש/IP (express-rate-limit).
- **ניהול משתמשים (Admin)**: צפייה, שינוי הרשאות, ומחיקה.
- **סטטיסטיקת מועדפים (Admin)**: טבלת פריטים לפי מספר המעדיפים.
- **ניהול מלאי**: שדה `stock` עם חיווי "אזל מהמלאי" וחסימת לחצן מועדפים כשאין מלאי.
- **פרופיל משתמש + אווטאר**: העלאת תמונת פרופיל לשרת (multer) ושמירת קישור במסד.
- **איפוס סיסמה במייל**: בקשת איפוס, טוקן חד-פעמי לשעה, קישור מייל לעדכון סיסמה.
