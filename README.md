# InternHub – Responsive Internship Board

InternHub is a responsive internship listing platform that helps students discover internship opportunities across different domains. Users can explore available internships, search and filter opportunities based on their interests, view detailed internship information, and submit applications through an interactive application form.

The project is built using **HTML5, CSS3, and JavaScript**, without relying on any frontend frameworks or libraries.

---

## 🌐 Live Demo

**Live Website:** [https://responsive-internship-board-task-02.vercel.app/]

**GitHub Repository:** [https://github.com/YoJu310/responsive-internship-board-task-02]

---

## 📸 Screenshots

Add screenshots of your application in this section after deploying the project.

### 1. Home Page
![Home Page](screenshots/homepage.png)

### 2. Internship Listings
![Internship Listings](screenshots/internships.png)

### 3. Internship Details
![Internship Details](screenshots/internship-details.png)

### 4. Application Form
![Application Form](screenshots/application-form.png)

### 5. Search and Filter Results
![Search and Filter Results](screenshots/filtered-results.png)

---

## ✨ Features

### 1. Responsive User Interface
- Clean and modern user interface.
- Responsive layouts for desktop, tablet, and mobile devices.
- Flexible CSS Grid and Flexbox layouts.
- Mobile-friendly navigation and application forms.

### 2. Internship Listings
- Dynamically generated internship cards using JavaScript.
- Displays internship title, domain, work mode, location, required skills, and available openings.
- Internship information is maintained in reusable JavaScript objects.

### 3. Search Functionality
- Search internships by title.
- Search by domain and location.
- Search using required skills.
- Case-insensitive search.

### 4. Filtering Options
- Filter internships by domain.
- Filter by work mode:
  - Remote
  - Hybrid
  - On-site
- Combine search queries with multiple filters.
- Reset all filters with a single click.

### 5. Internship Details
- View detailed information about an internship.
- Displays internship ID, domain, location, work mode, openings, and required skills.

### 6. Application Form
Users can apply for an internship through an interactive application form.

The form collects:

- Full Name
- Email Address
- Phone Number
- Resume URL
- Cover Letter

### 7. Form Validation
- Required field validation.
- Email format validation.
- Ten-digit phone number validation.
- Minimum and maximum input length restrictions.
- Resume URL format validation using HTML input validation.

### 8. Application Submission
- Submit applications directly through the frontend.
- Generate a unique application ID.
- Store application details in browser `localStorage`.
- Prevent duplicate applications based on internship ID and applicant email.
- Display success and error messages.

### 9. User Feedback States
- Loading state while internship records are initialized.
- Empty state when no internships match the selected filters.
- Error state with a retry button.
- Application submission success and error messages.

### 10. Accessibility
- Semantic HTML elements.
- Labels associated with form controls.
- Keyboard-accessible buttons and navigation.
- Native HTML dialog interactions.
- Visible keyboard focus indicators.
- Descriptive labels for interactive elements.

---

## 🛠️ Technologies Used

| Technology | Purpose |
|---|---|
| HTML5 | Semantic structure and application forms |
| CSS3 | Styling, responsive design, Grid and Flexbox |
| JavaScript (ES6+) | DOM manipulation and application logic |
| LocalStorage | Browser-based application persistence |
| Google Fonts | Inter typography |

**No frontend frameworks or external JavaScript libraries are used.**

---

## 📂 Project Structure

```text
responsive-internship-board/
│
├── index.html
│
├── style.css
│
├── script.js
│
├── screenshots/
│   ├── homepage.png
│   ├── internship.png
│   ├── internship-details.png
│   ├── application-form.png
│   └── filtered-results.png
│
└── README.md
```

---

## ⚙️ How to Run

1. Download or clone this repository.
2. Open the project folder in Visual Studio Code.
3. Open `index.html` in a browser.
4. Alternatively, use the VS Code Live Server extension.

---

## ⚠️ Current Limitations

This version uses sample internship data and frontend
application validation.

Applications are not currently stored in a database
or submitted to a backend server.
 

---

## 🚀 Future Improvements

- Backend integration
- Database storage
- Server-side validation
- Application management
- Deployment
---

## 🎯 Learning Outcomes

Through this project, I practiced:

- Writing semantic and accessible HTML.
- Building responsive interfaces using CSS Grid and Flexbox.
- Manipulating the DOM using Vanilla JavaScript.
- Working with JavaScript arrays and objects.
- Implementing search and filtering functionality.
- Handling browser events and event delegation.
- Creating and managing HTML dialog elements.
- Validating forms using HTML and JavaScript.
- Persisting browser data using LocalStorage.
- Organizing frontend code into reusable functions.

---

## 👩‍💻 Author

**Yojna Singh**

- GitHub: [Your GitHub Profile](https://github.com/YoJu310)

---

## 📄 License

This project is developed for educational and portfolio purposes.

You are free to explore, learn from, and modify the source code.
