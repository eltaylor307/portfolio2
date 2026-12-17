import { initComparisonSliders } from "./comparison.js"

export function initLightbox(allMedia, project) {
    let currentIndex = 0
    let zoomLevel = 1
    let panX = 0
    let panY = 0
    let isPanning = false
    let startX = 0
    let startY = 0
    let activePointerId = null

    const lightbox = document.createElement("div")
    lightbox.className = "lightbox"
    lightbox.innerHTML = `
        <button class="lightbox-close">&times;</button>
        <button class="lightbox-prev">&#10094;</button>
        <div class="lightbox-content"></div>
        <button class="lightbox-next">&#10095;</button>
    `
    document.body.appendChild(lightbox)

    const lightboxContent = lightbox.querySelector(".lightbox-content")

    function applyTransform() {
        const media = lightboxContent.querySelector("img, video")
        if (!media) return

        media.style.transform = `translate(${panX}px, ${panY}px) scale(${zoomLevel})`
    }

    function resetView() {
        zoomLevel = 1
        panX = 0
        panY = 0
        isPanning = false
        activePointerId = null
        applyTransform()
    }

    function attachPanEvents() {
        const media = lightboxContent.querySelector("img, video")
        if (!media) return

        media.addEventListener("pointerdown", e => {
            if (zoomLevel <= 1 || e.button !== 0) return

            e.preventDefault()

            activePointerId = e.pointerId
            media.setPointerCapture(activePointerId)

            isPanning = true
            startX = e.clientX - panX
            startY = e.clientY - panY

            media.style.transition = "none"
            lightboxContent.classList.add("panning")
        })

        media.addEventListener("pointermove", e => {
            if (!isPanning || e.pointerId !== activePointerId) return

            panX = e.clientX - startX
            panY = e.clientY - startY

            applyTransform()
        })

        media.addEventListener("pointerup", () => {
            isPanning = false
            activePointerId = null

            media.style.transition = "transform 0.15s ease"
            lightboxContent.classList.remove("panning")
        })

        media.addEventListener("pointercancel", () => {
            isPanning = false
            activePointerId = null
            lightboxContent.classList.remove("panning")
        })
    }

    function showMedia(index) {
        currentIndex = (index + allMedia.length) % allMedia.length
        const item = allMedia[currentIndex]

        zoomLevel = 1
        panX = 0
        panY = 0
        isPanning = false

        if (item.type === "image") {
            lightboxContent.innerHTML = `
                <div class="lightbox-media-wrapper">
                    <img src="${item.src}" alt="${item.alt || project.title}">
                    ${item.caption ? `<p class="lightbox-caption">${item.caption}</p>` : ""}
                </div>
            `
        }

        if (item.type === "video") {
            lightboxContent.innerHTML = `
                <div class="lightbox-media-wrapper">
                    <video controls autoplay loop>
                        <source src="${item.src}" type="video/mp4">
                    </video>
                    ${item.caption ? `<p class="lightbox-caption">${item.caption}</p>` : ""}
                </div>
            `
        }

        if (item.type === "comparison") {
            lightboxContent.innerHTML = `
                <div class="lightbox-media-wrapper">
                    <div class="comparison-slider lightbox-comparison-slider">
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

                    ${item.caption ? `<p class="lightbox-caption">${item.caption}</p>` : ""}
                </div>
            `

            initComparisonSliders(lightboxContent)
        }

        applyTransform()
        attachPanEvents()
    }

    function changeZoom(amount) {
        zoomLevel = Math.min(Math.max(zoomLevel + amount, 1), 4)

        if (zoomLevel === 1) {
            panX = 0
            panY = 0
        }

        applyTransform()
    }

    lightboxContent.addEventListener("wheel", e => {
        e.preventDefault()

        if (e.deltaY < 0) {
            changeZoom(0.15)
        } else {
            changeZoom(-0.15)
        }
    })

    document.querySelectorAll(".lightbox-trigger").forEach(trigger => {
        trigger.addEventListener("click", e => {
            if (e.target.classList.contains("comparison-range")) return

            showMedia(Number(trigger.dataset.index))
            lightbox.classList.add("active")
        })
    })

    lightbox.querySelector(".lightbox-close").addEventListener("click", () => {
        lightbox.classList.remove("active")
        resetView()
    })

    lightbox.querySelector(".lightbox-prev").addEventListener("click", () => {
        showMedia(currentIndex - 1)
    })

    lightbox.querySelector(".lightbox-next").addEventListener("click", () => {
        showMedia(currentIndex + 1)
    })

    document.addEventListener("keydown", e => {
        if (!lightbox.classList.contains("active")) return

        if (e.key === "Escape") {
            lightbox.classList.remove("active")
            resetView()
        }

        if (e.key === "ArrowLeft") {
            showMedia(currentIndex - 1)
        }

        if (e.key === "ArrowRight") {
            showMedia(currentIndex + 1)
        }
    })
}