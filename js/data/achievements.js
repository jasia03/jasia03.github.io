addSection({
 id: "achievements", label: "Achievements", color: "#f7b731",
  intro: "Competitions, certifications and awards.",
 items: [
// --- competitions ---
{
          id: "c-usda", title: "Challenge X Program", 
          subtitle: "USDA AI Evaluation Engine", subtitle2: "1st place", date: "Spring 2026", 
          body: "Built a modular Python evaluation pipeline to analyze real government helpdesk chatbot conversations", 
          links: ["pr-usda"]
        },
{
          id: "c-cpsc2", title: "Challenge X Program", 
          subtitle: "CPSC Recall Finder", subtitle2: "2nd place", date: "Spring 2026", 
          body: "Built an automated pipeline using Python and AI models to identify recalled and banned products listed online", 
          links: ["pr-cpsc2"]
        },
        {
          id: "c-cpsc1", title: "Challenge X Program", 
          subtitle: "CPSC automated HTS monitor", subtitle2: "1st place", date: "Fall 2026", 
          body: "Built an automated tariff-code change monitor to observe changes to the U.S. tariff schedule; relevant to CPSC", 
          links: ["pr-cpsc1"]
        },
// --- certifications ---
{
          id: "cert-ml", title: "Data Science", subtitle: "IBM data science professional certificate", subtitle2: "Coursera", date: "December 2023",
          links: ["sk-pytorch"]
        },
        {
          id: "cert-sec", title: "Teaching", subtitle: "Inclusive Teaching for STEM Graduate Students", subtitle2: "Mini-course", date: "April 2025",
          subtitle2: "Offered by the Stearns Center for Teaching and Learning at George Mason University"
        },
// --- awards ---
{
id:"aw-1", title: "Graduate Trailblazer Award", subtitle: "Awarded by the GMU College of Engineering and Computing", date: "September 2026"
}
]
});