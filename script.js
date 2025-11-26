document.addEventListener('DOMContentLoaded', () => {
    // Theme Toggle
    const themeToggle = document.getElementById('theme-toggle');
    const htmlElement = document.documentElement;

    const savedTheme = localStorage.getItem('theme');
    if (savedTheme) {
        htmlElement.setAttribute('data-theme', savedTheme);
    }

    themeToggle.addEventListener('click', () => {
        const currentTheme = htmlElement.getAttribute('data-theme');
        const newTheme = currentTheme === 'light' ? 'dark' : 'light';

        htmlElement.setAttribute('data-theme', newTheme);
        localStorage.setItem('theme', newTheme);
    });

    // Smooth Scroll
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;

            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });

    // Scroll Animations
    const observerOptions = { threshold: 0.1 };
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    document.querySelectorAll('section').forEach(section => {
        section.classList.add('fade-in');
        observer.observe(section);
    });

    // Load Dynamic Content
    fetch('data.json')
        .then(response => response.json())
        .then(data => {
            renderProfile(data.profile);
            renderEducation(data.education);
            renderSkills(data.skills);
            renderProjects(data.projects);
        })
        .catch(error => console.error('Error loading data:', error));
});

function renderProfile(profile) {
    const bioElement = document.getElementById('hero-bio');
    const aboutContainer = document.getElementById('about-container');
    const socialContainer = document.getElementById('social-links-container');

    if (bioElement) bioElement.textContent = profile.bio;
    if (aboutContainer) {
        aboutContainer.innerHTML = `<p>${profile.bio}</p>`;
    }

    if (socialContainer && profile.social) {
        let socialHtml = '';
        if (profile.social.github) socialHtml += `<a href="${profile.social.github}" target="_blank">GitHub</a>`;
        if (profile.social.linkedin) socialHtml += `<a href="${profile.social.linkedin}" target="_blank">LinkedIn</a>`;
        if (profile.social.twitter) socialHtml += `<a href="${profile.social.twitter}" target="_blank">Twitter</a>`;
        socialContainer.innerHTML = socialHtml;
    }
}

function renderEducation(education) {
    const container = document.getElementById('education-container');
    if (!container) return;

    container.innerHTML = education.map(edu => `
        <div class="education-card" style="background: var(--card-bg); padding: 1.5rem; border-radius: 8px; border: 1px solid var(--border-color);">
            <h4 style="color: var(--primary-color); margin-bottom: 0.5rem;">${edu.degree}</h4>
            <p style="font-weight: 600;">${edu.school}</p>
            <p style="color: var(--text-muted); font-size: 0.9rem;">${edu.year} | ${edu.field}</p>
            <p style="color: var(--text-muted); font-size: 0.9rem;">Grade: ${edu.grade}</p>
        </div>
    `).join('');
}

function renderSkills(skills) {
    const container = document.getElementById('skills-container');
    if (!container) return;

    container.innerHTML = skills.map(skill => `
        <div class="skill-card">
            <div class="skill-icon">${skill.name}</div>
            <h3>${skill.level || ''}</h3>
        </div>
    `).join('');
}

function renderProjects(projects) {
    const container = document.getElementById('projects-container');
    if (!container) return;

    container.innerHTML = projects.map(project => `
        <article class="project-card">
            <div class="project-image"></div>
            <div class="project-content">
                <h3 class="project-title">${project.title}</h3>
                <p class="project-desc">${project.description}</p>
                <div class="project-tags">
                    ${project.tags.map(tag => `<span>${tag}</span>`).join('')}
                </div>
                <div class="project-links">
                    <a href="${project.links.demo}" class="link-item" target="_blank">Demo</a>
                    <a href="${project.links.code}" class="link-item" target="_blank">Code</a>
                </div>
            </div>
        </article>
    `).join('');
}
