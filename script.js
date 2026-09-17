// ==========================================
// LOGIN
// ==========================================

const loginForm = document.getElementById("loginForm");

if (loginForm) {

    loginForm.addEventListener("submit", function (event) {

        event.preventDefault();

        // Get values from login form
        const role = document.getElementById("role").value;

        const userId =
            document.getElementById("userId").value.trim();

        const password =
            document.getElementById("password").value;


        // Check if fields are empty
        if (role === "" || userId === "" || password === "") {

            alert("Please fill all fields!");

            return;
        }


        // Save login information
        localStorage.setItem("userId", userId);

        localStorage.setItem("role", role);


        // Redirect according to role

        if (role === "student") {

            window.location.href = "student-dashboard.html";

        }

        else if (role === "admin") {

            window.location.href = "admin-dashboard.html";

        }

    });

}


// ==========================================
// STUDENT WELCOME MESSAGE
// ==========================================

function showWelcomeMessage() {

    const userId =
        localStorage.getItem("userId");

    const welcomeMessage =
        document.getElementById("welcomeMessage");


    if (welcomeMessage && userId) {

        welcomeMessage.textContent =
            "Welcome, " + userId + " 👋";

    }

}

showWelcomeMessage();


// ==========================================
// ADMIN WELCOME MESSAGE
// ==========================================

function showAdminWelcome() {

    const userId =
        localStorage.getItem("userId");

    const adminWelcome =
        document.getElementById("adminWelcome");


    if (adminWelcome && userId) {

        adminWelcome.textContent =
            "Welcome, " + userId + " 👋";

    }

}

showAdminWelcome();


// ==========================================
// STUDENT DASHBOARD
// ==========================================

function startAnalysis() {

    window.location.href = "skill-analysis.html";

}


function viewSkills() {

    window.location.href = "profile.html";

}


// ==========================================
// ADMIN DASHBOARD
// ==========================================

function manageRoles() {

    window.location.href = "job-roles.html";

}


function manageSkills() {

    window.location.href = "skills.html";

}


function manageResources() {

    window.location.href = "resources.html";

}


// ==========================================
// NAVIGATION
// ==========================================

function goToStudentDashboard() {

    window.location.href = "student-dashboard.html";

}


function goToAdminDashboard() {

    window.location.href = "admin-dashboard.html";

}


// ==========================================
// LOGOUT
// ==========================================

function logout() {

    localStorage.removeItem("userId");

    localStorage.removeItem("role");

    window.location.href = "index.html";

}
// ==========================================
// JOB ROLE MANAGEMENT
// ==========================================

const jobRoleForm = document.getElementById("jobRoleForm");

if (jobRoleForm) {

    // Show already saved roles
    displayJobRoles();


    jobRoleForm.addEventListener("submit", function (event) {

        event.preventDefault();

        // Get role name
        const roleName =
            document.getElementById("roleName").value.trim();


        // Check empty input
        if (roleName === "") {

            alert("Please enter a job role!");

            return;
        }


        // Get old roles from localStorage
        let jobRoles =
            JSON.parse(localStorage.getItem("jobRoles")) || [];


        // Add new role
        jobRoles.push(roleName);


        // Save updated roles
        localStorage.setItem(
            "jobRoles",
            JSON.stringify(jobRoles)
        );


        // Clear input
        document.getElementById("roleName").value = "";


        // Show updated list
        displayJobRoles();


        alert("Job role added successfully!");

    });

}


// ==========================================
// DISPLAY JOB ROLES
// ==========================================

function displayJobRoles() {

    const roleList =
        document.getElementById("roleList");


    if (!roleList) {
        return;
    }


    // Get roles
    const jobRoles =
        JSON.parse(localStorage.getItem("jobRoles")) || [];


    // Clear old list
    roleList.innerHTML = "";


    // If no roles
    if (jobRoles.length === 0) {

        roleList.innerHTML =
            "<p>No job roles added yet.</p>";

        return;
    }


    // Display every role
    jobRoles.forEach(function (role, index) {

        const roleItem =
            document.createElement("div");

        roleItem.innerHTML =
            "<p>" +
            (index + 1) +
            ". " +
            role +
            "</p>";


        roleList.appendChild(roleItem);

    });

}
// ==========================================
// SKILL MANAGEMENT
// ==========================================

const skillForm = document.getElementById("skillForm");

if (skillForm) {

    loadJobRolesIntoSkillDropdown();

    displaySkills();


    skillForm.addEventListener("submit", function (event) {

        event.preventDefault();


        // Get values
        const skillName =
            document.getElementById("skillName").value.trim();

        const skillRole =
            document.getElementById("skillRole").value;

        const skillWeight =
            document.getElementById("skillWeight").value;


        // Validation
        if (
            skillName === "" ||
            skillRole === "" ||
            skillWeight === ""
        ) {

            alert("Please fill all fields!");

            return;
        }


        // Convert weight into number
        const weight = Number(skillWeight);


        // Check weight
        if (weight <= 0 || weight > 100) {

            alert("Weight must be between 1 and 100!");

            return;
        }


        // Get existing skills
        let skills =
            JSON.parse(localStorage.getItem("skills")) || [];


        // Create skill object
        const newSkill = {

            name: skillName,

            role: skillRole,

            weight: weight

        };


        // Add skill
        skills.push(newSkill);


        // Save skills
        localStorage.setItem(
            "skills",
            JSON.stringify(skills)
        );


        // Clear form
        document.getElementById("skillName").value = "";

        document.getElementById("skillRole").value = "";

        document.getElementById("skillWeight").value = "";


        // Display updated skills
        displaySkills();


        alert("Skill added successfully!");

    });

}


// ==========================================
// LOAD JOB ROLES INTO DROPDOWN
// ==========================================

function loadJobRolesIntoSkillDropdown() {

    const skillRole =
        document.getElementById("skillRole");


    if (!skillRole) {
        return;
    }


    // Get saved job roles
    const jobRoles =
        JSON.parse(localStorage.getItem("jobRoles")) || [];


    // Clear dropdown
    skillRole.innerHTML =
        '<option value="">Select Job Role</option>';


    // Add roles
    jobRoles.forEach(function (role) {

        const option =
            document.createElement("option");

        option.value = role;

        option.textContent = role;

        skillRole.appendChild(option);

    });

}


// ==========================================
// DISPLAY SAVED SKILLS
// ==========================================

function displaySkills() {

    const skillList =
        document.getElementById("skillList");


    if (!skillList) {
        return;
    }


    // Get saved skills
    const skills =
        JSON.parse(localStorage.getItem("skills")) || [];


    // Clear old list
    skillList.innerHTML = "";


    // No skills
    if (skills.length === 0) {

        skillList.innerHTML =
            "<p>No skills added yet.</p>";

        return;
    }


    // Display skills
    skills.forEach(function (skill, index) {

        const skillItem =
            document.createElement("div");


        skillItem.innerHTML =
            "<p>" +
            "<strong>" +
            (index + 1) +
            ". " +
            skill.name +
            "</strong>" +
            "<br>" +
            "Job Role: " +
            skill.role +
            "<br>" +
            "Weight: " +
            skill.weight +
            "</p>";


        skillList.appendChild(skillItem);

    });

}