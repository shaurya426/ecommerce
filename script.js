

// CART SYSTEM

let cartCount = 0;

function addCart() {

    cartCount++;

    document.getElementById("cartBtn").innerText =
    `🛒 Cart (${cartCount})`;

}

// PRODUCT FILTER

function filterProducts(category) {

    let cards =
    document.querySelectorAll(".card");

    cards.forEach(card => {

        if (category === "all") {

            card.style.display = "block";

        }

        else if (
            card.classList.contains(category)
        ) {

            card.style.display = "block";

        }

        else {

            card.style.display = "none";

        }

    });

}



// SHOP NOW BUTTON


const shopBtn =
document.querySelector(".shop-btn");

if(shopBtn){

    shopBtn.addEventListener("click", () => {

        document
        .getElementById("products")
        .scrollIntoView({
            behavior:"smooth"
        });

    });

}


// NEWSLETTER BUTTON


const subscribeBtn =
document.querySelector(".newsletter button");

if(subscribeBtn){

    subscribeBtn.addEventListener("click", () => {

        const email =
        document.querySelector(
            ".newsletter input"
        ).value;

        if(email === ""){

            alert(
            "Please enter your email"
            );

            return;
        }

        alert(
        "Thank you for subscribing!"
        );

    });

}



// PAGE LOADER ANIMATION


window.addEventListener(
"load",
() => {

    document.body.style.opacity =
    "1";

});



// CARD HOVER EFFECT


const cards =
document.querySelectorAll(".card");

cards.forEach(card => {

    card.addEventListener(
    "mouseenter",
    () => {

        card.style.transform =
        "translateY(-12px) scale(1.03)";

    });

    card.addEventListener(
    "mouseleave",
    () => {

        card.style.transform =
        "translateY(0) scale(1)";

    });

});


// NAVBAR SHADOW ON SCROLL


window.addEventListener(
"scroll",
() => {

    const nav =
    document.querySelector("nav");

    if(window.scrollY > 50){

        nav.style.boxShadow =
        "0 4px 20px rgba(0,0,0,0.3)";

    }

    else{

        nav.style.boxShadow =
        "none";

    }

});