// ==========================================
// 1. INTERNSHIP DATA
// ==========================================

const internships = [

    {
        id: "INT-101",
        title: "Frontend Intern",
        domain: "Full Stack Development",
        mode: "Remote",
        location: "India",
        skills: ["HTML", "CSS", "JavaScript"],
        openings: 3
    },

    {
        id: "INT-102",
        title: "API Engineering Intern",
        domain: "Full Stack Development",
        mode: "Hybrid",
        location: "Pune",
        skills: ["Node.js", "SQL", "Testing"],
        openings: 2
    },

    {
        id: "INT-103",
        title: "UI/UX Intern",
        domain: "UI/UX",
        mode: "Remote",
        location: "India",
        skills: ["Figma", "Research", "Accessibility"],
        openings: 1
    },

    {
        id: "INT-104",
        title: "Data Analyst Intern",
        domain: "Data Analytics",
        mode: "On-site",
        location: "Bengaluru",
        skills: ["Excel", "SQL", "Data Visualisation"],
        openings: 2
    },

    {
        id: "INT-105",
        title: "Security Operations Intern",
        domain: "Cyber Security",
        mode: "Remote",
        location: "India",
        skills: ["Linux", "Logs", "Networking"],
        openings: 1
    }

];


// ==========================================
// 2. DOM ELEMENTS
// ==========================================

const internshipGrid = document.getElementById("internshipGrid");

const searchInput = document.getElementById("searchInput");

const domainFilter = document.getElementById("domainFilter");

const modeFilter = document.getElementById("modeFilter");

const resetBtn = document.getElementById("resetBtn");

const resultCount = document.getElementById("resultCount");

const loadingState = document.getElementById("loadingState");

const emptyState = document.getElementById("emptyState");

const errorState = document.getElementById("errorState");

const retryBtn = document.getElementById("retryBtn");


// Details Dialog Elements

const detailsDialog = document.getElementById("detailsDialog");

const dialogDetails = document.getElementById("dialogDetails");

const closeDialog = document.getElementById("closeDialog");


// Application Dialog Elements

const applicationDialog = document.getElementById("applicationDialog");

const applicationForm = document.getElementById("applicationForm");

const closeApplicationDialog = document.getElementById("closeApplicationDialog");

const applicationInternshipTitle = document.getElementById("applicationInternshipTitle");

const internshipIdInput = document.getElementById("internshipId");

const formMessage = document.getElementById("formMessage");


// ==========================================
// 3. HELPER FUNCTION
// ==========================================

// Escape HTML to prevent HTML injection.

function escapeHTML(value) {

    return String(value).replace(/[&<>"']/g, character => {

        const entities = {

            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#39;"

        };

        return entities[character];

    });

}


// ==========================================
// 4. POPULATE DOMAIN FILTER
// ==========================================

function populateDomains() {

    const domains = [...new Set(
        internships.map(internship => internship.domain)
    )];

    domains.forEach(domain => {

        const option = document.createElement("option");

        option.value = domain;

        option.textContent = domain;

        domainFilter.appendChild(option);

    });

}


// ==========================================
// 5. CREATE INTERNSHIP CARD
// ==========================================

function createInternshipCard(internship) {

    const card = document.createElement("article");

    card.className = "internship-card";

    const skillsHTML = internship.skills.map(skill => {

        return `<span class="skill">${escapeHTML(skill)}</span>`;

    }).join("");


    card.innerHTML = `

        <div class="card-top">

            <div class="company-icon">
                ${escapeHTML(internship.title.charAt(0))}
            </div>

            <span class="mode">
                ${escapeHTML(internship.mode)}
            </span>

        </div>

        <h3>${escapeHTML(internship.title)}</h3>

        <p class="domain">
            ${escapeHTML(internship.domain)}
        </p>

        <div class="card-info">

            <span>📍 ${escapeHTML(internship.location)}</span>

            <span>${internship.openings} Openings</span>

        </div>

        <div class="skills">
            ${skillsHTML}
        </div>

        <button
            class="card-btn"
            type="button"
            data-id="${escapeHTML(internship.id)}"
        >
            View Details →
        </button>

    `;

    return card;

}


