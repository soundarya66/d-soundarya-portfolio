# D Soundarya — Student Portfolio Website

A complete, modern, responsive 10-page student portfolio website created for **D Soundarya**, B.E. Computer Science and Engineering (5th Semester) at **Rajeev Institute of Technology, Hassan**, built with **HTML5, CSS3, JavaScript, and jQuery**.

## Theme
- **Navy Blue:** `#0a1628` / `#102442`
- **Royal Blue:** `#1e4ed8`
- **White:** `#ffffff`
- **Light Silver:** `#eef2f6` / `#cbd5e1`
- **Subtle Gold:** `#c9a227`

## Folder Structure
```text
D_Soundarya_Portfolio/
├── index.html              # Home
├── about.html              # About Me
├── resume.html             # Printable Resume (Print / Save as PDF)
├── education.html          # Education (B.E. + PUC/SSLC placeholders)
├── skills.html             # 8 Skills (Confirmed Technical vs Learning Strengths)
├── projects.html           # 7 Student Projects
├── journey.html            # Learning Journey Timeline
├── personal-details.html   # Confirmed Personal Details (no private contact info)
├── visitor-details.html    # Visitor Guestbook (localStorage + Clear Entries)
├── contact.html            # Working Email Preparation Form
├── css/
│   ├── style.css           # Main responsive stylesheet
│   └── print.css           # Dedicated print stylesheet for resume.html
├── js/
│   └── main.js             # jQuery & JavaScript interactivity
└── README.md               # Setup instructions
```

## How to Run in VS Code with Live Server
1. Extract `D_Soundarya_Portfolio.zip`.
2. Open the extracted `D_Soundarya_Portfolio` folder in **VS Code**.
3. Install the **Live Server** extension (by Ritwick Dey) if you don't already have it.
4. Right-click `index.html` and choose **Open with Live Server**.
5. You can also simply double-click `index.html` to open it directly in any modern browser.

## Scrolling & Accessibility Notes
- All 10 pages use natural document height and unrestricted vertical scrolling (`overflow-y: auto` on `html`/`body`, no `height: 100vh` locks, no wheel or keyboard event interception).
- Animations respect the user's `prefers-reduced-motion` setting.
