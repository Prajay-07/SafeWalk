const sections = document.querySelectorAll(".fade-in");

window.addEventListener("scroll", () => {

    sections.forEach(section => {

        const sectionTop = section.getBoundingClientRect().top;

        const trigger = window.innerHeight - 100;

        if(sectionTop < trigger){

            section.classList.add("show");

        }

    });

});

