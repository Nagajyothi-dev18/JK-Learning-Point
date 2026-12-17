
"use strict";

/* =========================================
   1. LOGIN AND LOGOUT
========================================= */

function updateAuthLink() {
    const authLink = document.getElementById("authLink");

    if (!authLink) return;

    const isLoggedIn =
        localStorage.getItem("isLoggedIn") === "true";

    authLink.textContent = isLoggedIn ? "Logout" : "Login";
}

function logout() {
    if (confirm("Do you want to log out?")) {
        localStorage.setItem("isLoggedIn", "false");
        alert("You have been logged out.");
        window.location.href = "index.html";
    }
}
function setupAuthentication() {
    const authLink = document.getElementById("authLink");

    updateAuthLink();

    if (!authLink) return;

    authLink.addEventListener("click", function (event) {
        const isLoggedIn =
            localStorage.getItem("isLoggedIn") === "true";

        if (isLoggedIn) {
            event.preventDefault();
            logout();
        }
        // If not logged in, the link follows its normal href.
    });

    /*
      Protect only pages that need login.

      Add this to a protected page's body:
      <body data-require-login="true">

      Do not add it to public tutorial pages.
    */
    const requiresLogin =
        document.body.dataset.requireLogin === "true";

    if (
        requiresLogin &&
        localStorage.getItem("isLoggedIn") !== "true"
    ) {
        alert("Please log in first.");
        window.location.href = "index.html";
    }
}


/* =========================================
   2. NAVIGATION SUBMENU
========================================= */

function toggleSubmenu(event, id) {
    if (event) {
        event.preventDefault();
        event.stopPropagation();
    }

    const selectedSubmenu = document.getElementById(id);

    if (!selectedSubmenu) {
        console.warn("Submenu not found:", id);
        return;
    }

    const wasOpen = selectedSubmenu.classList.contains("show");

    document.querySelectorAll(".submenu").forEach(function (menu) {
        menu.classList.remove("show");
    });

    if (!wasOpen) {
        selectedSubmenu.classList.add("show");
    }
}

function setupSubmenus() {
    document.addEventListener("click", function (event) {
        if (!event.target.closest(".navbar-menu")) {
            document.querySelectorAll(".submenu").forEach(function (menu) {
                menu.classList.remove("show");
            });
        }
    });
}


/* =========================================
   3. HORIZONTAL SUB-NAVIGATION SCROLLING
========================================= */

function setupSubnavScrolling() {
    const subnav = document.getElementById("subnav");
    const leftBtn = document.getElementById("scroll_left_btn");
    const rightBtn = document.getElementById("scroll_right_btn");

    // Stop if this page does not contain sub-navigation.
    if (!subnav) return;

    function updateScrollButtons() {
        const maxScrollLeft =
            subnav.scrollWidth - subnav.clientWidth;

        if (leftBtn) {
            leftBtn.style.display =
                subnav.scrollLeft > 0 ? "block" : "none";
        }

        if (rightBtn) {
            rightBtn.style.display =
                subnav.scrollLeft < maxScrollLeft - 1
                    ? "block"
                    : "none";
        }
    }

    let scrollInterval = null;

    function scrollSubnav(direction) {
        stopScrolling();

        scrollInterval = setInterval(function () {
            subnav.scrollLeft += direction * 15;
            updateScrollButtons();
        }, 15);
    }

    function stopScrolling() {
        if (scrollInterval !== null) {
            clearInterval(scrollInterval);
            scrollInterval = null;
        }
    }

    if (leftBtn) {
        leftBtn.addEventListener("mousedown", function () {
            scrollSubnav(-1);
        });

        leftBtn.addEventListener("mouseup", stopScrolling);
        leftBtn.addEventListener("mouseleave", stopScrolling);

        leftBtn.addEventListener("touchstart", function (event) {
            event.preventDefault();
            scrollSubnav(-1);
        }, { passive: false });

        leftBtn.addEventListener("touchend", stopScrolling);
    }

    if (rightBtn) {
        rightBtn.addEventListener("mousedown", function () {
            scrollSubnav(1);
        });

        rightBtn.addEventListener("mouseup", stopScrolling);
        rightBtn.addEventListener("mouseleave", stopScrolling);

        rightBtn.addEventListener("touchstart", function (event) {
            event.preventDefault();
            scrollSubnav(1);
        }, { passive: false });

        rightBtn.addEventListener("touchend", stopScrolling);
    }

    // Drag to scroll with a mouse.
    let isDragging = false;
    let startX = 0;
    let scrollLeftPosition = 0;

    subnav.addEventListener("mousedown", function (event) {
        isDragging = true;
        startX = event.pageX - subnav.offsetLeft;
        scrollLeftPosition = subnav.scrollLeft;
    });

    subnav.addEventListener("mouseleave", function () {
        isDragging = false;
    });

    subnav.addEventListener("mouseup", function () {
        isDragging = false;
    });

    subnav.addEventListener("mousemove", function (event) {
        if (!isDragging) return;

        event.preventDefault();

        const currentX = event.pageX - subnav.offsetLeft;
        const distance = (currentX - startX) * 1.5;

        subnav.scrollLeft = scrollLeftPosition - distance;

        updateScrollButtons();
    });

    subnav.addEventListener("scroll", updateScrollButtons);
    window.addEventListener("resize", updateScrollButtons);

    updateScrollButtons();
}


