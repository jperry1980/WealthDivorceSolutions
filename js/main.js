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

// =========================================
// BROTHERHOOD STORY POPUPS
// =========================================

document.addEventListener("DOMContentLoaded", () => {

    const stories = [
        {
            button: '[data-story="snowboarding"]',
            dialog: "#snowboarding-dialog"
        },
        {
            button: '[data-story="sliced-back"]',
            dialog: "#sliced-back-dialog"
        },
        {
            button: '[data-story="glc-canyon-push"]',
            dialog: "#glc-canyon-push-dialog"
        },
        {
            button: '[data-story="new-york-pivot"]',
            dialog: "#new-york-pivot-dialog"
        },
        {
            button: '[data-story="tesla-model-s"]',
            dialog: "#tesla-model-s-dialog"
        }
    ];

    stories.forEach((story) => {

        const openButton = document.querySelector(story.button);
        const dialog = document.querySelector(story.dialog);

        if (!openButton || !dialog) {
            return;
        }

        const closeButtons = dialog.querySelectorAll(
            ".story-dialog__close, .story-dialog__done"
        );

        // Open the selected story.
        openButton.addEventListener("click", () => {
            dialog.showModal();
        });

        // Close using the close buttons.
        closeButtons.forEach((button) => {
            button.addEventListener("click", () => {
                dialog.close();
            });
        });

        // Close when clicking the backdrop.
        dialog.addEventListener("click", (event) => {
            if (event.target === dialog) {
                dialog.close();
            }
        });

    });

});
