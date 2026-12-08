//=== DOM ELEMENTS ===//
    /*color selector */
    const colorContainer = document.querySelector(".color-select-buttons")
    const colorSelector = [...document.querySelectorAll(".color-select-button")]
    const selectedColor = document.getElementById("selected-color")
    const productImage = document.getElementById("product-photo-img")

    /* cart  button */
    const cartButton = document.getElementById("add-to-cart")

//=== BUTTONS ACTIVITIES ===//
    /* color selector */
    const changeColor = (button) => {
        if (!button) {
            return
        }
    

    colorSelector.forEach( (oneColor) => {
        oneColor.classList.remove("is-active-color")
    })

    button.classList.add("is-active-color")
    selectedColor.textContent = button.dataset.color
    productImage.src = button.dataset.image
    }

    colorContainer.addEventListener("click", (event) => {
        const button = event.target.closest(".color-select-button")
        changeColor(button)
    })

    /* cart button text change */
    cartButton.addEventListener("click", () => {
        cartButton.disabled = true
        cartButton.textContent = "✓ Přidáno do košíku"
        
        setTimeout(() => {
            cartButton.textContent = "Přidat do košíku"
            cartButton.disabled = false
        }, 1500)

    })
