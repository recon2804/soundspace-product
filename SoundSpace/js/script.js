//=== DOM ELEMENTS ===//

    /* device buttons */
    const deviceSwitcher = document.querySelectorAll(".device-switch-button")

    /*color selector */
    const colorSelector = document.querySelectorAll(".color-select-button")
    const selectedColor = document.getElementById("selected-color")
    const productImage = document.getElementById("product-photo-img")

    /* cart  button */
    const cartButton = document.getElementById("add-to-cart")

//=== BUTTONS ACTIVITIES ===//

    /* device switcher */
        /*active device */
        deviceSwitcher.forEach( (oneLink) => {
            oneLink.addEventListener("click", () => {
                deviceSwitcher.forEach( (oneLink) => {
                    oneLink.classList.remove("device-switch-active")
                })

                oneLink.classList.add("device-switch-active")
            })
        })

    /* color selector */
    colorSelector.forEach( (oneColor) => {
        oneColor.addEventListener("click", event => {
            colorSelector.forEach( (oneColor) => {
                oneColor.classList.remove("is-active-color")
            })

            oneColor.classList.add("is-active-color")
            if (event.target.id === "color-black") {
                selectedColor.textContent = "Černá"
                productImage.src = "file:///C:/Users/DZCP2TJ/Desktop/DK/SoundSpace/assets/images/headphones_black.svg"
            } else if(event.target.id === "color-beige") {
                selectedColor.textContent = "Béžová"
                productImage.src = "file:///C:/Users/DZCP2TJ/Desktop/DK/SoundSpace/assets/images/headphones_beige.svg"
            } else {
                selectedColor.textContent = "Zelená"
                productImage.src = "file:///C:/Users/DZCP2TJ/Desktop/DK/SoundSpace/assets/images/headphones_green.svg"
            }
        })
    })

    /* cart button text change */
    cartButton.addEventListener("click", () => {
        cartButton.textContent = "✓ Přidáno do košíku"
        setTimeout(() => {
            cartButton.textContent = "Přidat do košíku"
        }, 1500)
    })
