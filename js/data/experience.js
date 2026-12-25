// Experience: a sidebar link, a big star in the graph, and its own page.
// Each item is a small star. Optional item fields:
//   subtitle, subtitle2, date, body, url, links (ids of related items)
addSection({
      id: "experience", label: "Work Experience", color: "#fd79a8",
      intro: "Where I've worked.",
      items: [
        {
          id: "x-osse", title: "Student Assistant", subtitle: "Graduate Student Assistant",
          subtitle2: "Office of Outreach, Success and Student Engagement (OSSE), George Mason University, Fairfax, VA", date: "2025 – 2026",
          body: "Provided front line support to students and staff, addressing inquiries and resolving issues efficiently, Supported OSSE events by handling setup, attendee check-ins, food distribution, and communicating event purpose and resources",
          links: ["?", "*"]
        },
        /*{
          id: "x-intern", title: "Security Intern", subtitle: "Example Corp", date: "Summer 2025",
          body: "Built tools that scan ML pipelines for risky dependencies.", links: ["sk-python", "sk-pytorch"]
        }*/
      ]
    },);
