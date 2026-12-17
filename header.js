import { projects } from "./projects.js"

const allTags = [...new Set(["All", "About", "3D Modeling",  ...projects.flatMap(project => project.tags || [])])]


export function loadHeader({ showTitle = true, onFilterChange = null } = {}) {
    const params = new URLSearchParams(window.location.search)
    const activeTag = params.get("tag") || "All"

    const headerHTML = `
        <header class="header">
            ${showTitle ? `
                <div class="title">
                    <a href="index.html" class="home-link">
                        <img class="headerWordmark" src="/images/wordmarkWhite.png" />
                    </a>
                </div>
            ` : ""}
            <nav id="project-filters" class="project-filters">
                ${allTags.map(tag => {
                    const href = tag === "All" ? "index.html" : `index.html?tag=${encodeURIComponent(tag)}`
                    const isActive = onFilterChange && tag === activeTag ? "active" : ""
                    return `<a href="${href}" class="filter-button ${isActive}" data-tag="${tag}">${tag}</a>`
                }).join("")}
            </nav>
        </header>
    `

    document.body.insertAdjacentHTML("afterbegin", headerHTML)

    // On index.html, intercept clicks to filter without reloading the page
    if (onFilterChange) {
        document.querySelectorAll(".filter-button").forEach(link => {
            link.addEventListener("click", (e) => {
                e.preventDefault()
                const selectedTag = link.dataset.tag

                document.querySelectorAll(".filter-button").forEach(btn => btn.classList.remove("active"))
                link.classList.add("active")

                const newUrl = selectedTag === "All" ? "index.html" : `index.html?tag=${encodeURIComponent(selectedTag)}`
                window.history.pushState({ tag: selectedTag }, "", newUrl)

                onFilterChange(selectedTag)
            })
        })
    }
}