// ==========================================
// 6. RENDER INTERNSHIP CARDS
// ==========================================

function renderInternships(data) {

    internshipGrid.innerHTML = "";

    data.forEach(internship => {

        const card = createInternshipCard(internship);

        internshipGrid.appendChild(card);

    });


    resultCount.textContent =
        `${data.length} internship${data.length !== 1 ? "s" : ""} found`;


    emptyState.classList.toggle("hidden", data.length !== 0);

    internshipGrid.classList.toggle("hidden", data.length === 0);

}


// ==========================================
// 7. SEARCH AND FILTER
// ==========================================

function filterInternships() {

    const searchValue = searchInput.value.toLowerCase().trim();

    const selectedDomain = domainFilter.value;

    const selectedMode = modeFilter.value;


    const filteredInternships = internships.filter(internship => {

        const searchableText = [

            internship.title,

            internship.domain,

            internship.location,

            ...internship.skills

        ].join(" ").toLowerCase();


        const matchesSearch =
            searchableText.includes(searchValue);


        const matchesDomain =
            selectedDomain === "all" ||
            internship.domain === selectedDomain;


        const matchesMode =
            selectedMode === "all" ||
            internship.mode === selectedMode;


        return matchesSearch && matchesDomain && matchesMode;

    });


    renderInternships(filteredInternships);

}


// ==========================================
// 8. RESET FILTERS
// ==========================================

function resetFilters() {

    searchInput.value = "";

    domainFilter.value = "all";

    modeFilter.value = "all";

    filterInternships();

}


// ==========================================
// 9. SHOW INTERNSHIP DETAILS
// ==========================================

function showInternshipDetails(id) {

    const internship = internships.find(item => item.id === id);

    if (!internship) return;


    dialogDetails.innerHTML = `

        <span class="badge">
            ${escapeHTML(internship.domain)}
        </span>

        <h2>${escapeHTML(internship.title)}</h2>

        <p>
            <strong>Internship ID:</strong>
            ${escapeHTML(internship.id)}
        </p>

        <p>
            <strong>Work Mode:</strong>
            ${escapeHTML(internship.mode)}
        </p>

        <p>
            <strong>Location:</strong>
            ${escapeHTML(internship.location)}
        </p>

        <p>
            <strong>Openings:</strong>
            ${internship.openings}
        </p>

        <h3>Required Skills</h3>

        <div class="skills">

            ${internship.skills.map(skill =>

                `<span class="skill">${escapeHTML(skill)}</span>`

            ).join("")}

        </div>

        <p>
            Explore this opportunity and develop your
            professional skills.
        </p>

        <button
            class="primary-btn apply-btn"
            id="applyNowBtn"
            type="button"
            data-id="${escapeHTML(internship.id)}"
        >
            Apply Now →
        </button>

    `;


    detailsDialog.showModal();

}


// ==========================================
// 10. OPEN APPLICATION FORM
// ==========================================

dialogDetails.addEventListener("click", event => {

    if (event.target.id !== "applyNowBtn") return;


    const internshipId = event.target.dataset.id;

    const internship = internships.find(
        item => item.id === internshipId
    );

    if (!internship) return;


    // Reset previous form values.

    applicationForm.reset();

    formMessage.textContent = "";

    formMessage.className = "";


    // Store selected internship ID.

    internshipIdInput.value = internship.id;


    // Display internship title.

    applicationInternshipTitle.textContent =
        `Applying for: ${internship.title}`;


    // Close details dialog.

    detailsDialog.close();


    // Open application dialog.

    applicationDialog.showModal();


    // Focus on first input.

    document.getElementById("applicantName").focus();

});


// ==========================================
// 11. CLOSE DETAILS DIALOG
// ==========================================

