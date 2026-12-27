// Competitions: a sidebar link, a big star in the graph, and its own page.
// Each item is a small star. Optional item fields:
//   subtitle, subtitle2, date, body, url, links (ids of related items)
addSection({
      id: "competitions", label: "Competitions", color: "#f7b731",
      intro: "Hackathons and challenges.",
      items: [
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
        }
      ]
    });
