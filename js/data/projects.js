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
        {
          id: "pr-cpsc1", title: "Recall Finder", subtitle: "CPSC Recall Finder", date: "Spring 2026",
          body: "Built an automated AI pipeline using Python and 2 AI models to identify recalled and banned products listed online",
          bullets:
            [
              "Processed 9,318 CPSC recall records and scraped listings from eBay and Craigslist across 10 U.S. cities",
              "Flagged 20,007 high-risk listings using Sentence Transformers for text similarity and CLIP for image recognition",
              "Identified 66 repeat offending sellers, demonstrating potential enforcement insights for CPSC",
              "Developed and deployed a lightweight Streamlit-based frontend/backend system with a real-time interactive dashboard for CPSC reviewers",
              "Presented the project to CPSC and received positive feedback on the system’s practical impact"
            ],
          links: ["sk-SQLite", "sk-sentence transformer", "sk-CLIP"]
        },
        {
          id: "pr-cpsc2", title: "HTS monitor", subtitle: "CPSC automated HTS monitor", date: "Fall 2026",
          body: "Built an automated tariff-code change monitor to observe changes to the U.S. tariff schedule; relevant to CPSC",
          bullets:
            [
              "Created a Chrome extension and a web report that alert staff to new releases and explain each change in plain English, using AI-written summaries with an automatic fact check against invented details."
            ],
          links: ["sk-chrome extension", "sk-JS","sk-HTML"]
        }
      ]
  },);

