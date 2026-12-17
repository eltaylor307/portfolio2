import { projects } from "./projects.js"
import { loadHeader } from "./header.js"

const gallery = document.getElementById("project-gallery")

function renderProjects(activeTag = "All") {
    const filteredProjects = activeTag === "All"
        ? projects
        : projects.filter(project => project.tags?.includes(activeTag))

    gallery.innerHTML = filteredProjects.map(project => `
        <a class="project-card" href="project.html?id=${project.id}">
            <div class="project-card-image">
                <img src="${project.image}" alt="${project.title}">
                <div class="project-card-overlay">
                    <h3>${project.title}</h3>
                </div>
            </div>
        </a>
    `).join("")
}

// Read incoming ?tag= from URL (default to "All")
const initialTag = new URLSearchParams(window.location.search).get("tag") || "All"

// Change showTitle to false if you don't want the name bar displayed
loadHeader({showTitle: true, onFilterChange: (tag) => renderProjects(tag)})

renderProjects(initialTag)

// Handle browser Back/Forward buttons
window.addEventListener("popstate", () => {
    const currentTag = new URLSearchParams(window.location.search).get("tag") || "All"
    document.querySelectorAll(".filter-button").forEach(btn => {
        btn.classList.toggle("active", btn.dataset.tag === currentTag)
    })
    renderProjects(currentTag)
})