closeDialog.addEventListener("click", () => {

    detailsDialog.close();

});


// Close details dialog by clicking backdrop.

detailsDialog.addEventListener("click", event => {

    if (event.target === detailsDialog) {

        detailsDialog.close();

    }

});


// ==========================================
// 12. CLOSE APPLICATION DIALOG
// ==========================================

closeApplicationDialog.addEventListener("click", () => {

    applicationDialog.close();

});


// ==========================================
// 13. SUBMIT APPLICATION
// ==========================================

applicationForm.addEventListener("submit", event => {

    event.preventDefault();


    // Check browser validation.

    if (!applicationForm.reportValidity()) return;


    // Get form values.

    const formData = new FormData(applicationForm);


    const application = {

        applicationId: crypto.randomUUID(),

        internshipId: formData.get("internshipId"),

        applicantName: formData.get("applicantName").trim(),

        applicantEmail: formData.get("applicantEmail").trim().toLowerCase(),

        applicantPhone: formData.get("applicantPhone").trim(),

        resumeUrl: formData.get("resumeUrl").trim(),

        coverLetter: formData.get("coverLetter").trim(),

        appliedAt: new Date().toISOString()

    };


    // Get existing applications.

    let applications = [];

    try {

        applications = JSON.parse(
            localStorage.getItem("applications") || "[]"
        );

        if (!Array.isArray(applications)) {
            throw new Error("Invalid stored application data");
        }

    } catch (error) {

        formMessage.textContent =
            "Unable to access saved applications. Please try again.";

        formMessage.className = "form-error";

        return;

    }


    // Check duplicate applications.

    const alreadyApplied = applications.some(item =>

        item.internshipId === application.internshipId &&

        item.applicantEmail === application.applicantEmail

    );


    if (alreadyApplied) {

        formMessage.textContent =
            "You have already applied for this internship.";

        formMessage.className = "form-error";

        return;

    }


    // Save application.

    try {

        applications.push(application);

        localStorage.setItem(
            "applications",
            JSON.stringify(applications)
        );

    } catch (error) {

        formMessage.textContent =
            "Unable to save your application. Please try again.";

        formMessage.className = "form-error";

        return;

    }


    // Show success message.

    formMessage.textContent =
        "Your application has been submitted successfully!";

    formMessage.className = "form-success";


    // Reset form after successful submission.

    applicationForm.reset();

    internshipIdInput.value = application.internshipId;

});


// ==========================================
// 14. LOADING AND ERROR STATES
// ==========================================

function loadInternships() {

    loadingState.classList.remove("hidden");

    errorState.classList.add("hidden");

    emptyState.classList.add("hidden");

    internshipGrid.classList.add("hidden");

    resultCount.textContent = "Loading opportunities...";


    setTimeout(() => {

        try {

            if (!Array.isArray(internships)) {

                throw new Error("Invalid internship data");

            }


            loadingState.classList.add("hidden");

            renderInternships(internships);

        }

        catch (error) {

            loadingState.classList.add("hidden");

            errorState.classList.remove("hidden");

            resultCount.textContent =
                "Unable to load internships.";

            console.error(
                "Internship loading failed:",
                error.message
            );

        }

    }, 500);

}


// ==========================================
// 15. EVENT LISTENERS
// ==========================================

searchInput.addEventListener("input", filterInternships);

domainFilter.addEventListener("change", filterInternships);

modeFilter.addEventListener("change", filterInternships);

resetBtn.addEventListener("click", resetFilters);

retryBtn.addEventListener("click", loadInternships);


// Event delegation for View Details buttons.

internshipGrid.addEventListener("click", event => {

    const button = event.target.closest("[data-id]");

    if (!button) return;

    showInternshipDetails(button.dataset.id);

});


// ==========================================
// 16. INITIALIZE APPLICATION
// ==========================================

function init() {

    populateDomains();

    loadInternships();

}

init();