/* =========================================
   4. TUTORIAL TABS
========================================= */

function openCity(event, cityName) {
    const selectedContent = document.getElementById(cityName);

    if (!selectedContent) {
        console.warn("Tab content not found:", cityName);
        return;
    }

    const tabContents =
        document.getElementsByClassName("tabcontent");

    const tabLinks =
        document.getElementsByClassName("tablinks");

    // Hide all tab contents.
    for (let i = 0; i < tabContents.length; i++) {
        tabContents[i].style.display = "none";
    }

    // Remove active class from all tab buttons.
    for (let i = 0; i < tabLinks.length; i++) {
        tabLinks[i].classList.remove("active");
    }

    // Show the selected tab.
    selectedContent.style.display = "block";

    // Activate the clicked tab button.
    if (event && event.currentTarget) {
        event.currentTarget.classList.add("active");
    }
}

function setupDefaultTab() {
    const defaultTab = document.getElementById("defaultOpen");

    if (defaultTab) {
        defaultTab.click();
    }
}


/* =========================================
   5. DROPDOWN CONTENT
========================================= */

function setupDropdowns() {
    const dropdownButtons =
        document.querySelectorAll(".tablinks");

    dropdownButtons.forEach(function (button) {
        const dropdownContent = button.nextElementSibling;

        // Only handle actual dropdown elements.
        // Normal tab buttons should not be handled here.
        if (
            !dropdownContent ||
            !dropdownContent.classList.contains("dropdown-content")
        ) {
            return;
        }

        button.addEventListener("click", function (event) {
            event.preventDefault();

            const isOpen =
                dropdownContent.style.display === "block";

            // Close other dropdowns.
            document.querySelectorAll(".dropdown-content").forEach(
                function (dropdown) {
                    dropdown.style.display = "none";
                }
            );

            document.querySelectorAll(".tablinks").forEach(
                function (item) {
                    item.classList.remove("active");
                }
            );

            if (!isOpen) {
                dropdownContent.style.display = "block";
                button.classList.add("active");
            }
        });
    });
}


/* =========================================
   6. LIVE SEARCH DATA
========================================= */

const searchData = [

    // HTML topics
    {
        title: "HTML",
        description: "HTML Tutorial",
        page: "html_tutorial.html"
    },
    {
        title: "HTML Structure",
        description: "Learn HTML Structure",
        page: "html_tutorial.html",
        id: "HTML-Structure"
    },
    {
        title: "HTML Doctypes",
        description: "Learn HTML Doctypes",
        page: "html_tutorial.html",
        id: "HTML-Doctypes"
    },
    {
        title: "HTML Elements",
        description: "Learn HTML Elements",
        page: "html_tutorial.html",
        id: "HTML-Elements"
    },
    {
        title: "HTML Tags",
        description: "Learn HTML Tags",
        page: "html_tutorial.html",
        id: "HTML-Tags"
    },
    {
        title: "HTML Attributes",
        description: "Learn HTML Attributes",
        page: "html_tutorial.html",
        id: "HTML-Attributes"
    },
    {
        title: "HTML Head and Title",
        description: "Learn HTML Head and Title",
        page: "html_tutorial.html",
        id: "HTML-Head & Title"
    },
    {
        title: "HTML Headings",
        description: "Learn HTML Headings",
        page: "html_tutorial.html",
        id: "HTML-Headings"
    },
    {
        title: "HTML Formatting",
        description: "Learn HTML Formatting",
        page: "html_tutorial.html",
        id: "HTML-Formatting"
    },
    {
        title: "HTML Tables",
        description: "Learn HTML Tables",
        page: "html_tutorial.html",
        id: "HTML-Tables"
    },
    {
        title: "HTML Images",
        description: "Learn HTML Images",
        page: "html_tutorial.html",
        id: "HTML-Images"
    },
    {
        title: "HTML Multimedia",
        description: "Learn HTML Multimedia",
        page: "html_tutorial.html",
        id: "HTML-Multimedia"
    },
    {
        title: "HTML Links",
        description: "Learn HTML Links",
        page: "html_tutorial.html",
        id: "HTML-Links"
    },
    {
        title: "HTML Lists",
        description: "Learn HTML Lists",
        page: "html_tutorial.html",
        id: "HTML-Lists"
    },
    {
        title: "HTML Forms",
        description: "Learn HTML Forms",
        page: "html_tutorial.html",
        id: "HTML-Forms"
    },
    {
        title: "HTML Input Types",
        description: "Learn HTML Input Types",
        page: "html_tutorial.html",
        id: "HTML-Input Types"
    },
    {
        title: "HTML Semantic Elements",
        description: "Learn HTML Semantic Elements",
        page: "html_tutorial.html",
        id: "HTML-Semantic"
    },
    {
        title: "HTML Meta Tags",
        description: "Learn HTML Meta Tags",
        page: "html_tutorial.html",
        id: "HTML-Meta Tags"
    },
    {
        title: "HTML Block and Inline Elements",
        description: "Learn HTML Block and Inline Elements",
        page: "html_tutorial.html",
        id: "HTML-Block & Inline Elements"
    },

    // C topics
    {
        title: "C Tutorial",
        description: "Learn C Programming",
        page: "c_tutorial.html"
    },
    {
        title: "History of C",
        description: "Learn History of C",
        page: "c_tutorial.html",
        id: "History of C"
    },
    {
        title: "C Features",
        description: "Learn Features of C",
        page: "c_tutorial.html",
        id: "Features of C"
    },
    {
        title: "C Structure",
        description: "Learn Structure of C Program",
        page: "c_tutorial.html",
        id: "Structure of C program"
    },
    {
        title: "C Character Set",
        description: "Learn C Character Set",
        page: "c_tutorial.html",
        id: "C character"
    },
    {
        title: "C Set",
        description: "Learn C Character Set",
        page: "c_tutorial.html",
        id: "set"
    },
    {
        title: "C Tokens",
        description: "Learn C Tokens",
        page: "c_tutorial.html",
        id: "Tokens"
    },
    {
        title: "C Constants",
        description: "Learn C Constants",
        page: "c_tutorial.html",
        id: "Constants"
    },
    {
        title: "C Variables",
        description: "Learn C Variables",
        page: "c_tutorial.html",
        id: "Variables"
    }
];


