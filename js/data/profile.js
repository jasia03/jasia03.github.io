// ============================================================
//  Your sidebar info. Load this file FIRST, before the section files.
//  Each section lives in its own file in this folder (education.js, projects.js, ...). 
// Sections appear in the same order as their <script> lines in the HTML.
// ============================================================

window.PORTFOLIO = {
  profile: {
    name: "Jasia Sanjana",
    title: "A Computer Scientist with broad range of interests",
    bio: "( •̀ ω •́ )y",
//"I study how machine learning systems fail, and build tools that make them harder to break. Currently a grad student and research assistant.",
    resume: "https://drive.google.com/drive/folders/169mmc6vYet2BIg0f9h38cPecXHTH68TW",
    socials: [
      { label: "Email",    icon: "bi-envelope", url: "mailto:sanjanajasia@gmail.com" },
      { label: "GitHub",   icon: "bi-github",   url: "https://github.com/jasia03" },
      { label: "LinkedIn", icon: "bi-linkedin", url: "https://linkedin.com/in/jasia-sanjana/" }
    ]
  },
  sections: []
};

// each section file calls this to add itself
function addSection(section) {
  window.PORTFOLIO.sections.push(section);
}