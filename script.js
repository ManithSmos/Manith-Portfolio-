const projects = [
  {
    id: 1,
    title: "AURA — Fashion E-Commerce Storefront",
    category: "web",
    date: "Feb 2026",
    coverClass: "cover-1",
    label: "E-Commerce",
    stack: ["HTML", "CSS", "JavaScript"],
    summary: "Responsive fashion storefront under BY MR.Manith BOUTIQUE featuring partner brand catalogs (Zando, Ten Eleventh, 361, Routine), live search, cart sidebar, and QR checkout.",
    details: [
      "Built responsive product grids and partner brand filtering across Zando, Ten Eleventh, 361, and Routine.",
      "Implemented client-side live search filtering and a dynamic slide-out shopping cart sidebar.",
      "Added admin inventory controls and a streamlined QR code checkout workflow."
    ]
  },
  {
    id: 2,
    title: "TITAN VELOCITY — Sports E-Commerce",
    category: "fullstack",
    date: "Feb 2026",
    coverClass: "cover-2",
    label: "Full-Stack",
    stack: ["PHP", "MySQL", "HTML/CSS"],
    summary: "Sports equipment e-commerce platform with full product CRUD management, session-based shopping cart state, and QR code payment checkout.",
    details: [
      "Developed complete PHP product CRUD operations backed by a relational MySQL schema.",
      "Managed persistent shopping cart state and order tracking across user sessions.",
      "Integrated QR code payment checkout tailored for local e-commerce workflows."
    ]
  },
  {
    id: 3,
    title: "Product Inventory & Customer App",
    category: "fullstack",
    date: "May 2026",
    coverClass: "cover-3",
    label: "Laravel MVC",
    stack: ["Laravel", "MySQL", "PHP"],
    summary: "Full-stack MVC web application engineered in Laravel for centralized product inventory tracking and customer record management.",
    details: [
      "Built structured Laravel MVC controllers, models, and Blade views for full CRUD operations.",
      "Normalized relational MySQL tables to keep product stock and customer records consistent.",
      "Designed clean form validation and responsive management dashboards."
    ]
  },
  {
    id: 4,
    title: "Task Manager Web Application",
    category: "fullstack",
    date: "May 2026",
    coverClass: "cover-4",
    label: "ASP.NET Core",
    stack: ["ASP.NET Core MVC", "EF Core", "SQL Server"],
    summary: "Database-driven task management web application built with ASP.NET Core MVC and Entity Framework Core connected to SQL Server.",
    details: [
      "Connected ASP.NET Core MVC directly to SQL Server via Entity Framework Core migrations.",
      "Implemented structured task creation, status updates, and organized listing views.",
      "Followed clean MVC separation for maintainability and scalability."
    ]
  },
  {
    id: 5,
    title: "Personal Developer Portfolio",
    category: "web",
    date: "Oct 2026",
    coverClass: "cover-5",
    label: "Portfolio & CI/CD",
    stack: ["HTML", "CSS", "JavaScript", "CI/CD"],
    summary: "Modern developer portfolio website showcasing full-stack, desktop, and database projects with automated CI/CD deployment.",
    details: [
      "Designed with an obsidian-navy aurora interface, glassmorphism spotlight cards, and light/dark themes.",
      "Includes interactive project architecture modals, category filtering, and print-ready CV styles.",
      "Configured for streamlined deployment via GitHub and Vercel CI/CD workflows."
    ]
  },
  {
    id: 6,
    title: "Book Store Management System",
    category: "systems",
    date: "Feb 2026",
    coverClass: "cover-6",
    label: "C# Console",
    stack: ["C#", ".NET"],
    summary: "Multi-file C# console application supporting category filtering, real-time inventory valuation, and sales tracking.",
    details: [
      "Architected across multiple C# modules separating data models, inventory logic, and console UI.",
      "Added category filtering and real-time stock valuation calculations.",
      "Built sales tracking routines to summarize transactions accurately."
    ]
  },
  {
    id: 7,
    title: "Milk Tea & Coffee Shop Spec",
    category: "systems",
    date: "Sep 2026",
    coverClass: "cover-7",
    label: "System Design",
    stack: ["UML", "DFD", "3NF"],
    summary: "Comprehensive system specification and presentation deck detailing stock tracking, role-based access control, and sales reporting.",
    details: [
      "Authored UML and Data Flow Diagrams mapping end-to-end point-of-sale and inventory flows.",
      "Defined role-based permissions separating staff operations from administrative controls.",
      "Structured 3NF relational database planning for sales reporting and stock reconciliation."
    ]
  },
  {
    id: 8,
    title: "Office Consumables Stock Control",
    category: "systems",
    date: "Oct 2026",
    coverClass: "cover-8",
    label: "Excel System",
    stack: ["Microsoft Excel"],
    summary: "Structured inventory and price-list control workbook tracking A4 80g paper and Ricoh/Canon printer and copier consumables.",
    details: [
      "Organized SKUs for A4 80g paper, Ricoh B&W toner, and Canon color toners.",
      "Tracked technical replacement parts including OPC drums, cleaning blades, spuch rollers, and charging rollers.",
      "Built structured price lists and stock control views for daily office operations."
    ]
  }
];

