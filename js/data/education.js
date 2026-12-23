// Education: a sidebar link, a big star in the graph, and its own page.
// Each item is a small star. Optional item fields:
//   subtitle, subtitle2, date, body, url, links (ids of related items)
addSection({
      id: "education", label: "Education", color: "#ff9f43",
      intro: "Where I studied and what I focused on.",
      items: [
        {
          id: "ms", title: "MSc",
          subtitle: "George Mason University",
          //subtitle2: "GPA 3.9",
          date: "2026 – (expected) August 2027",
          body: "Master of science in Computer Science",
          //Relevant classes :  on database management, data mining, introduction to crtytography",
        },
        {
          id: "Certificate",
          title: "Certificate",
          subtitle: "George Mason University",
          date: "2025-2026",
          body: "Computing Foundations Graduate Certificate. Relevant classes : Comp Prog Foundations I, Math Foundations of Comp I, Mathematical Foundations of CS, Comp Systems and Sys Prog",
          //links: ["sk-crypto"] 
        },
        {
          id: "bs",
          title: "BSc",
          subtitle: "BRAC University", date: "2018 – 2023",
          body: "Bachelor of science in Computer Science. Relevant classes : Natural Language Processing, Computer Networks, System Analysis and Design, Digital Logic Design, Automata and Computability"
        }
      ]
    },);

