// Competitions: a sidebar link, a big star in the graph, and its own page.
// Each item is a small star. Optional item fields:
//   subtitle, subtitle2, date, body, url, links (ids of related items)
addSection({
      id: "competitions", label: "Competitions", color: "#f7b731",
      intro: "Hackathons and challenges.",
      items: [
        {
          id: "c-cxusda", title: "Challenge X", 
          subtitle: "USDA AI Evaluation Engine", subtitle2: "1st place", date: "Spring 2026", 
          body: "Built a modular Python evaluation pipeline to analyze real government helpdesk chatbot conversations", 
          links: ["sk-python","pr-usda"]
        },
{
          id: "c-cx", title: "Challenge X", 
          subtitle: "1st place", date: "2025", body: "Capture-the-flag security competition, team of three.", links: ["sk-python"]
        },
        /*{
          id: "c-hack", title: "AI Safety Hackathon", subtitle: "Finalist", date: "2026",
          body: "Built a prompt-injection detector in 48 hours.", links: ["r-inject"]
        }*/
      ]
    });
