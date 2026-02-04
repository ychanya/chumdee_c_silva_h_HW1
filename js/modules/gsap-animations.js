export function gsapAnimations() {  
     
    gsap.registerPlugin(ScrollToPlugin);
    const scrollLinks = document.querySelectorAll(".scroll-link");

    function scrollLink(event) { 
        event.preventDefault(); 
        // console.log(event.currentTarget.hash)
        gsap.to(window, {
            duration: 1.5, 
            scrollTo: {
                y: event.currentTarget.hash, 
                offsetY: 130
            },
            ease: "power3.inOut"
        });
    }

    scrollLinks.forEach(link => link.addEventListener("click", scrollLink));
}