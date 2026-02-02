export function burgerMenu() {   

    const hamburgerBtn = document.querySelector("#hamburgerBtn");
    const closeHamburger = document.querySelector("#closeHamburger");
    const hamburgerMenu = document.querySelector("#hamburgerMenu");

    function toggleMobileMenu() {
        hamburgerMenu.classList.toggle("open");
    }

    hamburgerBtn.addEventListener("click",toggleMobileMenu);
    closeHamburger.addEventListener("click",toggleMobileMenu);    
}