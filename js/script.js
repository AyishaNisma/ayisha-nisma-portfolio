// ============================================
// AYISHA NISMA PORTFOLIO
// Main JavaScript
// ============================================

document.addEventListener("DOMContentLoaded", () => {

    // ============================================
    // SMOOTH NAVIGATION
    // ============================================

    const links = document.querySelectorAll('a[href^="#"]');

    links.forEach(link => {

        link.addEventListener("click", function (event) {

            // Project arrows are handled separately
            if (this.classList.contains("project-arrow")) {
                event.preventDefault();
                return;
            }

            const targetId = this.getAttribute("href");

            if (!targetId || targetId === "#") {
                return;
            }

            const target = document.querySelector(targetId);

            if (target) {

                event.preventDefault();

                target.scrollIntoView({
                    behavior: "smooth",
                    block: "start"
                });

            }

        });

    });


    // ============================================
    // PROJECT DETAILS
    // ============================================

    const projectItems = document.querySelectorAll(".project-item");

    const projectData = {

        // ========================================
        // INTELLIWATT
        // ========================================

        intelliwatt: {

            category: "AI / MACHINE LEARNING",

            title: "IntelliWatt",

            github:
                "https://github.com/AyishaNisma/IntelliWatt",

            description:
                "A smart campus energy management system that analyzes campus energy consumption and uses machine learning to support energy forecasting, monitoring and sustainability-focused decision making.",

            features: [

                "Campus energy consumption monitoring",

                "Machine learning based energy prediction",

                "Random Forest regression model",

                "Interactive energy management dashboard",

                "Campus energy visualization",

                "PDF-based energy report generation",

                "Login and dashboard interface"

            ],

            tech:
                "Python · Flask · Pandas · NumPy · Scikit-learn · Random Forest · HTML · CSS · JavaScript",

            result:
                "The Random Forest model achieved a Train R² score of 0.9194 and a Test R² score of 0.6778, with a MAE of 124.63 and RMSE of 161.87."

        },


        // ========================================
        // SYMPTOSCAN
        // ========================================

        symptoscan: {

            category: "DEEP LEARNING",

            title: "SymptoScan",

            github:
                "https://github.com/AyishaNisma/SymptoScan",

            description:
                "A deep learning based healthcare assistant that analyzes user symptoms, predicts possible diseases and provides a risk assessment through an interactive healthcare interface.",

            features: [

                "Symptom-based disease prediction",

                "MLP-based deep learning model",

                "High, Medium and Low risk assessment",

                "Five disease-specific prediction modules",

                "General health information section",

                "AI-powered healthcare chatbot",

                "Prediction and interaction history"

            ],

            tech:
                "Python · Deep Learning · MLP · Flask · MongoDB · NumPy · Pandas · Scikit-learn",

            result:
                "Developed an interactive healthcare assistant that combines symptom-based prediction, risk assessment, conversational assistance and historical tracking in a single platform."

        },


        // ========================================
        // HIREWISE
        // ========================================

        hirewise: {

            category: "GENERATIVE AI / LLM",

            title: "HireWise",

            github:
                "https://github.com/AyishaNisma/HireWise",

            description:
                "An AI-powered placement assistant that helps students analyze their resumes, prepare for interviews and understand their placement readiness using large language model capabilities.",

            features: [

                "AI-powered resume analysis",

                "Resume and job-role alignment insights",

                "ATS-style resume evaluation",

                "Mock interview preparation",

                "AI-generated interview questions",

                "Placement readiness insights",

                "Fallback rule-based analysis when the AI service is unavailable"

            ],

            tech:
                "Python · React · Flask · LLM · NLP · Gemini API · Tailwind CSS",

            result:
                "Built an end-to-end AI placement assistant that combines resume analysis, interview preparation and placement-readiness guidance into a single platform."

        },


        // ========================================
        // RESQMEAL
        // ========================================

        resqmeal: {

            category: "MACHINE LEARNING",

            title: "ResQMeal",

            github:
                "https://github.com/AyishaNisma/ResQMeal-AI",

            description:
                "A machine learning based food rescue system designed to reduce food waste by predicting spoilage risk, prioritizing pickups and estimating the number of servings that can be rescued.",

            features: [

                "Food spoilage risk prediction",

                "Pickup priority prediction",

                "Estimated servings prediction",

                "Machine learning based decision support",

                "Food rescue and donation optimization",

                "Data preprocessing and feature engineering"

            ],

            tech:
                "Python · Pandas · NumPy · Scikit-learn · Machine Learning · Data Science",

            result:
                "The system achieved 0.88 accuracy for spoilage risk prediction, 0.93 accuracy for pickup priority prediction and an MAE of 1.67 for estimated servings."

        },


        // ========================================
        // ART GALLERY
        // ========================================

        artgallery: {

            category: "FULL STACK / DATABASE",

            title: "Art Gallery",

            github:
                "https://github.com/AyishaNisma/Art-Gallery",

            description:
                "A full-stack art gallery management system developed to organize and manage artwork, artist and gallery information through a structured web application.",

            features: [

                "Artwork management",

                "Artist information management",

                "Gallery data organization",

                "CRUD-based application workflow",

                "MySQL database integration",

                "Flask backend",

                "Web-based management interface"

            ],

            tech:
                "Python · Flask · MySQL · HTML · CSS · SQL",

            result:
                "Built a structured full-stack application connecting a Flask backend with a MySQL database to manage gallery-related information through a web interface."

        }

    };


    // ============================================
    // CREATE PROJECT MODAL
    // ============================================

    const modal = document.createElement("div");

    modal.className = "project-modal";

    modal.setAttribute("aria-hidden", "true");

    modal.innerHTML = `

        <div class="project-modal-overlay"></div>

        <div
            class="project-modal-content"
            role="dialog"
            aria-modal="true"
            aria-labelledby="modal-project-title"
        >

            <button
                class="project-modal-close"
                type="button"
                aria-label="Close project"
            >
                ×
            </button>


            <span class="modal-category"></span>


            <h2
                class="modal-title"
                id="modal-project-title"
            ></h2>


            <p class="modal-description"></p>


            <div class="modal-section">

                <span class="modal-label">
                    KEY FEATURES
                </span>

                <ul class="modal-features"></ul>

            </div>


            <div class="modal-section">

                <span class="modal-label">
                    TECHNOLOGY
                </span>

                <p class="modal-tech"></p>

            </div>


            <div class="modal-section">

                <span class="modal-label">
                    RESULTS / IMPACT
                </span>

                <p class="modal-result"></p>

            </div>


            <div class="modal-actions">

                <a
                    class="modal-github"
                    href="#"
                    target="_blank"
                    rel="noopener noreferrer"
                >
                    VIEW ON GITHUB

                    <span>↗</span>

                </a>

            </div>

        </div>

    `;


    document.body.appendChild(modal);


    // ============================================
    // OPEN PROJECT
    // ============================================

    function openProject(projectId) {

        const project = projectData[projectId];

        if (!project) {
            console.warn(
                "Project not found:",
                projectId
            );

            return;
        }


        // Category

        modal.querySelector(
            ".modal-category"
        ).textContent = project.category;


        // Title

        modal.querySelector(
            ".modal-title"
        ).textContent = project.title;


        // Description

        modal.querySelector(
            ".modal-description"
        ).textContent = project.description;


        // Technology

        modal.querySelector(
            ".modal-tech"
        ).textContent = project.tech;


        // Result

        modal.querySelector(
            ".modal-result"
        ).textContent = project.result;


        // GitHub

        const githubButton =
            modal.querySelector(".modal-github");

        githubButton.href = project.github;


        // Features

        const featuresList =
            modal.querySelector(".modal-features");

        featuresList.innerHTML = "";


        project.features.forEach(feature => {

            const li =
                document.createElement("li");

            li.textContent = feature;

            featuresList.appendChild(li);

        });


        // Show modal

        modal.classList.add("active");

        modal.setAttribute(
            "aria-hidden",
            "false"
        );


        // Prevent background scrolling

        document.body.classList.add(
            "modal-open"
        );

    }


    // ============================================
    // CLOSE PROJECT
    // ============================================

    function closeProject() {

        modal.classList.remove("active");

        modal.setAttribute(
            "aria-hidden",
            "true"
        );


        // Restore background scrolling

        document.body.classList.remove(
            "modal-open"
        );

    }


    // ============================================
    // PROJECT CLICK EVENTS
    // ============================================

    projectItems.forEach(item => {

        item.addEventListener(
            "click",
            event => {

                /*
                 * Prevent any anchor inside the
                 * project card from navigating.
                 */

                event.preventDefault();


                const projectId =
                    item.getAttribute(
                        "data-project"
                    );


                openProject(projectId);

            }
        );


        // ========================================
        // KEYBOARD ACCESSIBILITY
        // ========================================

        item.addEventListener(
            "keydown",
            event => {

                if (
                    event.key === "Enter" ||
                    event.key === " "
                ) {

                    event.preventDefault();


                    const projectId =
                        item.getAttribute(
                            "data-project"
                        );


                    openProject(projectId);

                }

            }
        );

    });


    // ============================================
    // CLOSE BUTTON
    // ============================================

    modal
        .querySelector(".project-modal-close")
        .addEventListener(
            "click",
            closeProject
        );


    // ============================================
    // CLICK OUTSIDE MODAL
    // ============================================

    modal
        .querySelector(".project-modal-overlay")
        .addEventListener(
            "click",
            closeProject
        );


    // ============================================
    // ESCAPE KEY
    // ============================================

    document.addEventListener(
        "keydown",
        event => {

            if (
                event.key === "Escape" &&
                modal.classList.contains("active")
            ) {

                closeProject();

            }

        }
    );

});