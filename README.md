# Prashant Verma – AI/ML Portfolio

Static site: plain HTML, CSS and JavaScript. No build step, no dependencies, no backend. This keeps it fast and easy to host for free.

## Structure
```
prashant-portfolio/
├── index.html          all sections and content
├── css/style.css       design tokens and styles
├── js/main.js          mobile menu and hero animation
└── resume/             put your resume PDF here
```

## Run locally
Open `index.html` in a browser, or serve the folder:
```
cd prashant-portfolio
python -m http.server 8000      # then visit http://localhost:8000
```

## Add your resume
Save your PDF as `resume/Prashant_Verma_AI_ML_Resume.pdf`. Both Download Resume buttons use that path.

## Replace placeholders
Search `index.html` for `data-todo` and `ph`:
- Repo links for RAG, Heart Disease and Churn projects (they currently open your GitHub repositories page)
- LinkedIn URL and email address (Contact section)
- College name and graduation year (Education section)

Skills with a cyan border are marked as used in projects (`class="p"`). Remove that class from anything you are not comfortable discussing in an interview.

## Deploy (free)
- **Netlify:** go to app.netlify.com/drop and drag the folder in.
- **GitHub Pages:** push the folder to a repo, then Settings → Pages → deploy from the `main` branch root.
- **Vercel:** `npx vercel` inside the folder, or import the repo.

After deploying, add your site URL to the GitHub profile and your resume.