/* =========================================
   7. HIGHLIGHT SEARCH TEXT
========================================= */

function highlightText(container, originalText, searchText) {
    const lowerText = originalText.toLowerCase();

    let start = 0;
    let matchIndex;

    while (
        (matchIndex = lowerText.indexOf(searchText, start)) !== -1
    ) {
        // Text before the match.
        container.appendChild(
            document.createTextNode(
                originalText.slice(start, matchIndex)
            )
        );

        // Highlight matching text.
        const strong = document.createElement("strong");

        strong.textContent = originalText.slice(
            matchIndex,
            matchIndex + searchText.length
        );

        container.appendChild(strong);

        start = matchIndex + searchText.length;
    }

    // Remaining text.
    container.appendChild(
        document.createTextNode(originalText.slice(start))
    );
}


/* =========================================
   8. LIVE SEARCH FUNCTIONALITY
========================================= */

function setupLiveSearch() {
    const searchInput = document.getElementById("searchInput");
    const searchResults = document.getElementById("searchResults");

    // Search may not exist on every page.
    if (!searchInput || !searchResults) return;

    searchInput.addEventListener("input", function () {
        const searchText =
            searchInput.value.trim().toLowerCase();

        searchResults.replaceChildren();

        if (searchText.length === 0) {
            searchResults.style.display = "none";
            return;
        }

        const results = searchData.filter(function (item) {
            const searchableText = [
                item.title,
                item.description,
                item.keywords || ""
            ].join(" ").toLowerCase();

            return searchableText.includes(searchText);
        });

        if (results.length === 0) {
            const message = document.createElement("div");

            message.className = "search-item";
            message.textContent = "No results found";

            searchResults.appendChild(message);
            searchResults.style.display = "block";

            return;
        }

        results.forEach(function (item) {
            const resultItem = document.createElement("div");
            resultItem.className = "search-item";

            const title = document.createElement("div");
            title.className = "search-title";

            highlightText(title, item.title, searchText);

            const description = document.createElement("div");
            description.className = "search-description";
            description.textContent = item.description;

            resultItem.append(title, description);

            resultItem.addEventListener("click", function () {
                if (item.page && item.id) {
                    // Open the page and navigate to the section.
                    window.location.href =
                        item.page + "#" + encodeURIComponent(item.id);

                } else if (item.page) {
                    // Open the main tutorial page.
                    window.location.href = item.page;

                } else if (item.id) {
                    // Scroll to a section on the current page.
                    const section =
                        document.getElementById(item.id);

                    if (section) {
                        section.scrollIntoView({
                            behavior: "smooth",
                            block: "start"
                        });

                        history.pushState(
                            null,
                            "",
                            "#" + encodeURIComponent(item.id)
                        );
                    } else {
                        console.error(
                            "Section ID not found:",
                            item.id
                        );
                    }
                }

                searchResults.style.display = "none";
                searchInput.value = "";
            });

            searchResults.appendChild(resultItem);
        });

        searchResults.style.display = "block";
    });

    // Close results when clicking outside the search area.
    document.addEventListener("click", function (event) {
        if (
            !searchInput.contains(event.target) &&
            !searchResults.contains(event.target)
        ) {
            searchResults.style.display = "none";
        }
    });

    // Allow Escape key to close the results.
    searchInput.addEventListener("keydown", function (event) {
        if (event.key === "Escape") {
            searchResults.style.display = "none";
            searchInput.blur();
        }
    });
}


/* =========================================
   9. INITIALIZE ALL FEATURES
========================================= */

document.addEventListener("DOMContentLoaded", function () {
    setupAuthentication();
    setupSubmenus();
    setupSubnavScrolling();
    setupDefaultTab();
    setupDropdowns();
    setupLiveSearch();
});
