// Load content from localStorage or default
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
    projects: [
        {
            title: "E-Commerce Platform",
            description: "A modern e-commerce solution with real-time inventory management",
            technologies: ["React", "Node.js", "MongoDB"],
            image: "",
            link: "#"
        },
        {
            title: "Task Management App",
            description: "Collaborative task management tool with real-time updates",
            technologies: ["Vue.js", "Express", "PostgreSQL"],
            image: "",
            link: "#"
        },
        {
            title: "Portfolio Website",
            description: "Custom portfolio website with admin panel",
            technologies: ["HTML5", "CSS3", "JavaScript"],
            image: "",
            link: "#"
        }
    ],
    social: {
        github: "https://github.com/",
        linkedin: "https://linkedin.com/",
        twitter: "https://twitter.com/"
    }
};

// Initialize the page
document.addEventListener('DOMContentLoaded', () => {
    loadContent();
    setupNavigation();
    setupLoginModal();
    setupContactForm();
});

function loadContent() {
    // Load personal info
    document.getElementById('heroName').textContent = siteContent.personal.name;
    document.getElementById('heroTitle').textContent = siteContent.personal.title;
    document.getElementById('heroBio').textContent = siteContent.personal.bio;
    document.getElementById('contactEmail').textContent = siteContent.personal.email;
    document.getElementById('contactLocation').textContent = siteContent.personal.location;
    
    // Load skills
    loadSkills('frontend', siteContent.skills.frontend);
    loadSkills('backend', siteContent.skills.backend);
    loadSkills('design', siteContent.skills.design);
    
    // Load projects
    loadProjects();
    
    // Load social links
    loadSocialLinks();
    
    // Update footer year
    document.getElementById('footerText').innerHTML = 
        `&copy; ${new Date().getFullYear()} ${siteContent.personal.name.split(' ')[0]}Dev. All rights reserved.`;
}

function loadSkills(category, skills) {
    const container = document.getElementById(`${category}Skills`);
    if (container) {
        container.innerHTML = skills.map(skill => 
            `<span class="skill-tag">${skill}</span>`
        ).join('');
    }
}

function loadProjects() {
    const projectsGrid = document.getElementById('projectsGrid');
    if (projectsGrid) {
        projectsGrid.innerHTML = siteContent.projects.map(project => `
            <div class="project-card">
                <div class="project-image">📁</div>
                <div class="project-content">
                    <h3 class="project-title">${project.title}</h3>
                    <p class="project-description">${project.description}</p>
                    <div class="project-tech">
                        ${project.technologies.map(tech => 
                            `<span class="tech-tag">${tech}</span>`
                        ).join('')}
                    </div>
                    ${project.link !== '#' ? 
                        `<a href="${project.link}" class="btn btn-primary" target="_blank">View Project</a>` : 
                        ''}
                </div>
            </div>
        `).join('');
    }
}

function loadSocialLinks() {
    const socialLinks = document.getElementById('socialLinks');
    if (socialLinks) {
        socialLinks.innerHTML = `
            ${siteContent.social.github ? 
                `<a href="${siteContent.social.github}" class="social-link" target="_blank">GitHub</a>` : ''}
            ${siteContent.social.linkedin ? 
                `<a href="${siteContent.social.linkedin}" class="social-link" target="_blank">LinkedIn</a>` : ''}
            ${siteContent.social.twitter ? 
                `<a href="${siteContent.social.twitter}" class="social-link" target="_blank">Twitter</a>` : ''}
        `;
    }
}

function setupNavigation() {
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-link');
    
    window.addEventListener('scroll', () => {
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (pageYOffset >= sectionTop - 60) {
                current = section.getAttribute('id');
            }
        });
        
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href').slice(1) === current) {
                link.classList.add('active');
            }
        });
    });
    
    // Smooth scroll
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = link.getAttribute('href');
            document.querySelector(targetId).scrollIntoView({
                behavior: 'smooth'
            });
        });
    });
}

function setupLoginModal() {
    const modal = document.getElementById('loginModal');
    const logo = document.getElementById('logoTrigger');
    const closeBtn = document.querySelector('.close');
    
    logo.addEventListener('click', () => {
        modal.style.display = 'block';
    });
    
    closeBtn.addEventListener('click', () => {
        modal.style.display = 'none';
    });
    
    window.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.style.display = 'none';
        }
    });
    
    document.getElementById('loginForm').addEventListener('submit', (e) => {
        e.preventDefault();
        const username = document.getElementById('username').value;
        const password = document.getElementById('password').value;
        
        // Default credentials (you can change these)
        if (username === 'admin' && password === 'admin123') {
            localStorage.setItem('isLoggedIn', 'true');
            window.location.href = 'admin.html';
        } else {
            alert('Invalid credentials!');
        }
    });
}

function setupContactForm() {
    document.getElementById('contactForm').addEventListener('submit', (e) => {
        e.preventDefault();
        alert('Thank you for your message! I will get back to you soon.');
        e.target.reset();
    });
}

// Check if user is logged in (for admin page protection)
function checkAuth() {
    if (window.location.pathname.includes('admin.html')) {
        const isLoggedIn = localStorage.getItem('isLoggedIn');
        if (!isLoggedIn) {
            window.location.href = 'index.html';
        }
    }
}

checkAuth();