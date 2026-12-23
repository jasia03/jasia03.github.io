// Certifications: a sidebar link, a big star in the graph, and its own page.
// Each item is a small star. Optional item fields:
//   subtitle, subtitle2, date, body, url, links (ids of related items)
addSection({
      id: "certifications", label: "Certifications", color: "#45aaf2",
      intro: "Courses and certificates.",
      items: [
        {
          id: "cert-ml", title: "data science", subtitle: "IBM data science professional certificate", subtitle2: "Coursera", date: "December 2023",
          links: ["sk-pytorch"]
        },
        {
          id: "cert-sec", title: "Teaching", subtitle: "Inclusive Teaching for STEM Graduate Students", subtitle2: "Mini-course", date: "April 2025",
          subtitle2: "Offered by the Stearns Center for Teaching and Learning at George Mason University"
        },
      ]
    });
