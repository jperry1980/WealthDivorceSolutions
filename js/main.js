// Small, accessible mobile navigation toggle.
const menuToggle = document.querySelector(".menu-toggle");
const primaryNavigation = document.querySelector("#primary-navigation");

if (menuToggle && primaryNavigation) {
    menuToggle.addEventListener("click", () => {
        const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
        menuToggle.setAttribute("aria-expanded", String(!isOpen));
        primaryNavigation.classList.toggle("is-open", !isOpen);
    });
}

/* =========================================
   PROFESSIONAL CREDENTIAL POPUPS
========================================= */

document.addEventListener("DOMContentLoaded", () => {
    const dialog = document.querySelector("#credential-dialog");

    if (!dialog) return;

    const title = dialog.querySelector("#credential-title");
    const description = dialog.querySelector("#credential-description");
    const closeButtons = dialog.querySelectorAll(
        ".credential-dialog__close, .credential-dialog__done"
    );

    const credentials = {
        cfp: {
            title: "CERTIFIED FINANCIAL PLANNER®",
            description:
                "CFP® certification covers comprehensive personal financial planning, including investment planning, retirement, taxes, insurance, and estate planning. CFP® professionals must meet established education, examination, experience, and ethics requirements."
        },

        cdfa: {
            title: "CERTIFIED DIVORCE FINANCIAL ANALYST®",
            description:
                "CDFA® professionals specialize in the financial aspects of divorce. They analyze financial information and compare potential settlement scenarios to help clients understand the possible short- and long-term financial implications of their decisions."
        },

        apma: {
            title: "ACCREDITED PORTFOLIO MANAGEMENT ADVISOR",
            description:
                "The APMA designation relates to portfolio management and investment planning. It represents specialized education in investment portfolios and their management. The designation's exact name and mark should be confirmed before publication."
        }
    };

    document.querySelectorAll("[data-credential]").forEach((button) => {
        button.addEventListener("click", () => {
            const credential = credentials[button.dataset.credential];

            if (!credential) return;

            title.textContent = credential.title;
            description.textContent = credential.description;

            dialog.showModal();
        });
    });

    closeButtons.forEach((button) => {
        button.addEventListener("click", () => {
            dialog.close();
        });
    });

    dialog.addEventListener("click", (event) => {
        if (event.target === dialog) {
            dialog.close();
        }
    });
});

