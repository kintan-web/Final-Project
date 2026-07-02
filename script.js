// =========================
// FUNGSI PENCARIAN
// =========================

function cariLowongan(){

    let keyword =
    document.getElementById("searchInput").value;

    if(keyword.trim() === ""){

        alert("Masukkan kata kunci terlebih dahulu!");

    }else{

        alert("Mencari lowongan: " + keyword);

    }
}


// =========================
// COUNTER ANIMATION
// =========================

function animateValue(id, start, end, duration){

    let range = end - start;

    let current = start;

    let increment = end > start ? 1 : -1;

    let stepTime =
    Math.abs(Math.floor(duration / range));

    let obj =
    document.getElementById(id);

    let timer = setInterval(function(){

        current += increment;

        obj.innerHTML = current + "+";

        if(current === end){

            clearInterval(timer);

        }

    }, stepTime);
}


// =========================
// ANIMASI SAAT PAGE LOAD
// =========================

window.onload = function(){

    animateValue(
        "companyCounter",
        0,
        500,
        1500
    );

    animateValue(
        "studentCounter",
        0,
        2000,
        2000
    );

    animateValue(
        "jobCounter",
        0,
        1000,
        1800
    );

    // Hero Fade In

    const hero =
    document.querySelector(".hero");

    if(hero){

        hero.style.opacity = "0";
        hero.style.transform = "translateY(30px)";

        setTimeout(() => {

            hero.style.transition =
            "all .8s ease";

            hero.style.opacity = "1";
            hero.style.transform =
            "translateY(0)";

        }, 200);

    }

};


// =========================
// NAVBAR EFFECT ON SCROLL
// =========================

window.addEventListener("scroll", function(){

    const nav =
    document.querySelector("nav");

    if(window.scrollY > 50){

        nav.style.background =
        "rgba(30,58,138,.98)";

        nav.style.boxShadow =
        "0 15px 35px rgba(37,99,235,.35)";

        nav.style.padding =
        "15px 40px";

    }else{

        nav.style.background =
        "rgba(30,58,138,.92)";

        nav.style.boxShadow =
        "0 10px 25px rgba(37,99,235,.25)";

        nav.style.padding =
        "18px 40px";

    }

});


// =========================
// SEARCH ENTER SUPPORT
// =========================

const searchInput =
document.getElementById("searchInput");

if(searchInput){

    searchInput.addEventListener(
        "keypress",
        function(event){

            if(event.key === "Enter"){

                cariLowongan();

            }

        }
    );

}