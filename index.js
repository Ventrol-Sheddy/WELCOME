/* =========================================
   SAFECHILD KENYA
   Main JavaScript
   ========================================= */


document.addEventListener("DOMContentLoaded", () => {

  /* =========================================
     MOBILE MENU
     ========================================= */

  const menuBtn = document.getElementById("menuBtn");
  const mainNav = document.getElementById("mainNav");


  if (menuBtn && mainNav) {

    menuBtn.addEventListener("click", () => {

      mainNav.classList.toggle("open");

      const opened = mainNav.classList.contains("open");

      menuBtn.setAttribute(
        "aria-expanded",
        opened ? "true" : "false"
      );

    });


    /* Close mobile menu after selecting a link */

    const navLinks = mainNav.querySelectorAll("a");

    navLinks.forEach(link => {

      link.addEventListener("click", () => {

        mainNav.classList.remove("open");

        menuBtn.setAttribute(
          "aria-expanded",
          "false"
        );

      });

    });

  }


  /* =========================================
     HELP SEARCH
     ========================================= */

  const searchInput =
    document.getElementById("helpSearch");

  const helpCards =
    document.querySelectorAll(".help-card");

  const noResults =
    document.getElementById("noResults");


  if (searchInput) {

    searchInput.addEventListener("input", () => {

      const searchText =
        searchInput.value
          .toLowerCase()
          .trim();

      let visibleCards = 0;


      helpCards.forEach(card => {

        const searchableText =
          (
            card.dataset.search +
            " " +
            card.textContent
          ).toLowerCase();


        const matches =
          searchableText.includes(searchText);


        if (matches) {

          card.style.display = "";

          visibleCards++;

        } else {

          card.style.display = "none";

        }

      });


      if (noResults) {

        noResults.style.display =
          visibleCards === 0
            ? "block"
            : "none";

      }

    });

  }


  /* =========================================
     CURRENT YEAR
     ========================================= */

  const year =
    document.getElementById("year");


  if (year) {

    year.textContent =
      new Date().getFullYear();

  }


  /* =========================================
     SAFETY CONFIRMATION FOR EXTERNAL LINKS
     ========================================= */

  const externalLinks =
    document.querySelectorAll(
      'a[target="_blank"]'
    );


  externalLinks.forEach(link => {

    link.addEventListener("click", () => {

      console.log(
        "Opening official external support resource."
      );

    });

  });


  /* =========================================
     DO NOT STORE PERSONAL CHILD INFORMATION
     =========================================

     This site intentionally does not use:

     localStorage
     sessionStorage
     cookies for case information
     child profiles
     names
     addresses
     school information
     case reports

     This is deliberate because a child-protection
     website must handle sensitive information very
     carefully.
     ========================================= */

});