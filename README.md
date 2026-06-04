# India jobs .com

India jobs .com ek static educational website hai jahan recruitment, admission, result, admit card aur answer key updates publish kiye ja sakte hain. Isme public website aur admin panel dono diye gaye hain.

## Features

- Sarkari Result style home page with latest recruitment, admission, result, admit card and answer key sections.
- Recruitment section me **All State** aur individual state filter.
- Recruitment post me total vacancy, department, state, start date, last date, fee, eligibility, selection process, how to apply aur official link fields.
- Admin panel se notice, recruitment records aur other updates add/delete/edit kiye ja sakte hain.
- Disclaimer me website ko sirf educational website bataya gaya hai.

## Admin Panel

Open `admin.html` and login with:

- Username: `admin`
- Password: `admin123`

> Note: Ye static front-end version localStorage par based hai. Production website me real admin security ke liye backend, database, authentication, HTTPS aur role-based access control add karein.

## Server par upload kaise karein

1. Hosting provider me cPanel, Hostinger, Netlify, Vercel ya static hosting account open karein.
2. Repository ki ye files upload karein: `index.html`, `admin.html`, `styles.css`, `data.js`, `app.js`, `admin.js`.
3. cPanel use kar rahe hain to files ko `public_html` folder ke andar rakhein.
4. Netlify/Vercel use kar rahe hain to project folder ko deploy/drop karein.
5. Domain DNS ko hosting ke nameserver ya provided IP se connect karein.
6. Production admin ke liye data ko localStorage ke bajay secure backend/database se connect karein.
