export function initComparisonSliders(scope = document) {
    scope.querySelectorAll(".comparison-slider").forEach(slider => {
        const range = slider.querySelector(".comparison-range")
        const beforeImage = slider.querySelector(".comparison-before")
        const line = slider.querySelector(".comparison-line")

        function updateSlider() {
            const value = range.value

            beforeImage.style.clipPath = `inset(0 ${100 - value}% 0 0)`
            line.style.left = `${value}%`
        }

        range.addEventListener("input", updateSlider)
        updateSlider()
    })
}