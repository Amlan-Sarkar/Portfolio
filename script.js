/**
 * Amlan Sarkar – Portfolio Engine (v3.0)
 * Minimalist Design Engineering & Interactive Proof-of-Work Architecture
 */

document.addEventListener('DOMContentLoaded', () => {
    const htmlEl = document.documentElement;
    const themeToggleBtn = document.getElementById('theme-toggle');
    const themeMetaEl = document.querySelector('meta[name="theme-color"]');

    // --------------------------------------------------------------------------
    // 1. Theme Engine (Light / Dark Mode with Persistence & Shortcut)
    // --------------------------------------------------------------------------
    function applyTheme(theme, notify = false) {
        htmlEl.setAttribute('data-theme', theme);
        localStorage.setItem('portfolio-theme', theme);
        if (themeMetaEl) {
            themeMetaEl.setAttribute('content', theme === 'dark' ? '#09090b' : '#fafafa');
        }
        if (notify) {
            showToast(`Theme switched to ${theme === 'dark' ? 'Dark' : 'Light'} Mode`);
        }
    }

    function toggleTheme(notify = true) {
        const currentTheme = htmlEl.getAttribute('data-theme') || 'dark';
        applyTheme(currentTheme === 'dark' ? 'light' : 'dark', notify);
    }

    if (themeToggleBtn) {
        themeToggleBtn.addEventListener('click', () => toggleTheme(true));
    }

    applyTheme(htmlEl.getAttribute('data-theme') || 'dark', false);

    window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (e) => {
        if (!localStorage.getItem('portfolio-theme')) {
            applyTheme(e.matches ? 'dark' : 'light', false);
        }
    });

    // --------------------------------------------------------------------------
    // 2. Interactive Spotlight Card Glow
    // --------------------------------------------------------------------------
    function attachSpotlight(root = document) {
        root.querySelectorAll('.spotlight-card').forEach((card) => {
            if (card.dataset.spotlightBound === 'true') return;
            card.dataset.spotlightBound = 'true';

            card.addEventListener('mousemove', (e) => {
                const rect = card.getBoundingClientRect();
                card.style.setProperty('--mouse-x', `${e.clientX - rect.left}px`);
                card.style.setProperty('--mouse-y', `${e.clientY - rect.top}px`);
            });
            card.addEventListener('mouseleave', () => {
                card.style.setProperty('--mouse-x', '-999px');
                card.style.setProperty('--mouse-y', '-999px');
            });
        });
    }

    attachSpotlight();

    // --------------------------------------------------------------------------
    // 3. Real-Time Indian Standard Time (IST) Clock & Footer Year
    // --------------------------------------------------------------------------
    const clockEl = document.getElementById('live-clock');
    function updateLiveClock() {
        if (!clockEl) return;
        try {
            const now = new Date();
            clockEl.textContent = new Intl.DateTimeFormat('en-US', {
                timeZone: 'Asia/Kolkata',
                hour: '2-digit',
                minute: '2-digit',
                second: '2-digit',
                hour12: true
            }).format(now);
        } catch (err) {
            const d = new Date();
            const utc = d.getTime() + (d.getTimezoneOffset() * 60000);
            clockEl.textContent = new Date(utc + (3600000 * 5.5)).toLocaleTimeString();
        }
    }

    updateLiveClock();
    setInterval(updateLiveClock, 1000);

    const yearEl = document.getElementById('current-year');
    if (yearEl) {
        yearEl.textContent = new Date().getFullYear();
    }

    // --------------------------------------------------------------------------
    // 4. Toast Notification & Clipboard Helpers
    // --------------------------------------------------------------------------
    const toastEl = document.getElementById('craft-toast');
    const toastMsgEl = document.getElementById('toast-message');
    let toastTimeout = null;

    function showToast(message, duration = 2600) {
        if (!toastEl || !toastMsgEl) return;
        toastMsgEl.textContent = message;
        toastEl.classList.add('is-visible');
        if (toastTimeout) clearTimeout(toastTimeout);
        toastTimeout = setTimeout(() => {
            toastEl.classList.remove('is-visible');
        }, duration);
    }

    function copyTextToClipboard(text, label, triggerBtn) {
        const onSuccess = () => {
            showToast(`Copied ${label} to clipboard!`);
            if (triggerBtn) {
                const labelEl = triggerBtn.querySelector('.copy-label');
                if (labelEl) {
                    const original = labelEl.textContent;
                    labelEl.textContent = 'Copied!';
                    setTimeout(() => {
                        labelEl.textContent = original;
                    }, 2000);
                }
            }
        };

        if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(text).then(onSuccess).catch(() => fallbackCopy(text, onSuccess));
        } else {
            fallbackCopy(text, onSuccess);
        }
    }

    function fallbackCopy(text, onSuccess) {
        const tempInput = document.createElement('textarea');
        tempInput.value = text;
        tempInput.style.position = 'fixed';
        tempInput.style.opacity = '0';
        document.body.appendChild(tempInput);
        tempInput.focus();
        tempInput.select();
        try {
            document.execCommand('copy');
            onSuccess();
        } catch (e) {
            showToast('Unable to copy to clipboard.');
        }
        document.body.removeChild(tempInput);
    }

    const emailToCopy = portfolioData?.personalInfo?.email || 'amlan.sarkar404@gmail.com';
    const phoneToCopy = portfolioData?.personalInfo?.phone || '+91 62991-05883';

    const heroCopyBtn = document.getElementById('copy-email-btn');
    if (heroCopyBtn) {
        heroCopyBtn.addEventListener('click', () => copyTextToClipboard(emailToCopy, emailToCopy, heroCopyBtn));
    }

    const bottomCopyBtn = document.getElementById('copy-email-bottom-btn');
    if (bottomCopyBtn) {
        bottomCopyBtn.addEventListener('click', () => copyTextToClipboard(emailToCopy, emailToCopy, bottomCopyBtn));
    }

    // --------------------------------------------------------------------------
    // 5. Tech Icons & Skill Normalization Helpers
    // --------------------------------------------------------------------------
    const TECH_ICONS = {
        'Python': 'assets/python.png',
        'Streamlit': 'assets/streamlit.png',
        'Pandas': 'assets/pandas.png',
        'NumPy': 'assets/numpy.png',
        'Matplotlib': 'assets/matplotlib.png',
        'Seaborn': 'assets/seaborn.png',
        'Scikit-Learn': 'assets/scikit-learn.png',
        'Git': 'assets/git.png',
        'GitHub': 'assets/github.png',
        'LinkedIn': 'assets/linkedin.png',
        'SQL': 'assets/database.png',
        'SHAP': 'assets/shap.png',
        'SHAP Explainability': 'assets/shap.png',
        'Microsoft Excel': 'assets/excel.png',
        'VS Code': 'assets/vscode.png',
        'Jupyter Notebook': 'assets/jupyter.png'
    };

    const SKILL_ALIASES = {
        'exploratory data analysis (eda)': ['eda', 'exploratory data analysis'],
        'eda': ['exploratory data analysis (eda)', 'exploratory data analysis'],
        'shap explainability': ['shap'],
        'shap': ['shap explainability'],
        'cross-validation': ['cross-validation', 'grouped 5-fold cross-validation'],
        'predictive modeling': ['machine learning', 'extra trees', 'random forest', 'bilstm', 'gru'],
        'model evaluation': ['rmse', 'mae', 'mape', 'r²', 'directional accuracy']
    };

    function techIcon(name) {
        const src = TECH_ICONS[name];
        if (!src) return '';
        return `<img class="skill-icon-img" src="${src}" alt="" aria-hidden="true" loading="lazy" onerror="this.remove()">`;
    }

    function escapeHtml(str) {
        return String(str)
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;')
            .replace(/'/g, '&#39;');
    }

    function formatInlineEmphasis(str) {
        return escapeHtml(str)
            .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
            .replace(/`([^`]+)`/g, '<code>$1</code>');
    }

    function getSkillTerms(skill) {
        const lower = skill.toLowerCase();
        return [lower, ...(SKILL_ALIASES[lower] || [])];
    }

    function itemMatchesSkill(haystackList, skill) {
        if (!skill) return false;
        const terms = getSkillTerms(skill);
        const joined = haystackList.join(' ').toLowerCase();
        return terms.some((term) => joined.includes(term));
    }

    // --------------------------------------------------------------------------
    // 6. State & Skill-to-Proof Filtering
    // --------------------------------------------------------------------------
    let activeSkillFilter = null;
    let activeCertFilter = 'All';

    function toggleSkillFilter(skill, scrollToProof = false) {
        activeSkillFilter = activeSkillFilter === skill ? null : skill;
        applySkillFilterUI();
        if (activeSkillFilter && scrollToProof) {
            const projectsEl = document.getElementById('projects');
            if (projectsEl) {
                projectsEl.scrollIntoView({ behavior: 'smooth' });
            }
        }
    }

    function clearSkillFilter() {
        activeSkillFilter = null;
        applySkillFilterUI();
    }

    function applySkillFilterUI() {
        const banner = document.getElementById('active-filter-banner');
        const expItems = document.querySelectorAll('.timeline-item');
        const projectCards = document.querySelectorAll('.project-card');
        const allSkillButtons = document.querySelectorAll('[data-skill-filter]');

        allSkillButtons.forEach((btn) => {
            const btnSkill = btn.getAttribute('data-skill-filter');
            const isActive = activeSkillFilter && getSkillTerms(activeSkillFilter).includes(btnSkill.toLowerCase());
            btn.classList.toggle('is-active-filter', Boolean(isActive));
            btn.setAttribute('aria-pressed', isActive ? 'true' : 'false');
        });

        if (!activeSkillFilter) {
            if (banner) {
                banner.hidden = true;
                banner.innerHTML = '';
            }
            expItems.forEach((el) => el.classList.remove('is-filter-match', 'is-filter-dimmed'));
            projectCards.forEach((el) => el.classList.remove('is-filter-match', 'is-filter-dimmed'));
            return;
        }

        let expMatches = 0;
        let projectMatches = 0;

        portfolioData.experience.forEach((exp, idx) => {
            const el = expItems[idx];
            if (!el) return;
            const match = itemMatchesSkill([...exp.skills, ...exp.description, exp.role, exp.company], activeSkillFilter);
            el.classList.toggle('is-filter-match', match);
            el.classList.toggle('is-filter-dimmed', !match);
            if (match) expMatches += 1;
        });

        portfolioData.projects.forEach((proj, idx) => {
            const el = projectCards[idx];
            if (!el) return;
            const match = itemMatchesSkill([...proj.techStack, ...proj.descriptions, proj.summary, proj.title], activeSkillFilter);
            el.classList.toggle('is-filter-match', match);
            el.classList.toggle('is-filter-dimmed', !match);
            if (match) projectMatches += 1;
        });

        if (banner) {
            banner.hidden = false;
            banner.innerHTML = `
                <div class="filter-banner-info">
                    <span>Proof filter:</span>
                    <span class="filter-banner-pill">${escapeHtml(activeSkillFilter)}</span>
                    <span class="filter-banner-counts">${expMatches} internship${expMatches === 1 ? '' : 's'} · ${projectMatches} project${projectMatches === 1 ? '' : 's'} matched</span>
                </div>
                <div class="filter-banner-actions">
                    <button type="button" class="btn-filter-action" id="jump-to-matched-projects">View Projects</button>
                    <button type="button" class="btn-filter-action" id="clear-skill-filter">Clear ×</button>
                </div>
            `;

            const clearBtn = document.getElementById('clear-skill-filter');
            if (clearBtn) clearBtn.addEventListener('click', clearSkillFilter);
            const jumpBtn = document.getElementById('jump-to-matched-projects');
            if (jumpBtn) {
                jumpBtn.addEventListener('click', () => {
                    document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
                });
            }
        }
    }

    // --------------------------------------------------------------------------
    // 7. Dynamic Portfolio Renderers
    // --------------------------------------------------------------------------
    function renderBentoTelemetry() {
        const container = document.getElementById('bento-telemetry-grid');
        if (!container || typeof portfolioData === 'undefined') return;

        const expCount = portfolioData.experience.length;
        const projCount = portfolioData.projects.length;
        const liveApps = portfolioData.projects.filter((p) => Boolean(p.link)).length;
        const streamlitApps = portfolioData.projects.filter((p) => (p.link || '').includes('streamlit')).length;
        const releaseCount = Math.max(0, liveApps - streamlitApps);
        const projSubLabel = streamlitApps === projCount
            ? `${liveApps} Live Streamlit Apps`
            : `${streamlitApps} Live ML · ${releaseCount} Cross-Platform`;
        const certCount = portfolioData.certifications.length;
        const ghUser = portfolioData.personalInfo.githubUsername || 'Amlan-Sarkar';

        container.innerHTML = `
            <div class="bento-tile spotlight-card reveal-on-scroll">
                <div class="bento-tile-top">
                    <span>Experience</span>
                    <i class="far fa-building" aria-hidden="true"></i>
                </div>
                <div class="bento-tile-value">${expCount} Internships</div>
                <div class="bento-tile-sub">IBM SkillsBuild · IIIT Ranchi</div>
            </div>
            <div class="bento-tile spotlight-card reveal-on-scroll">
                <div class="bento-tile-top">
                    <span>Projects</span>
                    <i class="fas fa-layer-group" aria-hidden="true"></i>
                </div>
                <div class="bento-tile-value">${projCount} Shipped</div>
                <div class="bento-tile-sub">${projSubLabel}</div>
            </div>
            <div class="bento-tile spotlight-card reveal-on-scroll">
                <div class="bento-tile-top">
                    <span>Credentials</span>
                    <i class="fas fa-award" aria-hidden="true"></i>
                </div>
                <div class="bento-tile-value">${certCount} Verified</div>
                <div class="bento-tile-sub">IBM &amp; Cisco via Credly</div>
            </div>
            <a href="${portfolioData.personalInfo.github}" target="_blank" rel="noopener noreferrer" class="bento-tile spotlight-card reveal-on-scroll" id="bento-github-tile">
                <div class="bento-tile-top">
                    <span class="bento-live-pill">
                        <span class="badge-dot-live" aria-hidden="true"></span>
                        GitHub
                    </span>
                    <i class="fab fa-github" aria-hidden="true"></i>
                </div>
                <div class="bento-tile-value" id="gh-stat-value">@${escapeHtml(ghUser)}</div>
                <div class="bento-tile-sub" id="gh-stat-sub">Data &amp; ML Repositories</div>
            </a>
        `;

        attachSpotlight(container);
        hydrateGitHubTelemetry(ghUser);
    }

    async function hydrateGitHubTelemetry(username) {
        const valueEl = document.getElementById('gh-stat-value');
        const subEl = document.getElementById('gh-stat-sub');
        if (!valueEl || !subEl) return;

        const cacheKey = `portfolio-gh-${username}`;
        const cacheTtlMs = 15 * 60 * 1000;

        try {
            const cachedRaw = sessionStorage.getItem(cacheKey);
            if (cachedRaw) {
                const cached = JSON.parse(cachedRaw);
                if (Date.now() - cached.timestamp < cacheTtlMs) {
                    valueEl.textContent = `${cached.repos} Public Repos`;
                    subEl.textContent = `${cached.followers} Followers · @${username}`;
                    return;
                }
            }
        } catch (e) {}

        try {
            const controller = new AbortController();
            const timer = setTimeout(() => controller.abort(), 3500);
            const res = await fetch(`https://api.github.com/users/${encodeURIComponent(username)}`, {
                signal: controller.signal,
                headers: { 'Accept': 'application/vnd.github+json' }
            });
            clearTimeout(timer);

            if (!res.ok) return;
            const data = await res.json();
            if (typeof data.public_repos === 'number') {
                const repos = data.public_repos;
                const followers = typeof data.followers === 'number' ? data.followers : 0;
                valueEl.textContent = `${repos} Public Repos`;
                subEl.textContent = `${followers} Followers · @${username}`;
                try {
                    sessionStorage.setItem(cacheKey, JSON.stringify({
                        repos,
                        followers,
                        timestamp: Date.now()
                    }));
                } catch (e) {}
            }
        } catch (e) {
            // Static fallback remains cleanly displayed
        }
    }

    function renderExperience() {
        const container = document.getElementById('experience-list');
        if (!container || typeof portfolioData === 'undefined') return;

        container.innerHTML = portfolioData.experience.map((exp) => `
            <article class="timeline-item reveal-on-scroll" id="${escapeHtml(exp.id || '')}">
                <div class="timeline-marker"></div>
                <div class="timeline-content">
                    <div class="timeline-header">
                        <div>
                            <h3 class="timeline-role">${escapeHtml(exp.role)}</h3>
                            <div class="timeline-company">${escapeHtml(exp.company)}</div>
                        </div>
                        <span class="timeline-duration">
                            <i class="fas fa-calendar-days" aria-hidden="true"></i>&nbsp;
                            ${escapeHtml(exp.duration)}
                        </span>
                    </div>

                    <ul class="timeline-description">
                        ${exp.description.map((item) => `<li>${escapeHtml(item)}</li>`).join('')}
                    </ul>

                    <div class="timeline-skills">
                        ${exp.skills.map((skill) => `
                            <button type="button" class="skill-tag is-clickable" data-skill-filter="${escapeHtml(skill)}" aria-pressed="false" title="Filter proof by ${escapeHtml(skill)}">
                                ${techIcon(skill)}<span>${escapeHtml(skill)}</span>
                            </button>
                        `).join('')}
                    </div>

                    ${exp.link ? `
                        <a href="${escapeHtml(exp.link)}" target="_blank" rel="noopener noreferrer" class="timeline-link">
                            View Experience
                            <i class="fas fa-arrow-up-right-from-square" aria-hidden="true"></i>
                        </a>
                    ` : ''}
                </div>
            </article>
        `).join('');
    }

    function renderProjects() {
        const container = document.getElementById('projects-grid');
        if (!container || typeof portfolioData === 'undefined') return;

        container.innerHTML = portfolioData.projects.map((project) => `
            <article class="project-card spotlight-card reveal-on-scroll" id="project-${escapeHtml(project.id)}">
                ${project.banner ? `
                    <div class="project-banner-wrapper">
                        <img class="project-banner-img" src="${escapeHtml(project.banner)}?v=3.4" alt="${escapeHtml(project.title)} banner" loading="lazy">
                        ${project.link ? `
                            <div class="banner-overlay-tags">
                                <span class="banner-status-badge">
                                    <span class="badge-dot-live" aria-hidden="true"></span>
                                    ${escapeHtml(project.linkBadge || 'Live Deployment')}
                                </span>
                            </div>
                        ` : ''}
                    </div>
                ` : ''}

                <div class="project-card-header">
                    <div>
                        <span class="project-category">${escapeHtml(project.category)}</span>
                        <h3 class="project-title">${escapeHtml(project.title)}</h3>
                    </div>

                    <div class="project-actions">
                        <button type="button" class="btn-craft btn-primary-craft" data-open-case-study="${escapeHtml(project.id)}">
                            <i class="fas fa-chart-column" aria-hidden="true"></i>
                            <span>Case Study</span>
                        </button>
                        ${project.link ? `
                            <a href="${escapeHtml(project.link)}" target="_blank" rel="noopener noreferrer" class="btn-craft btn-secondary-craft">
                                <i class="fas fa-arrow-up-right-from-square" aria-hidden="true"></i>
                                <span>${escapeHtml(project.linkLabel || 'Live App')}</span>
                            </a>
                        ` : ''}
                        ${project.github ? `
                            <a href="${escapeHtml(project.github)}" target="_blank" rel="noopener noreferrer" class="btn-craft btn-ghost-craft">
                                <i class="fab fa-github" aria-hidden="true"></i>
                                <span>GitHub</span>
                            </a>
                        ` : ''}
                    </div>
                </div>

                ${project.metrics?.length ? `
                    <div class="project-metrics-row">
                        ${project.metrics.map((m) => `
                            <span class="metric-chip ${m.highlight ? 'is-highlight' : ''}">
                                <span class="metric-chip-value">${escapeHtml(m.value)}</span>
                                <span class="metric-chip-label">${escapeHtml(m.label)}</span>
                            </span>
                        `).join('')}
                    </div>
                ` : ''}

                <p class="project-summary">${escapeHtml(project.summary)}</p>

                ${project.cardHighlights?.length ? `
                    <ul class="project-description">
                        ${project.cardHighlights.map((item) => `<li>${formatInlineEmphasis(item)}</li>`).join('')}
                    </ul>
                ` : ''}

                <div class="project-tech-stack">
                    ${project.techStack.map((tech) => `
                        <button type="button" class="tech-tag is-clickable" data-skill-filter="${escapeHtml(tech)}" aria-pressed="false" title="Filter proof by ${escapeHtml(tech)}">
                            ${techIcon(tech)}<span>${escapeHtml(tech)}</span>
                        </button>
                    `).join('')}
                </div>
            </article>
        `).join('');

        attachSpotlight(container);
    }

    function renderSkills() {
        const container = document.getElementById('skills-grid');
        if (!container || typeof portfolioData === 'undefined') return;

        const skillGroups = [
            {
                title: 'Languages',
                icon: 'fa-code',
                items: portfolioData.skills.languages.map((skill) => skill.name)
            },
            {
                title: 'Data Analysis',
                icon: 'fa-chart-line',
                items: portfolioData.skills.dataAnalysis
            },
            {
                title: 'Machine Learning',
                icon: 'fa-brain',
                items: portfolioData.skills.machineLearning
            },
            {
                title: 'Frameworks & Tools',
                icon: 'fa-toolbox',
                items: portfolioData.skills.frameworksAndTools
            },
            {
                title: 'CS Fundamentals',
                icon: 'fa-microchip',
                items: portfolioData.skills.csFundamentals
            },
            {
                title: 'Soft Skills',
                icon: 'fa-users',
                items: portfolioData.skills.softSkills
            }
        ];

        container.innerHTML = skillGroups.map((group) => `
            <div class="skill-craft-card reveal-on-scroll">
                <div class="skill-card-header">
                    <i class="fas ${group.icon}" aria-hidden="true"></i>
                    <h3>${escapeHtml(group.title)}</h3>
                </div>
                <div class="skill-card-items">
                    ${group.items.map((skill) => `
                        <button type="button" class="skill-tag is-clickable" data-skill-filter="${escapeHtml(skill)}" aria-pressed="false" title="Highlight projects & experience using ${escapeHtml(skill)}">
                            ${techIcon(skill)}<span>${escapeHtml(skill)}</span>
                        </button>
                    `).join('')}
                </div>
            </div>
        `).join('');
    }

    function renderEducation() {
        const container = document.getElementById('education-list');
        if (!container || typeof portfolioData === 'undefined') return;

        container.innerHTML = portfolioData.education.map((edu) => `
            <article class="education-entry reveal-on-scroll">
                <h3 class="education-degree">${escapeHtml(edu.degree)}</h3>
                <div class="education-institution">${escapeHtml(edu.institution)}</div>
                <div class="education-location">${escapeHtml(edu.location)}</div>
                <div class="education-details">
                    <span>${escapeHtml(edu.duration)}</span>
                    <span>${escapeHtml(edu.specialization)}</span>
                    <span>CGPA: ${escapeHtml(edu.cgpa)}</span>
                </div>
            </article>
        `).join('');
    }

    function renderCertFilterBar() {
        const filterContainer = document.getElementById('cert-filter-bar');
        if (!filterContainer || typeof portfolioData === 'undefined') return;

        const certs = portfolioData.certifications;
        const issuers = ['All', ...new Set(certs.map((c) => c.issuer))];

        filterContainer.innerHTML = issuers.map((issuer) => {
            const count = issuer === 'All'
                ? certs.length
                : certs.filter((c) => c.issuer === issuer).length;
            const shortLabel = issuer === 'Cisco Networking Academy' ? 'Cisco' : issuer;
            const isActive = activeCertFilter === issuer;
            return `
                <button type="button" class="cert-filter-pill ${isActive ? 'is-active' : ''}" data-cert-issuer="${escapeHtml(issuer)}" role="tab" aria-selected="${isActive}">
                    ${escapeHtml(shortLabel)} (${count})
                </button>
            `;
        }).join('');

        filterContainer.querySelectorAll('.cert-filter-pill').forEach((btn) => {
            btn.addEventListener('click', () => {
                activeCertFilter = btn.getAttribute('data-cert-issuer') || 'All';
                renderCertFilterBar();
                renderCertifications();
            });
        });
    }

    function renderCertifications() {
        const container = document.getElementById('certifications-list');
        if (!container || typeof portfolioData === 'undefined') return;

        const filtered = activeCertFilter === 'All'
            ? portfolioData.certifications
            : portfolioData.certifications.filter((c) => c.issuer === activeCertFilter);

        container.innerHTML = filtered.map((cert) => {
            const isIbm = cert.issuer.toLowerCase().includes('ibm');
            const badgeText = isIbm ? 'IBM' : 'CISCO';
            return `
                <article class="certification-entry">
                    <div class="certification-main">
                        <h3 class="certification-name">${escapeHtml(cert.name)}</h3>
                        <div class="cert-issuer-row">
                            <span class="cert-issuer-badge ${isIbm ? 'is-ibm' : 'is-cisco'}">${badgeText}</span>
                            <span class="certification-issuer">${escapeHtml(cert.issuer)}</span>
                        </div>
                        <span class="certification-category">${escapeHtml(cert.category)}</span>
                    </div>

                    ${cert.credentialUrl ? `
                        <a href="${escapeHtml(cert.credentialUrl)}" target="_blank" rel="noopener noreferrer"
                           class="certification-link"
                           aria-label="View ${escapeHtml(cert.name)} credential">
                            <i class="fas fa-arrow-up-right-from-square" aria-hidden="true"></i>
                        </a>
                    ` : ''}
                </article>
            `;
        }).join('');
    }

    function renderInterests() {
        const container = document.getElementById('interests-strip');
        if (!container || typeof portfolioData === 'undefined' || !Array.isArray(portfolioData.interests)) return;

        const iconMap = {
            'Gaming': 'fa-gamepad',
            'Music': 'fa-music',
            'Football': 'fa-futbol',
            'Badminton': 'fa-feather-pointed'
        };

        container.innerHTML = portfolioData.interests.map((interest) => `
            <span class="interest-pill">
                <i class="fas ${iconMap[interest] || 'fa-sparkles'}" aria-hidden="true"></i>
                <span>${escapeHtml(interest)}</span>
            </span>
        `).join('');
    }

    // --------------------------------------------------------------------------
    // 8. Project Case Study Slide-Over Drawer + Verified SVG Visualizations
    // --------------------------------------------------------------------------
    const drawerBackdrop = document.getElementById('case-study-drawer');
    const drawerCategoryEl = document.getElementById('drawer-project-category');
    const drawerTitleEl = document.getElementById('drawer-project-title');
    const drawerBodyEl = document.getElementById('drawer-body');
    const closeDrawerBtn = document.getElementById('close-case-study-drawer');
    let lastFocusedBeforeModal = null;

    function renderCaseStudySvg(visualType) {
        if (visualType === 'bigmart') {
            return `
                <svg viewBox="0 0 540 185" class="drawer-visual-svg" role="img" aria-label="BigMart Store Roll-Up accuracy, XGBoost GroupKFold R², and top sales drivers">
                    <text x="14" y="20" fill="var(--text-tertiary)" font-family="var(--font-mono)" font-size="10">VERIFIED 5-FOLD GROUPKFOLD &amp; STORE ROLL-UP PERFORMANCE</text>

                    <text x="14" y="48" fill="var(--text-primary)" font-family="var(--font-mono)" font-size="11">Store Roll-Up (10)</text>
                    <rect x="142" y="36" width="236" height="16" rx="4" fill="var(--bg-subtle)" stroke="var(--border)"/>
                    <rect x="142" y="36" width="226" height="16" rx="4" fill="var(--emerald)"/>
                    <text x="386" y="48" fill="var(--emerald)" font-family="var(--font-mono)" font-size="11" font-weight="600">95.91% (R² 0.9988)</text>

                    <text x="14" y="76" fill="var(--text-secondary)" font-family="var(--font-mono)" font-size="11">XGBoost SKU CV</text>
                    <rect x="142" y="64" width="236" height="16" rx="4" fill="var(--bg-subtle)" stroke="var(--border)"/>
                    <rect x="142" y="64" width="142" height="16" rx="4" fill="var(--accent)"/>
                    <text x="386" y="76" fill="var(--accent)" font-family="var(--font-mono)" font-size="11" font-weight="600">0.6000 (Holdout 0.619)</text>

                    <line x1="14" y1="98" x2="526" y2="98" stroke="var(--border)" stroke-dasharray="4 4"/>
                    <text x="14" y="118" fill="var(--text-tertiary)" font-family="var(--font-mono)" font-size="10">PERMUTATION R² DROP DRIVERS · CONFORMAL INTERVALS · TOP-25% SKU AUC</text>

                    <rect x="14" y="132" width="160" height="36" rx="6" fill="var(--bg-subtle)" stroke="var(--accent-border)"/>
                    <text x="26" y="148" fill="var(--accent)" font-family="var(--font-mono)" font-size="9">#1 DRIVER (R² DROP)</text>
                    <text x="26" y="161" fill="var(--text-primary)" font-family="var(--font-sans)" font-size="11" font-weight="600">Item MRP (42.7%)</text>

                    <rect x="190" y="132" width="160" height="36" rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)"/>
                    <text x="202" y="148" fill="var(--text-tertiary)" font-family="var(--font-mono)" font-size="9">#2 DRIVER (R² DROP)</text>
                    <text x="202" y="161" fill="var(--text-primary)" font-family="var(--font-sans)" font-size="11" font-weight="600">Outlet Type (41.1%)</text>

                    <rect x="366" y="132" width="160" height="36" rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)"/>
                    <text x="378" y="148" fill="var(--text-tertiary)" font-family="var(--font-mono)" font-size="9">90% CONFORMAL · AUC</text>
                    <text x="378" y="161" fill="var(--text-primary)" font-family="var(--font-sans)" font-size="11" font-weight="600">90.0% Cov · 0.8894</text>
                </svg>
            `;
        }

        if (visualType === 'stock') {
            return `
                <svg viewBox="0 0 540 185" class="drawer-visual-svg" role="img" aria-label="Stock Market Prediction 5-fold walk-forward, high-conviction DA, conformal coverage, and strategy backtest">
                    <text x="14" y="20" fill="var(--text-tertiary)" font-family="var(--font-mono)" font-size="10">WALK-FORWARD VALIDATION, HIGH-CONVICTION DA &amp; STRATEGY BACKTEST</text>

                    <rect x="14" y="34" width="160" height="44" rx="6" fill="var(--emerald-subtle)" stroke="var(--emerald-border)"/>
                    <text x="24" y="51" fill="var(--emerald)" font-family="var(--font-mono)" font-size="9">5-FOLD WALK-FORWARD</text>
                    <text x="24" y="67" fill="var(--emerald)" font-family="var(--font-mono)" font-size="12" font-weight="700">R² 0.9968 · 99.02%</text>

                    <rect x="190" y="34" width="160" height="44" rx="6" fill="var(--bg-subtle)" stroke="var(--accent-border)"/>
                    <text x="200" y="51" fill="var(--accent)" font-family="var(--font-mono)" font-size="9">TOP-30% HIGH-CONV DA</text>
                    <text x="200" y="67" fill="var(--text-primary)" font-family="var(--font-mono)" font-size="12" font-weight="700">68.42% (vs 44%)</text>

                    <rect x="366" y="34" width="160" height="44" rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)"/>
                    <text x="376" y="51" fill="var(--text-tertiary)" font-family="var(--font-mono)" font-size="9">RF STRATEGY BACKTEST</text>
                    <text x="376" y="67" fill="var(--text-primary)" font-family="var(--font-mono)" font-size="12" font-weight="700">+11.00% · Sharpe 1.08</text>

                    <text x="14" y="104" fill="var(--text-tertiary)" font-family="var(--font-mono)" font-size="10">VOLATILITY-SCALED 95% CONFORMAL BAND COVERAGE (TESTSET · ±$42.21)</text>
                    <rect x="14" y="114" width="446" height="14" rx="4" fill="var(--bg-subtle)" stroke="var(--border)"/>
                    <rect x="14" y="114" width="435" height="14" rx="4" fill="var(--emerald)"/>
                    <text x="470" y="125" fill="var(--emerald)" font-family="var(--font-mono)" font-size="10.5" font-weight="700">97.6%</text>

                    <text x="14" y="153" fill="var(--text-tertiary)" font-family="var(--font-mono)" font-size="9.8">TESTSET (125d): RF R² 0.8510 · BiLSTM R² 0.8510 · TOP-4 ENSEMBLE R² 0.8503 &gt; NAIVE 0.8496</text>
                    <text x="14" y="171" fill="var(--text-secondary)" font-family="var(--font-sans)" font-size="10.5">5-Tab Workbench: Next-Day T+1 Forecast, Conformal Risk Bands, Strategy Backtest &amp; SHAP</text>
                </svg>
            `;
        }

        return `
            <svg viewBox="0 0 540 185" class="drawer-visual-svg" role="img" aria-label="Droply cross-platform Windows and Android architecture running 100% locally">
                <text x="14" y="20" fill="var(--text-tertiary)" font-family="var(--font-mono)" font-size="10">DUAL-PLATFORM ARCHITECTURE · RELEASE v1.4.7 · 100% LOCAL EXECUTION</text>

                <rect x="14" y="34" width="160" height="46" rx="6" fill="var(--bg-subtle)" stroke="var(--accent-border)"/>
                <text x="24" y="51" fill="var(--accent)" font-family="var(--font-mono)" font-size="9">WINDOWS DESKTOP</text>
                <text x="24" y="67" fill="var(--text-primary)" font-family="var(--font-sans)" font-size="11" font-weight="600">FastAPI · Live Queue · Tray</text>

                <rect x="190" y="34" width="160" height="46" rx="6" fill="var(--emerald-subtle)" stroke="var(--emerald-border)"/>
                <text x="200" y="51" fill="var(--emerald)" font-family="var(--font-mono)" font-size="9">RELIABLE ENGINE</text>
                <text x="200" y="67" fill="var(--emerald)" font-family="var(--font-sans)" font-size="11" font-weight="600">1,000+ Sites · Auto-Retry</text>

                <rect x="366" y="34" width="160" height="46" rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)"/>
                <text x="376" y="51" fill="var(--text-tertiary)" font-family="var(--font-mono)" font-size="9">ANDROID MOBILE</text>
                <text x="376" y="67" fill="var(--text-primary)" font-family="var(--font-sans)" font-size="11" font-weight="600">Share Menu · Folder Picker</text>

                <line x1="14" y1="98" x2="526" y2="98" stroke="var(--border)" stroke-dasharray="4 4"/>
                <text x="14" y="118" fill="var(--text-tertiary)" font-family="var(--font-mono)" font-size="10">LOCAL-FIRST PRIVACY &amp; VERIFIED RELEASE PIPELINE</text>

                <rect x="14" y="132" width="160" height="36" rx="6" fill="var(--bg-subtle)" stroke="var(--border)"/>
                <text x="24" y="147" fill="var(--emerald)" font-family="var(--font-mono)" font-size="9">LOCALHOST ONLY</text>
                <text x="24" y="160" fill="var(--text-primary)" font-family="var(--font-sans)" font-size="10.5" font-weight="600">127.0.0.1 · Token Guarded</text>

                <rect x="190" y="132" width="160" height="36" rx="6" fill="var(--bg-subtle)" stroke="var(--border)"/>
                <text x="200" y="147" fill="var(--accent)" font-family="var(--font-mono)" font-size="9">PRIVACY</text>
                <text x="200" y="160" fill="var(--text-primary)" font-family="var(--font-sans)" font-size="10.5" font-weight="600">No Ads · Zero Tracking</text>

                <rect x="366" y="132" width="160" height="36" rx="6" fill="var(--bg-subtle)" stroke="var(--border)"/>
                <text x="376" y="147" fill="var(--text-tertiary)" font-family="var(--font-mono)" font-size="9">DELIVERY</text>
                <text x="376" y="160" fill="var(--text-primary)" font-family="var(--font-sans)" font-size="10.5" font-weight="600">EXE / ZIP / APK · SHA-256</text>
            </svg>
        `;
    }

    function openCaseStudyDrawer(projectId) {
        const project = portfolioData.projects.find((p) => p.id === projectId);
        if (!project || !drawerBackdrop || !drawerBodyEl) return;

        lastFocusedBeforeModal = document.activeElement;
        if (drawerCategoryEl) drawerCategoryEl.textContent = project.category;
        if (drawerTitleEl) drawerTitleEl.textContent = project.title;

        const cs = project.caseStudy || {};

        drawerBodyEl.innerHTML = `
            ${cs.problem ? `
                <div class="drawer-section">
                    <div class="drawer-section-label">Problem Statement</div>
                    <div class="drawer-problem-box">${escapeHtml(cs.problem)}</div>
                </div>
            ` : ''}

            ${cs.visualType ? `
                <div class="drawer-section">
                    <div class="drawer-section-label">Verified Results &amp; Architecture</div>
                    <div class="drawer-visual-card">
                        ${renderCaseStudySvg(cs.visualType)}
                    </div>
                </div>
            ` : ''}

            ${cs.pipeline?.length ? `
                <div class="drawer-section">
                    <div class="drawer-section-label">End-to-End Pipeline</div>
                    <div class="drawer-pipeline-grid">
                        ${cs.pipeline.map((p) => `
                            <div class="pipeline-step-card">
                                <div class="pipeline-step-title">${escapeHtml(p.step)}</div>
                                <div class="pipeline-step-detail">${escapeHtml(p.detail)}</div>
                            </div>
                        `).join('')}
                    </div>
                </div>
            ` : ''}

            <div class="drawer-section">
                <div class="drawer-section-label">Methodology &amp; Implementation</div>
                <ul class="project-description">
                    ${project.descriptions.map((item) => `<li>${escapeHtml(item)}</li>`).join('')}
                </ul>
            </div>

            ${cs.modelsEvaluated?.length ? `
                <div class="drawer-section">
                    <div class="drawer-section-label">Models &amp; Components Evaluated</div>
                    <div class="drawer-models-grid">
                        ${cs.modelsEvaluated.map((m) => `
                            <div class="drawer-model-row">
                                <span class="drawer-model-name">${escapeHtml(m.name)}</span>
                                <span class="drawer-model-badge ${m.badge.includes('Selected') || m.badge.includes('Top') || m.badge.includes('Final') ? 'is-top' : ''}">
                                    ${escapeHtml(m.note || m.badge)}
                                </span>
                            </div>
                        `).join('')}
                    </div>
                </div>
            ` : ''}

            ${cs.drivers?.length ? `
                <div class="drawer-section">
                    <div class="drawer-section-label">Key Drivers &amp; Takeaways</div>
                    <div class="drawer-drivers-row">
                        ${cs.drivers.map((d) => `<span class="driver-chip">${escapeHtml(d)}</span>`).join('')}
                    </div>
                </div>
            ` : ''}

            ${(project.link || project.github) ? `
                <div class="drawer-footer-links">
                    ${project.link ? `
                        <a href="${escapeHtml(project.link)}" target="_blank" rel="noopener noreferrer" class="btn-craft btn-primary-craft">
                            <i class="fas fa-arrow-up-right-from-square" aria-hidden="true"></i>
                            <span>${escapeHtml(project.drawerLinkLabel || 'Open Live Streamlit App')}</span>
                        </a>
                    ` : ''}
                    ${project.github ? `
                        <a href="${escapeHtml(project.github)}" target="_blank" rel="noopener noreferrer" class="btn-craft btn-ghost-craft">
                            <i class="fab fa-github" aria-hidden="true"></i>
                            <span>Inspect Source on GitHub</span>
                        </a>
                    ` : ''}
                </div>
            ` : ''}
        `;

        drawerBackdrop.classList.add('is-open');
        drawerBackdrop.setAttribute('aria-hidden', 'false');
        document.body.style.overflow = 'hidden';
        setTimeout(() => closeDrawerBtn?.focus(), 40);
    }

    function closeCaseStudyDrawer() {
        if (!drawerBackdrop) return;
        drawerBackdrop.classList.remove('is-open');
        drawerBackdrop.setAttribute('aria-hidden', 'true');
        document.body.style.overflow = '';
        if (lastFocusedBeforeModal && typeof lastFocusedBeforeModal.focus === 'function') {
            lastFocusedBeforeModal.focus();
        }
    }

    if (closeDrawerBtn) closeDrawerBtn.addEventListener('click', closeCaseStudyDrawer);
    if (drawerBackdrop) {
        drawerBackdrop.addEventListener('click', (e) => {
            if (e.target === drawerBackdrop) closeCaseStudyDrawer();
        });
    }

    // --------------------------------------------------------------------------
    // 9. Interactive Resume Preview Modal
    // --------------------------------------------------------------------------
    const resumeModal = document.getElementById('resume-modal');
    const resumeFrame = document.getElementById('resume-pdf-frame');
    const closeResumeBtn = document.getElementById('close-resume-modal');

    function openResumeModal() {
        if (!resumeModal) return;
        lastFocusedBeforeModal = document.activeElement;
        const pdfPath = portfolioData?.personalInfo?.resumeFile || 'Amlan_Sarkar_Resume.pdf';
        const targetSrc = `${pdfPath}?v=3.4#view=FitH`;
        if (resumeFrame && resumeFrame.getAttribute('src') !== targetSrc) {
            resumeFrame.setAttribute('src', targetSrc);
        }
        resumeModal.classList.add('is-open');
        resumeModal.setAttribute('aria-hidden', 'false');
        document.body.style.overflow = 'hidden';
        setTimeout(() => closeResumeBtn?.focus(), 40);
    }

    function closeResumeModal() {
        if (!resumeModal) return;
        resumeModal.classList.remove('is-open');
        resumeModal.setAttribute('aria-hidden', 'true');
        document.body.style.overflow = '';
        if (lastFocusedBeforeModal && typeof lastFocusedBeforeModal.focus === 'function') {
            lastFocusedBeforeModal.focus();
        }
    }

    document.querySelectorAll('[data-open-resume="true"]').forEach((btn) => {
        btn.addEventListener('click', openResumeModal);
    });

    if (closeResumeBtn) closeResumeBtn.addEventListener('click', closeResumeModal);
    if (resumeModal) {
        resumeModal.addEventListener('click', (e) => {
            if (e.target === resumeModal) closeResumeModal();
        });
    }

    // --------------------------------------------------------------------------
    // 10. Dynamic Cmd+K Command Palette
    // --------------------------------------------------------------------------
    const commandModal = document.getElementById('command-modal');
    const openCommandBtn = document.getElementById('open-command-palette');
    const mobileDockCmdBtn = document.getElementById('mobile-dock-cmd');
    const closeCommandBtn = document.getElementById('close-command-palette');
    const cmdSearchInput = document.getElementById('cmd-search-input');
    const cmdResultsContainer = document.getElementById('cmd-results');
    let allCmdItems = [];

    function buildCommandPalette() {
        if (!cmdResultsContainer || typeof portfolioData === 'undefined') return;

        const navEntries = [
            { label: 'About & Overview', shortcut: '#about', icon: 'far fa-user', target: '#about' },
            { label: 'Experience (IBM SkillsBuild & IIIT Ranchi)', shortcut: '#experience', icon: 'far fa-building', target: '#experience' },
            { label: 'Projects & Selected Work', shortcut: '#projects', icon: 'fas fa-layer-group', target: '#projects' },
            { label: 'Skills & Expertise', shortcut: '#skills', icon: 'fas fa-code', target: '#skills' },
            { label: 'Education & Certifications', shortcut: '#education', icon: 'fas fa-graduation-cap', target: '#education' },
            { label: 'Get in Touch & Off the Clock', shortcut: '#contact', icon: 'far fa-envelope', target: '#contact' }
        ];

        const caseStudyEntries = portfolioData.projects.map((p) => ({
            label: `Case Study: ${p.title}`,
            shortcut: 'Drawer',
            icon: 'fas fa-chart-column',
            projectId: p.id
        }));

        const featuredSkills = ['Python', 'SQL', 'Pandas', 'Scikit-Learn', 'XGBoost', 'SHAP', 'Streamlit'];

        cmdResultsContainer.innerHTML = `
            <div class="cmd-group-label">Navigation</div>
            ${navEntries.map((item) => `
                <div class="cmd-item" role="option" tabindex="0" data-action="navigate" data-target="${item.target}">
                    <i class="${item.icon} cmd-item-icon" aria-hidden="true"></i>
                    <span class="cmd-item-text">${escapeHtml(item.label)}</span>
                    <span class="cmd-item-shortcut">${item.shortcut}</span>
                </div>
            `).join('')}

            <div class="cmd-group-label">Project Case Studies</div>
            ${caseStudyEntries.map((item) => `
                <div class="cmd-item" role="option" tabindex="0" data-action="case-study" data-project-id="${escapeHtml(item.projectId)}">
                    <i class="${item.icon} cmd-item-icon" aria-hidden="true"></i>
                    <span class="cmd-item-text">${escapeHtml(item.label)}</span>
                    <span class="cmd-item-shortcut">${item.shortcut}</span>
                </div>
            `).join('')}

            <div class="cmd-group-label">Filter Proof by Skill</div>
            ${featuredSkills.map((skill) => `
                <div class="cmd-item" role="option" tabindex="0" data-action="filter-skill" data-skill="${escapeHtml(skill)}">
                    <i class="fas fa-filter cmd-item-icon" aria-hidden="true"></i>
                    <span class="cmd-item-text">Filter by ${escapeHtml(skill)}</span>
                    <span class="cmd-item-shortcut">Proof</span>
                </div>
            `).join('')}

            <div class="cmd-group-label">Actions</div>
            <div class="cmd-item" role="option" tabindex="0" data-action="open-resume">
                <i class="far fa-file-pdf cmd-item-icon" aria-hidden="true"></i>
                <span class="cmd-item-text">Preview Resume (PDF)</span>
                <span class="cmd-item-shortcut">CV</span>
            </div>
            <div class="cmd-item" role="option" tabindex="0" data-action="copy-email">
                <i class="far fa-copy cmd-item-icon" aria-hidden="true"></i>
                <span class="cmd-item-text">Copy Email Address</span>
                <span class="cmd-item-shortcut">${escapeHtml(emailToCopy)}</span>
            </div>
            <div class="cmd-item" role="option" tabindex="0" data-action="copy-phone">
                <i class="fas fa-phone cmd-item-icon" aria-hidden="true"></i>
                <span class="cmd-item-text">Copy Phone Number</span>
                <span class="cmd-item-shortcut">${escapeHtml(phoneToCopy)}</span>
            </div>
            <div class="cmd-item" role="option" tabindex="0" data-action="toggle-theme">
                <i class="fas fa-circle-half-stroke cmd-item-icon" aria-hidden="true"></i>
                <span class="cmd-item-text">Toggle Dark / Light Mode</span>
                <span class="cmd-item-shortcut">T</span>
            </div>

            <div class="cmd-group-label">External Links</div>
            <div class="cmd-item" role="option" tabindex="0" data-action="open-url" data-url="${escapeHtml(portfolioData.personalInfo.github)}">
                <i class="fab fa-github cmd-item-icon" aria-hidden="true"></i>
                <span class="cmd-item-text">GitHub Profile</span>
                <span class="cmd-item-shortcut">github.com</span>
            </div>
            <div class="cmd-item" role="option" tabindex="0" data-action="open-url" data-url="${escapeHtml(portfolioData.personalInfo.linkedin)}">
                <i class="fab fa-linkedin cmd-item-icon" aria-hidden="true"></i>
                <span class="cmd-item-text">LinkedIn Profile</span>
                <span class="cmd-item-shortcut">linkedin.com</span>
            </div>
        `;

        allCmdItems = Array.from(cmdResultsContainer.querySelectorAll('.cmd-item'));
        allCmdItems.forEach((item) => {
            item.addEventListener('click', () => executeCmdItem(item));
        });
    }

    function openCommandPalette() {
        if (!commandModal) return;
        lastFocusedBeforeModal = document.activeElement;
        commandModal.classList.add('is-open');
        commandModal.setAttribute('aria-hidden', 'false');
        if (cmdSearchInput) {
            cmdSearchInput.value = '';
            filterCmdItems('');
            setTimeout(() => cmdSearchInput.focus(), 40);
        }
    }

    function closeCommandPalette() {
        if (!commandModal) return;
        commandModal.classList.remove('is-open');
        commandModal.setAttribute('aria-hidden', 'true');
        if (lastFocusedBeforeModal && typeof lastFocusedBeforeModal.focus === 'function') {
            lastFocusedBeforeModal.focus();
        }
    }

    function filterCmdItems(query) {
        const cleanQuery = query.trim().toLowerCase();
        allCmdItems.forEach((item) => {
            const text = item.textContent.toLowerCase();
            const action = item.getAttribute('data-action') || '';
            const target = item.getAttribute('data-target') || '';
            const isMatch = text.includes(cleanQuery) || action.includes(cleanQuery) || target.includes(cleanQuery);
            item.style.display = isMatch ? 'flex' : 'none';
            item.classList.remove('is-selected');
        });

        if (cmdResultsContainer) {
            cmdResultsContainer.querySelectorAll('.cmd-group-label').forEach((label) => {
                let nextEl = label.nextElementSibling;
                let hasVisibleSibling = false;
                while (nextEl && !nextEl.classList.contains('cmd-group-label')) {
                    if (nextEl.classList.contains('cmd-item') && nextEl.style.display !== 'none') {
                        hasVisibleSibling = true;
                        break;
                    }
                    nextEl = nextEl.nextElementSibling;
                }
                label.style.display = hasVisibleSibling ? 'block' : 'none';
            });
        }

        const firstVisible = allCmdItems.find((item) => item.style.display !== 'none');
        if (firstVisible) firstVisible.classList.add('is-selected');
    }

    function executeCmdItem(item) {
        if (!item) return;
        const action = item.getAttribute('data-action');
        const target = item.getAttribute('data-target');
        const url = item.getAttribute('data-url');
        const projectId = item.getAttribute('data-project-id');
        const skill = item.getAttribute('data-skill');

        closeCommandPalette();

        if (action === 'navigate' && target) {
            document.querySelector(target)?.scrollIntoView({ behavior: 'smooth' });
        } else if (action === 'case-study' && projectId) {
            openCaseStudyDrawer(projectId);
        } else if (action === 'filter-skill' && skill) {
            if (activeSkillFilter === skill) activeSkillFilter = null;
            toggleSkillFilter(skill, true);
        } else if (action === 'open-resume') {
            openResumeModal();
        } else if (action === 'copy-email') {
            copyTextToClipboard(emailToCopy, emailToCopy, heroCopyBtn);
        } else if (action === 'copy-phone') {
            copyTextToClipboard(phoneToCopy, phoneToCopy);
        } else if (action === 'toggle-theme') {
            toggleTheme(true);
        } else if (action === 'open-url' && url) {
            window.open(url, '_blank', 'noopener,noreferrer');
        }
    }

    if (openCommandBtn) openCommandBtn.addEventListener('click', openCommandPalette);
    if (mobileDockCmdBtn) mobileDockCmdBtn.addEventListener('click', openCommandPalette);
    if (closeCommandBtn) closeCommandBtn.addEventListener('click', closeCommandPalette);
    if (commandModal) {
        commandModal.addEventListener('click', (e) => {
            if (e.target === commandModal) closeCommandPalette();
        });
    }
    if (cmdSearchInput) {
        cmdSearchInput.addEventListener('input', (e) => filterCmdItems(e.target.value));
    }

    // --------------------------------------------------------------------------
    // 11. Global Keyboard Shortcuts & Event Delegation
    // --------------------------------------------------------------------------
    document.addEventListener('click', (e) => {
        const caseStudyBtn = e.target.closest('[data-open-case-study]');
        if (caseStudyBtn) {
            openCaseStudyDrawer(caseStudyBtn.getAttribute('data-open-case-study'));
            return;
        }

        const skillBtn = e.target.closest('[data-skill-filter]');
        if (skillBtn) {
            const skill = skillBtn.getAttribute('data-skill-filter');
            const fromSkillsSection = Boolean(skillBtn.closest('#skills-grid'));
            toggleSkillFilter(skill, fromSkillsSection);
        }
    });

    window.addEventListener('keydown', (e) => {
        if ((e.metaKey || e.ctrlKey) && (e.key === 'k' || e.key === 'K')) {
            e.preventDefault();
            if (commandModal?.classList.contains('is-open')) {
                closeCommandPalette();
            } else {
                openCommandPalette();
            }
            return;
        }

        if (e.key === 'Escape') {
            if (commandModal?.classList.contains('is-open')) {
                e.preventDefault();
                closeCommandPalette();
            } else if (resumeModal?.classList.contains('is-open')) {
                e.preventDefault();
                closeResumeModal();
            } else if (drawerBackdrop?.classList.contains('is-open')) {
                e.preventDefault();
                closeCaseStudyDrawer();
            }
            return;
        }

        const anyOverlayOpen =
            commandModal?.classList.contains('is-open') ||
            resumeModal?.classList.contains('is-open') ||
            drawerBackdrop?.classList.contains('is-open');

        if ((e.key === 't' || e.key === 'T') && !e.metaKey && !e.ctrlKey && !e.altKey) {
            const activeTag = document.activeElement ? document.activeElement.tagName.toLowerCase() : '';
            const isEditing = activeTag === 'input' || activeTag === 'textarea' || document.activeElement?.isContentEditable;
            if (!isEditing && !anyOverlayOpen) {
                e.preventDefault();
                toggleTheme(true);
                return;
            }
        }

        if (commandModal?.classList.contains('is-open')) {
            const visibleItems = allCmdItems.filter((item) => item.style.display !== 'none');
            if (!visibleItems.length) return;

            const currentIndex = visibleItems.findIndex((item) => item.classList.contains('is-selected'));

            if (e.key === 'ArrowDown') {
                e.preventDefault();
                const nextIndex = (currentIndex + 1) % visibleItems.length;
                visibleItems.forEach((i) => i.classList.remove('is-selected'));
                visibleItems[nextIndex].classList.add('is-selected');
                visibleItems[nextIndex].scrollIntoView({ block: 'nearest' });
            } else if (e.key === 'ArrowUp') {
                e.preventDefault();
                const prevIndex = (currentIndex - 1 + visibleItems.length) % visibleItems.length;
                visibleItems.forEach((i) => i.classList.remove('is-selected'));
                visibleItems[prevIndex].classList.add('is-selected');
                visibleItems[prevIndex].scrollIntoView({ block: 'nearest' });
            } else if (e.key === 'Enter') {
                e.preventDefault();
                executeCmdItem(currentIndex >= 0 ? visibleItems[currentIndex] : visibleItems[0]);
            }
        }
    });

    // --------------------------------------------------------------------------
    // 12. Scroll-Spy, Progress Line & Staggered Reveals
    // --------------------------------------------------------------------------
    const progressBar = document.getElementById('scroll-progress-bar');
    const trackedSections = Array.from(document.querySelectorAll('main section[id]'));
    const navLinks = Array.from(document.querySelectorAll('.nav-link[data-section], .mobile-dock-item[data-section]'));
    let scrollRafPending = false;

    function updateScrollEffects() {
        scrollRafPending = false;
        const scrollTop = window.scrollY || document.documentElement.scrollTop;
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;

        if (progressBar) {
            const pct = docHeight > 0 ? Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)) : 0;
            progressBar.style.width = `${pct.toFixed(1)}%`;
        }

        let currentId = trackedSections[0]?.id || 'about';
        const offset = 140;
        for (const section of trackedSections) {
            if (section.offsetTop - offset <= scrollTop) {
                currentId = section.id;
            }
        }

        if (window.innerHeight + scrollTop >= document.documentElement.scrollHeight - 24) {
            currentId = trackedSections[trackedSections.length - 1]?.id || currentId;
        }

        navLinks.forEach((link) => {
            link.classList.toggle('is-active', link.getAttribute('data-section') === currentId);
        });
    }

    window.addEventListener('scroll', () => {
        if (!scrollRafPending) {
            scrollRafPending = true;
            window.requestAnimationFrame(updateScrollEffects);
        }
    }, { passive: true });

    function initScrollReveals() {
        const revealEls = document.querySelectorAll('.reveal-on-scroll');
        if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
            revealEls.forEach((el) => el.classList.add('is-revealed'));
            return;
        }

        const observer = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('is-revealed');
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.08, rootMargin: '0px 0px -24px 0px' });

        revealEls.forEach((el) => observer.observe(el));
    }

    // --------------------------------------------------------------------------
    // 13. Smooth Anchor Navigation & Boot Sequence
    // --------------------------------------------------------------------------
    document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
        anchor.addEventListener('click', function (e) {
            const targetId = this.getAttribute('href');
            if (!targetId || targetId === '#') return;
            const targetEl = document.querySelector(targetId);
            if (targetEl) {
                e.preventDefault();
                targetEl.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });

    if (typeof portfolioData !== 'undefined') {
        renderBentoTelemetry();
        renderExperience();
        renderProjects();
        renderSkills();
        renderEducation();
        renderCertFilterBar();
        renderCertifications();
        renderInterests();
        buildCommandPalette();
        initScrollReveals();
        updateScrollEffects();
    } else {
        console.error('portfolioData is not available.');
    }
});
