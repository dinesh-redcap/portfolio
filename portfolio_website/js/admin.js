// Check authentication
if (!localStorage.getItem('isLoggedIn')) {
    window.location.href = 'index.html';
}

// Load current content
let siteContent = JSON.parse(localStorage.getItem('portfolioContent')) || {
    personal: {
        name: "Alex Chen",
        title: "Full Stack Developer & UI/UX Designer",
        bio: "Building beautiful, functional web applications with modern technologies.",
        email: "alex.chen@cyberdev.com",
        location: "San Francisco, CA"
    },
    skills: {
        frontend: ["React", "Vue", "HTML5", "CSS3", "JavaScript"],
        backend: ["Node.js", "Python", "MongoDB", "PostgreSQL"],
        design: ["Figma", "Adobe XD", "Prototyping", "User Testing"]
    },
    projects: [],
    social: {
        github: "",
        linkedin: "",
        twitter: ""
    }
};

document.addEventListener('DOMContentLoaded', () => {
    loadAdminData();
    displaySkills();
    displayProjects();
});

function loadAdminData() {
    document.getElementById('editName').value = siteContent.personal.name;
    document.getElementById('editTitle').value = siteContent.personal.title;
    document.getElementById('editBio').value = siteContent.personal.bio;
    document.getElementById('editEmail').value = siteContent.personal.email;
    document.getElementById('editLocation').value = siteContent.personal.location;
    
    document.getElementById('editGithub').value = siteContent.social.github || '';
    document.getElementById('editLinkedin').value = siteContent.social.linkedin || '';
    document.getElementById('editTwitter').value = siteContent.social.twitter || '';
}

function savePersonalInfo() {
    siteContent.personal = {
        name: document.getElementById('editName').value,
        title: document.getElementById('editTitle').value,
        bio: document.getElementById('editBio').value,
        email: document.getElementById('editEmail').value,
        location: document.getElementById('editLocation').value
    };
    saveToLocalStorage();
    alert('Personal information saved!');
}

function saveSocialLinks() {
    siteContent.social = {
        github: document.getElementById('editGithub').value,
        linkedin: document.getElementById('editLinkedin').value,
        twitter: document.getElementById('editTwitter').value
    };
    saveToLocalStorage();
    alert('Social links saved!');
}

function displaySkills() {
    displaySkillCategory('frontend', siteContent.skills.frontend);
    displaySkillCategory('backend', siteContent.skills.backend);
    displaySkillCategory('design', siteContent.skills.design);
}

function displaySkillCategory(category, skills) {
    const container = document.getElementById(`${category}SkillsList`);
    container.innerHTML = skills.map((skill, index) => `
        <span class="admin-skill-tag">
            ${skill}
            <button onclick="removeSkill('${category}', ${index})">×</button>
        </span>
    `).join('');
}

function addSkill(category) {
    const input = document.getElementById(`new${category.charAt(0).toUpperCase() + category.slice(1)}Skill`);
    const skill = input.value.trim();
    if (skill) {
        siteContent.skills[category].push(skill);
        saveToLocalStorage();
        displaySkillCategory(category, siteContent.skills[category]);
        input.value = '';
    }
}

function removeSkill(category, index) {
    siteContent.skills[category].splice(index, 1);
    saveToLocalStorage();
    displaySkillCategory(category, siteContent.skills[category]);
}

function displayProjects() {
    const container = document.getElementById('projectsList');
    container.innerHTML = siteContent.projects.map((project, index) => `
        <div class="project-item">
            <h4>${project.title}</h4>
            <p>${project.description}</p>
            <p><strong>Technologies:</strong> ${project.technologies.join(', ')}</p>
            <button class="btn btn-secondary btn-small" onclick="editProject(${index})">Edit</button>
            <button class="btn btn-secondary btn-small" onclick="removeProject(${index})">Remove</button>
        </div>
    `).join('');
}

function addProject() {
    const project = {
        title: document.getElementById('newProjectTitle').value,
        description: document.getElementById('newProjectDesc').value,
        technologies: document.getElementById('newProjectTech').value.split(',').map(t => t.trim()),
        image: document.getElementById('newProjectImage').value || '',
        link: document.getElementById('newProjectLink').value || '#'
    };
    
    if (project.title && project.description) {
        siteContent.projects.push(project);
        saveToLocalStorage();
        displayProjects();
        
        // Clear form
        document.getElementById('newProjectTitle').value = '';
        document.getElementById('newProjectDesc').value = '';
        document.getElementById('newProjectTech').value = '';
        document.getElementById('newProjectImage').value = '';
        document.getElementById('newProjectLink').value = '';
    }
}

function removeProject(index) {
    if (confirm('Are you sure you want to remove this project?')) {
        siteContent.projects.splice(index, 1);
        saveToLocalStorage();
        displayProjects();
    }
}

function editProject(index) {
    const project = siteContent.projects[index];
    document.getElementById('newProjectTitle').value = project.title;
    document.getElementById('newProjectDesc').value = project.description;
    document.getElementById('newProjectTech').value = project.technologies.join(', ');
    document.getElementById('newProjectImage').value = project.image;
    document.getElementById('newProjectLink').value = project.link;
    
    // Remove old project and add updated one
    removeProject(index);
}

function saveToLocalStorage() {
    localStorage.setItem('portfolioContent', JSON.stringify(siteContent));
}

function logout() {
    localStorage.removeItem('isLoggedIn');
    window.location.href = 'index.html';
}