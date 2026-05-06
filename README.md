# Nympha Elisa M. Sia, RMT, MSPH - Public Health Portfolio

## Overview
A professional portfolio website showcasing public health leadership, programme management, and policy development experience at WHO Philippines. Built with pure HTML, CSS, and JavaScript — no frameworks required.

## Features
- 🌐 Fully responsive design (mobile & desktop)
- ⚡ Fast loading (no external dependencies except fonts & Font Awesome)
- 🎨 WHO-inspired theme with blue/teal accent colors
- 📱 Smooth animations and transitions
- 🏥 WHO Philippines experience timeline
- 📊 Interactive skills network graph
- 📄 CV download functionality
- ✉️ Contact links

## File Structure
```
elisa-portfolio/
├── index.html                    # Main portfolio page
├── resume.html                   # Full CV page (print-friendly)
├── css/
│   └── style.css                 # All styling (WHO theme)
├── js/
│   └── script.js                 # Interactive functionality
├── images/                       # (your images here)
├── 20251128_SIA, NEM_CV.pdf     # Original CV PDF
└── README.md                     # This file
```

## How to Deploy on GitHub Pages

### Step 1: Create the Repository
1. Go to: **https://github.com/new**
2. Repository name: **`chinnems.github.io`** (exact match!)
3. Make it **Public**
4. Check "Add README"
5. Click **Create repository**

### Step 2: Upload Files
**Option A - Web Interface (Easiest):**
- Go to your new repository
- Click "Add file" → "Upload files"
- Drag all files from `elisa-portfolio/` into the upload area
- Click "Commit changes"

**Option B - Terminal:**
```bash
cd /home/gaurav/elisa-portfolio
git init
git remote add origin https://github.com/chinnems/chinnems.github.io.git
git add .
git commit -m "Initial: WHO Philippines Public Health portfolio"
git push -u origin main
```

### Step 3: Enable GitHub Pages
1. Go to repository **Settings**
2. Navigate to **Pages** (left sidebar)
3. Under "Source", select:
   - Branch: **main**
   - Folder: **/root**
4. Click **Save**
5. Wait 1-2 minutes
6. Visit: **https://chinnems.github.io**

## Customization

### Update Personal Information
Edit `index.html`:
- **Contact info** - Phone, email, location, LinkedIn, ORCID
- **Hero section** - Title, description, typing animation
- **Experience** - All WHO timeline items
- **Education** - Academic background & certifications
- **Contact** - Email, phone, LinkedIn, ORCID links

### Update Content
- **Resume**: Replace `20251128_SIA, NEM_CV.pdf` with updated version
- **Projects**: Edit `index.html` sections
- **Skills**: Modify nodes/connections in `js/script.js` (skills graph)
- **Colors**: Change CSS variables in `css/style.css` (WHO blue: `#0093d5`)

### Change Theme
Edit `css/style.css`:
```css
:root {
    --bg-primary: #fafbfd;              /* Background */
    --accent-primary: #0093d5;           /* WHO Blue */
    --accent-secondary: #00a9ce;         /* WHO Teal */
    --who-green: #2e7d32;                /* WHO Green */
    --who-gold: #c9a227;                 /* WHO Gold */
}
```

## Sections Included

1. **Hero** - Professional introduction with WHO Philippines branding
2. **Experience** - WHO Philippines career timeline (2021–Present)
3. **Expertise** - Interactive skills network graph (Policy, Laboratory, Programme, Research, Technical)
4. **Education** - MSPH (Université Paris Cité), B.S. MedTech (UST Cum Laude)
5. **Certifications** - Harvard Business School, Applied Epi, Johns Hopkins, PRC, etc.
6. **Publications** - Peer-reviewed research (PLOS Biology, PLOS ONE, NAR, etc.)
7. **Contact** - Email, phone, LinkedIn, ORCID

## Experience Highlights

### WHO Philippines (2021–Present)
- **Technical Specialist** — HIV, Viral Hepatitis, and STIs/UHC (Jan 2025–Present)
- **Laboratory & Clinical Management Specialist** (Jan 2023–Dec 2024)
- **Laboratory Specialist** (May 2022–Dec 2022)
- **Consultant, HIV and COVID-19 Laboratory** (Jan 2021–Dec 2022)

### Key Achievements
- Leads Joint Programme Review (JPR) for HIV, Viral Hepatitis, and STIs 2025
- Leads development of National Health Sector Plan 2026-2030
- Trained 116 Filipino medical technologists in rHIVda proficiency training
- Managed WHO-CDC Cooperative Agreement funds ($100K–$171K per year)
- Supported Global Fund grant — Philippines allocated $25M HIV, $136M TB, $7M Malaria
- Published joint UNAIDS-WHO press release on Philippines HIV crisis

### Education
- **MSPH** — Université Paris Cité (Comparative Effectiveness Research)
- **Master 1** — Learning Planet Institute (Interdisciplinary Approaches to Life Science)
- **B.S. Medical Technology, Cum Laude** — University of Santo Tomas

### Key Skills
- Health Policy Development, Evidence-based Program Design
- Strategic & Operational Planning, Project Management
- rHIVda, MDNO, HIV Drug Resistance, Quality Laboratory Services
- R Programming, Epidemiological Modelling, Data Analysis
- Grants Management, Stakeholder Engagement, M&E Frameworks

### Publications
- Journal of Medicine, UST (2022) — BCG Vaccination & COVID-19 Systematic Review
- PLOS Biology (2020) — Ratiometric quorum sensing & antibiotic resistance
- PLOS ONE (2021) — Fluorescence measurement comparative analysis
- Communications Biology (2020) — Bacterial cell count estimation
- Nucleic Acids Research (2018) — Autocatalytic RNA sets

## Browser Support
- Chrome/Edge (latest)
- Firefox (latest)  
- Safari (latest)

## License
Free to use and modify. Good luck with your public health career! 🌍
