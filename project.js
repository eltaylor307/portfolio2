import { projects } from "./projects.js"
import { initLightbox } from "./lightbox.js"
import { initComparisonSliders } from "./comparison.js"
import { loadHeader } from "./header.js"

// Change showTitle to false if you don't want the name bar displayed
loadHeader({ showTitle: false })

const container = document.getElementById("project-container")

const params = new URLSearchParams(window.location.search)
const projectId = params.get("id")

const project = projects.find(p => p.id === projectId)

if (!project) {
    container.innerHTML = "<p>Project not found.</p>"
} else {
    const allMedia = project.media.flatMap(group => group.items)

    container.innerHTML = `
        <section class="project-hero">
            <img class="project-hero-image" src="${project.heroImage || project.image}" alt="${project.title}" />
            <div class="project-hero-overlay">
                <div class="project-hero-content">
                    <h1>${project.title}</h1>
                    <p>${project.description}</p>
                </div>
            </div>
        </section>

        <section class="project-detail">
            ${project.statement ? `
                <section class="project-statement">
                    <h3>${project.statement}</h3>
                </section>
            ` : ""}

            <div class="project-media">
                ${project.media.map(group => `
                    <div class="media-group ${group.layout}">
                        ${group.items.map(item => {
                            const mediaIndex = allMedia.indexOf(item)

                            let content = ""

                            if (item.type === "image") {
                                content = `
                                    <img
                                        src="${item.src}"
                                        alt="${item.alt || project.title}"
                                        class="lightbox-trigger"
                                        data-index="${mediaIndex}"
                                    />
                                `
                            }

                            if (item.type === "video") {
                                content = `
                                    <video muted autoplay controls loop>
                                        <source src="${item.src}" type="video/mp4">
                                    </video>
                                `
                            }

                            if (item.type === "comparison") {
                                content = `
                                    <div class="comparison-slider lightbox-trigger" data-index="${mediaIndex}">
                                        <img
                                            class="comparison-image comparison-after"
                                            src="${item.after}"
                                            alt="${item.alt || project.title}"
                                        />

                                        
                                        <img
                                            class="comparison-image comparison-before"
                                            src="${item.before}"
                                            alt="${item.alt || project.title}"
                                        />

                                        <input
                                            type="range"
                                            min="0"
                                            max="100"
                                            value="50"
                                            class="comparison-range"
                                            aria-label="Before and after comparison slider"
                                        />

                                        <div class="comparison-line"></div>
                                    </div>
                                `
                            }

                            if (item.type === "embed") {
                                content = `
                                    <div class="embed-wrapper">
                                        <iframe
                                            src="${item.src}"
                                            title="${item.title || project.title}"
                                            allowfullscreen
                                            allow="fullscreen; gamepad; autoplay"
                                            loading="lazy"
                                        ></iframe>
                                    </div>
                                `
                            }

                            return `
                                <figure class="project-media-item">
                                    ${content}
                                    ${item.caption ? `<figcaption>${item.caption}</figcaption>` : ""}
                                </figure>
                            `
                        }).join("")}
                    </div>
                `).join("")}
            </div>
        </section>
    `

    initComparisonSliders()
    initLightbox(allMedia, project)
}