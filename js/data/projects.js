// Projects: a sidebar link, a big star in the graph, and its own page.
// Each item is a small star. Optional item fields:
//   subtitle, subtitle2, date, body, url, links (ids of related items)
addSection(
  {
    id: "projects", label: "Projects", color: "#26de81",
    intro: "Things I built.",
    items:
      [
        {
          id: "pr-usda", title: "AI eval engine", subtitle: "USDA AI Evaluation Engine", date: "Spring 2026",
          body: "Built a modular Python evaluation pipeline to analyze real government helpdesk chatbot conversations.",
          bullets:
            [
              "Manually annotated and curated a golden dataset to address limited labeled data availability",
              "Implemented LLM-as-judge scoring with Claude API and developed an automated reporting system",
              "Delivered 6 actionable recommendations and presented findings to USDA leadership"
            ],
          links: ["sk-python", "sk-llm api"]
        },
        /*{
          id: "p-shield", title: "PromptShield", subtitle: "Browser extension", date: "2026",
          body: "Warns users when a web page hides instructions aimed at AI assistants.",
          links: ["sk-js", "r-inject"]
        },
        {
          id: "p-viz", title: "Attack Visualizer", subtitle: "Web app", date: "2025",
          body: "Interactive demo that shows adversarial examples step by step.",
          links: ["sk-js", "adv-robust"]
        }*/
      ]
  },);

