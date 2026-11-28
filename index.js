// Footer year
      document.getElementById("year").textContent = new Date().getFullYear();

      // Mobile menu
      const btn = document.querySelector(".menu-btn");
      const list = document.getElementById("nav-list");
      btn.addEventListener("click", () => {
        const open = list.classList.toggle("open");
        btn.setAttribute("aria-expanded", open);
      });
      list.addEventListener("click", (e) => {
        if (e.target.tagName === "A") {
          list.classList.remove("open");
          btn.setAttribute("aria-expanded", "false");
        }
      });

      // Highlight current section in nav
      const links = [...list.querySelectorAll("a")];
      const spy = new IntersectionObserver(
        (entries) => {
          entries.forEach((en) => {
            if (en.isIntersecting) {
              links.forEach((a) =>
                a.classList.toggle(
                  "on",
                  a.getAttribute("href") === "#" + en.target.id,
                ),
              );
            }
          });
        },
        { rootMargin: "-40% 0px -55% 0px" },
      );
      document
        .querySelectorAll("main section[id]")
        .forEach((s) => spy.observe(s));

      // Hero demo: each component "renders" in turn
      const data = [
        ["Navbar", "Layout"],
        ["Hero", "Section"],
        ["ProjectCard", "UI"],
        ["ContactForm", "Form"],
      ];
      const tbody = document.getElementById("rows");
      const run = document.getElementById("run");
      const render = () => {
        tbody.innerHTML = "";
        data.forEach(([id, src]) => {
          const tr = document.createElement("tr");
          tr.innerHTML = `<td>${id}</td><td>${src}</td><td><span class="st">pending</span></td>`;
          tbody.appendChild(tr);
        });
      };
      render();

      run.addEventListener("click", () => {
        run.disabled = true;
        render();
        const pills = tbody.querySelectorAll(".st");
        pills.forEach((p, i) =>
          setTimeout(
            () => {
              p.textContent = "✓ rendered";
              p.classList.add("ok");
              if (i === pills.length - 1) {
                run.disabled = false;
                run.textContent = "↻ Build again";
              }
            },
            450 * (i + 1),
          ),
        );
      });

      function handleViewProject() {
  alert(
    "This project is currently under development—only the frontend is complete. Due to confidentiality and sensitive information, it cannot be shared publicly, though I would be happy to showcase it during an interview."
  ).classList.add("alert");
};