const grid = document.getElementById("projectsGrid");
const filterBtns = document.querySelectorAll(".filter-btn");
const themeToggle = document.getElementById("themeToggle");
const printBtn = document.getElementById("printBtn");
const modal = document.getElementById("projectModal");
const closeModalBtn = document.getElementById("closeModal");

function renderProjects(filter = "all") {
  const list = filter === "all" ? projects : projects.filter((p) => p.category === filter);
  grid.innerHTML = list
    .map(
      (p) => `
      <article class="spotlight-card project-card">
        <div class="project-cover ${p.coverClass}">
          <span class="cover-badge">${p.label}</span>
          <div class="cover-title">${p.title.split(" — ")[0]}</div>
        </div>
        <div class="project-body">
          <div class="project-meta">
            <span>${p.date}</span>
            <span>${p.stack.join(" • ")}</span>
          </div>
          <h3>${p.title}</h3>
          <p>${p.summary}</p>
          <div class="project-actions">
            <div class="chip-group">
              ${p.stack.slice(0, 2).map((s) => `<span class="chip">${s}</span>`).join("")}
            </div>
            <button class="btn" data-id="${p.id}">Details</button>
          </div>
        </div>
      </article>
    `
    )
    .join("");

  bindSpotlight();
  grid.querySelectorAll("button[data-id]").forEach((btn) => {
    btn.addEventListener("click", () => openModal(Number(btn.dataset.id)));
  });
}

function openModal(id) {
  const p = projects.find((item) => item.id === id);
  if (!p) return;
  document.getElementById("modalTitle").textContent = p.title;
  document.getElementById("modalMeta").textContent = `${p.date} — ${p.stack.join(" • ")}`;
  document.getElementById("modalSummary").textContent = p.summary;
  document.getElementById("modalDetails").innerHTML = p.details.map((d) => `<li>${d}</li>`).join("");
  modal.classList.add("open");
}

function bindSpotlight() {
  document.querySelectorAll(".spotlight-card").forEach((card) => {
    card.addEventListener("mousemove", (e) => {
      const rect = card.getBoundingClientRect();
      card.style.setProperty("--mouse-x", `${e.clientX - rect.left}px`);
      card.style.setProperty("--mouse-y", `${e.clientY - rect.top}px`);
    });
  });
}

filterBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    filterBtns.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    renderProjects(btn.dataset.filter);
  });
});

themeToggle.addEventListener("click", () => {
  const root = document.documentElement;
  const isLight = root.getAttribute("data-theme") === "light";
  root.setAttribute("data-theme", isLight ? "dark" : "light");
  themeToggle.textContent = isLight ? "Light" : "Dark";
});

printBtn.addEventListener("click", () => window.print());
closeModalBtn.addEventListener("click", () => modal.classList.remove("open"));
modal.addEventListener("click", (e) => {
  if (e.target === modal) modal.classList.remove("open");
});

renderProjects();
