document.addEventListener("DOMContentLoaded", function () {

    const menuToggle =
        document.getElementById("menuToggle");

    const navMenu =
        document.getElementById("navMenu");


    if (menuToggle && navMenu) {

        menuToggle.addEventListener("click", function () {

            navMenu.classList.toggle("active");

        });

    }


    /*
        Simple performance measurement.

        This is only for demonstration.
        For your actual report use Lighthouse/
        PageSpeed Insights as the primary evidence.
    */

    if ("performance" in window) {

        window.addEventListener("load", function () {

            const navigation =
                performance.getEntriesByType("navigation")[0];

            if (navigation) {

                const loadTime =
                    navigation.loadEventEnd -
                    navigation.startTime;

                console.log(
                    "Page load time:",
                    Math.round(loadTime),
                    "ms"
                );

            }

        });

    }

});