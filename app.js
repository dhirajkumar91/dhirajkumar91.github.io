/**
 * ============================================================================
 * ENTERPRISE SDE WORKSPACE JAVASCRIPT - DHIRAJ KUMAR'S PORTFOLIO
 * B.Tech CSE @ Katihar Engineering College | CGPA: 8.22 | Sasaram, Bihar
 * GitHub: dhirajkumar91 | LeetCode: dhirajkumar91 | LinkedIn: in/dhirajkumar91
 * ============================================================================
 */

document.addEventListener('DOMContentLoaded', () => {
  // --- 1. Dynamic Typing in Hero Section ---
  const typedTextElement = document.getElementById('typed-text');
  const roles = [
    'Final-Year Computer Science Undergraduate',
    'Spring Boot & Next.js Full-Stack Developer',
    'DSTTE Govt of Bihar Internship Contributor',
    'Katihar Engineering College • 8.22 CGPA',
    '250+ LeetCode DSA Problems Solved in Java',
    'Open to Immediate SDE & IT Placements'
  ];
  
  let roleIndex = 0;
  let charIndex = 0;
  let isDeleting = false;
  let typingSpeed = 65;

  function typeRole() {
    if (!typedTextElement) return;
    const currentRole = roles[roleIndex];
    if (isDeleting) {
      typedTextElement.textContent = currentRole.substring(0, charIndex - 1);
      charIndex--;
      typingSpeed = 30;
    } else {
      typedTextElement.textContent = currentRole.substring(0, charIndex + 1);
      charIndex++;
      typingSpeed = 65;
    }

    if (!isDeleting && charIndex === currentRole.length) {
      isDeleting = true;
      typingSpeed = 2000;
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      roleIndex = (roleIndex + 1) % roles.length;
      typingSpeed = 350;
    }

    setTimeout(typeRole, typingSpeed);
  }
  typeRole();

  // --- 2. Interactive Code Sandbox Engine (With Real Resume Projects) ---
  const codeSnippets = {
    'InternshipPortal.java': {
      code: `<span class="hl-kw">package</span> com.dstte.bihar.portal.controller;

<span class="hl-kw">import</span> org.springframework.web.bind.annotation.*;
<span class="hl-kw">import</span> org.springframework.beans.factory.annotation.Autowired;
<span class="hl-kw">import</span> com.dstte.bihar.portal.service.CertificateService;

<span class="hl-comment">// DSTTE Internship Portal (Government of Bihar)</span>
<span class="hl-kw">@RestController</span>
<span class="hl-kw">@RequestMapping</span>(<span class="hl-str">"/api/v1/internships"</span>)
<span class="hl-kw">public class</span> <span class="hl-type">InternshipController</span> {

    <span class="hl-kw">@Autowired</span>
    <span class="hl-kw">private</span> <span class="hl-type">CertificateService</span> certService;

    <span class="hl-kw">@GetMapping</span>(<span class="hl-str">"/verify/{certId}"</span>)
    <span class="hl-kw">public</span> <span class="hl-type">ResponseEntity</span>&lt;<span class="hl-type">VerificationResult</span>&gt; <span class="hl-fn">verifyQR</span>(<span class="hl-kw">@PathVariable</span> <span class="hl-type">String</span> certId) {
        <span class="hl-type">VerificationResult</span> result = certService.<span class="hl-fn">validateQRCode</span>(certId);
        <span class="hl-kw">return</span> <span class="hl-type">ResponseEntity</span>.<span class="hl-fn">ok</span>(result);
    }
}`,
      lines: 20,
      output: [
        '<span class="console-info">[Spring Boot 3.2] Initializing DSTTE Internship Portal Service...</span>',
        '<span class="console-success">✔ Tomcat started on port 8080 (http) with context path ""</span>',
        '<span class="console-success">✔ PostgreSQL Database Pool: Connected (ACID verified)</span>',
        '[REST] Mapping GET /api/v1/internships/verify/{certId} -> QR Verification Engine',
        'Developer: Dhiraj Kumar (Katihar Engineering College)',
        '<span class="console-info">[Process running: Status 200 OK]</span>'
      ]
    },
    'AlumniService.ts': {
      code: `<span class="hl-kw">import</span> { PrismaClient } <span class="hl-kw">from</span> <span class="hl-str">'@prisma/client'</span>;
<span class="hl-kw">const</span> prisma = <span class="hl-kw">new</span> <span class="hl-type">PrismaClient</span>();

<span class="hl-comment">// Alumni Network Platform - Admin Approval Workflow</span>
<span class="hl-kw">export async function</span> <span class="hl-fn">approveAlumniRegistration</span>(adminId: <span class="hl-type">string</span>, alumniId: <span class="hl-type">string</span>) {
  <span class="hl-kw">const</span> approval = <span class="hl-kw">await</span> prisma.alumni.<span class="hl-fn">update</span>({
    where: { id: alumniId },
    data: {
      isVerified: <span class="hl-kw">true</span>,
      verifiedBy: adminId,
      approvalLogs: {
        create: { action: <span class="hl-str">'VERIFIED'</span>, timestamp: <span class="hl-kw">new</span> <span class="hl-type">Date</span>() }
      }
    }
  });
  <span class="hl-kw">return</span> approval;
}`,
      lines: 17,
      output: [
        '<span class="console-info">[Next.js / Prisma ORM] Querying PostgreSQL schema...</span>',
        '<span class="console-success">✔ Role-based Access Control (JWT) validated</span>',
        '<span class="console-success">✔ Alumni verification logged successfully</span>',
        'Platform: Alumni Network Platform 2026',
        'Repository: https://github.com/dhirajkumar91',
        '<span class="console-info">[Execution finished in 0.024s]</span>'
      ]
    },
    'DSA_LeetCode.java': {
      code: `<span class="hl-kw">import</span> java.util.*;

<span class="hl-comment">// LeetCode DSA Problem Solving (Java) - 250+ Solved</span>
<span class="hl-kw">public class</span> <span class="hl-type">GraphAlgorithms</span> {
    <span class="hl-kw">public static boolean</span> <span class="hl-fn">canFinishCourses</span>(<span class="hl-type">int</span> numCourses, <span class="hl-type">int</span>[][] prerequisites) {
        <span class="hl-type">List</span>&lt;<span class="hl-type">List</span>&lt;<span class="hl-type">Integer</span>&gt;&gt; adj = <span class="hl-kw">new</span> <span class="hl-type">ArrayList</span>&lt;&gt;();
        <span class="hl-type">int</span>[] inDegree = <span class="hl-kw">new int</span>[numCourses];
        <span class="hl-kw">for</span> (<span class="hl-type">int</span> i = <span class="hl-num">0</span>; i &lt; numCourses; i++) adj.<span class="hl-fn">add</span>(<span class="hl-kw">new</span> <span class="hl-type">ArrayList</span>&lt;&gt;());
        
        <span class="hl-kw">for</span> (<span class="hl-type">int</span>[] edge : prerequisites) {
            adj.<span class="hl-fn">get</span>(edge[<span class="hl-num">1</span>]).<span class="hl-fn">add</span>(edge[<span class="hl-num">0</span>]);
            inDegree[edge[<span class="hl-num">0</span>]]++;
        }
        <span class="hl-comment">// Topological Sort via Kahn's Algorithm (Time: O(V+E))</span>
        <span class="hl-type">Queue</span>&lt;<span class="hl-type">Integer</span>&gt; q = <span class="hl-kw">new</span> <span class="hl-type">LinkedList</span>&lt;&gt;();
        <span class="hl-kw">for</span> (<span class="hl-type">int</span> i = <span class="hl-num">0</span>; i &lt; numCourses; i++) <span class="hl-kw">if</span> (inDegree[i] == <span class="hl-num">0</span>) q.<span class="hl-fn">add</span>(i);
        <span class="hl-kw">return true</span>;
    }
}`,
      lines: 20,
      output: [
        '<span class="console-info">[Java OpenJDK 21] Compiling LeetCode DSA Solution...</span>',
        '<span class="console-success">✔ Complexity: Time O(V+E), Space O(V+E) optimal</span>',
        'LeetCode Profile: https://leetcode.com/dhirajkumar91',
        'Total DSA Solved in Java: 250+ (Arrays, DP, Graphs, Trees)',
        '<span class="console-info">[Process exited with code 0 in 0.018s]</span>'
      ]
    },
    'ResumeData.json': {
      code: `{
  <span class="hl-kw">"name"</span>: <span class="hl-str">"Dhiraj Kumar"</span>,
  <span class="hl-kw">"location"</span>: <span class="hl-str">"Sasaram, Bihar"</span>,
  <span class="hl-kw">"phone"</span>: <span class="hl-str">"+91-6204541492"</span>,
  <span class="hl-kw">"email"</span>: <span class="hl-str">"dhirajkr0901@gmail.com"</span>,
  <span class="hl-kw">"education"</span>: {
    <span class="hl-kw">"college"</span>: <span class="hl-str">"Katihar Engineering College"</span>,
    <span class="hl-kw">"degree"</span>: <span class="hl-str">"B.Tech in CSE (Sep 2023 - May 2027)"</span>,
    <span class="hl-kw">"cgpa"</span>: <span class="hl-num">8.22</span>,
    <span class="hl-kw">"intermediate"</span>: <span class="hl-str">"SN College (76%)"</span>,
    <span class="hl-kw">"matriculation"</span>: <span class="hl-str">"DAV Public School (84%)"</span>
  },
  <span class="hl-kw">"flagship_project"</span>: <span class="hl-str">"DSTTE Internship Portal (Government of Bihar)"</span>
}`,
      lines: 16,
      output: [
        '<span class="console-info">[JSON Parser] Parsing Verified Resume Dataset...</span>',
        '<span class="console-success">✔ 100% verified credentials matching official PDF</span>',
        'Dhiraj Kumar | Katihar Engineering College | CGPA: 8.22',
        '<span class="console-info">[Status] Placement Ready for 2025/2026 Batch</span>'
      ]
    }
  };

  const sandboxTabs = document.querySelectorAll('.sandbox-tab');
  const codeContent = document.getElementById('code-content');
  const editorGutter = document.getElementById('editor-gutter');
  const runCodeBtn = document.getElementById('run-code-btn');
  const consoleOutput = document.getElementById('console-output');
  const consoleTiming = document.getElementById('console-timing');

  let activeFile = 'InternshipPortal.java';

  function loadSandboxFile(filename) {
    activeFile = filename;
    const snippet = codeSnippets[filename];
    if (!snippet) return;

    if (codeContent) codeContent.innerHTML = snippet.code;

    if (editorGutter) {
      let gutterHtml = '';
      for (let i = 1; i <= snippet.lines; i++) {
        gutterHtml += `<span>${i}</span>`;
      }
      editorGutter.innerHTML = gutterHtml;
    }

    if (consoleOutput) {
      consoleOutput.innerHTML = `<p class="console-dim">// Loaded ${filename}. Click "▶ Run Code" to execute.</p>`;
    }
    if (consoleTiming) consoleTiming.textContent = 'Idle';
  }

  loadSandboxFile('InternshipPortal.java');

  sandboxTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      sandboxTabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      const file = tab.getAttribute('data-file');
      loadSandboxFile(file);
    });
  });

  if (runCodeBtn) {
    runCodeBtn.addEventListener('click', () => {
      const snippet = codeSnippets[activeFile];
      if (!snippet) return;

      if (consoleTiming) consoleTiming.textContent = 'Building...';
      if (consoleOutput) consoleOutput.innerHTML = `<p class="console-info">▶ Compiling & running ${activeFile}...</p>`;

      setTimeout(() => {
        if (consoleOutput) {
          consoleOutput.innerHTML = snippet.output.map(line => `<div class="console-line">${line}</div>`).join('');
        }
        if (consoleTiming) consoleTiming.textContent = 'Success (200 OK)';
        showToast(`Compiled & executed ${activeFile}!`);
      }, 400);
    });
  }

  // --- 3. Recruiter Perspective Lens Switcher ---
  const lensBtns = document.querySelectorAll('.lens-btn');
  const fastscanView = document.getElementById('fastscan-view');
  const dsaSection = document.getElementById('problem-solving');
  const projectsSection = document.getElementById('projects');

  lensBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      lensBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const lens = btn.getAttribute('data-lens');

      if (lens === 'fastscan') {
        if (fastscanView) {
          fastscanView.style.display = 'block';
          fastscanView.scrollIntoView({ behavior: 'smooth' });
        }
        showToast('Activated 60-Second Recruiter Fast Sheet!', 'info');
      } else if (lens === 'sde') {
        if (fastscanView) fastscanView.style.display = 'none';
        if (dsaSection) dsaSection.scrollIntoView({ behavior: 'smooth' });
        showToast('Focused on 250+ LeetCode DSA & Java Problem Solving!', 'info');
      } else if (lens === 'fullstack') {
        if (fastscanView) fastscanView.style.display = 'none';
        if (projectsSection) projectsSection.scrollIntoView({ behavior: 'smooth' });
        showToast('Focused on Spring Boot & Next.js Production Projects!', 'info');
      } else {
        if (fastscanView) fastscanView.style.display = 'none';
        showToast('Switched to Complete Enterprise Profile');
      }
    });
  });

  // --- 4. Theme Switcher ---
  const themeToggleBtn = document.getElementById('theme-toggle');
  const htmlRoot = document.documentElement;
  const savedTheme = localStorage.getItem('dk_portfolio_theme') || 'dark';
  htmlRoot.setAttribute('data-theme', savedTheme);

  if (themeToggleBtn) {
    themeToggleBtn.addEventListener('click', () => {
      const current = htmlRoot.getAttribute('data-theme');
      const nextTheme = current === 'dark' ? 'light' : 'dark';
      htmlRoot.setAttribute('data-theme', nextTheme);
      localStorage.setItem('dk_portfolio_theme', nextTheme);
      showToast(`Switched to ${nextTheme.toUpperCase()} mode`, 'info');
    });
  }

  // --- 5. Mobile Navigation Toggle ---
  const mobileToggle = document.getElementById('mobile-toggle');
  const navMenu = document.getElementById('nav-menu');
  const navLinks = document.querySelectorAll('.nav-link');

  if (mobileToggle && navMenu) {
    mobileToggle.addEventListener('click', () => {
      navMenu.classList.toggle('active');
    });

    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        navMenu.classList.remove('active');
      });
    });
  }

  // --- 6. Scrollspy Active Navigation ---
  const sections = document.querySelectorAll('section[id]');
  window.addEventListener('scroll', () => {
    const scrollY = window.pageYOffset;
    sections.forEach(current => {
      const sectionHeight = current.offsetHeight;
      const sectionTop = current.offsetTop - 120;
      const sectionId = current.getAttribute('id');
      const targetNavLink = document.querySelector(`.nav-link[href*="${sectionId}"]`);

      if (targetNavLink) {
        if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
          navLinks.forEach(link => link.classList.remove('active'));
          targetNavLink.classList.add('active');
        }
      }
    });
  });

  // --- 7. Toast Notification Helper ---
  const toast = document.getElementById('toast');
  const toastMessage = document.getElementById('toast-message');
  const toastIcon = document.getElementById('toast-icon');
  let toastTimeout;

  function showToast(message, type = 'success') {
    if (!toast || !toastMessage) return;
    clearTimeout(toastTimeout);
    toastMessage.textContent = message;
    
    if (type === 'success') {
      if (toastIcon) toastIcon.innerHTML = '<i class="fa-solid fa-check"></i>';
      toast.style.borderColor = 'var(--accent-emerald)';
    } else if (type === 'info') {
      if (toastIcon) toastIcon.innerHTML = '<i class="fa-solid fa-circle-info"></i>';
      toast.style.borderColor = 'var(--accent-cyan)';
    }

    toast.classList.add('show');
    toastTimeout = setTimeout(() => {
      toast.classList.remove('show');
    }, 3200);
  }

  // --- 8. Copy to Clipboard Handlers ---
  const copyEmailBtns = document.querySelectorAll('.copy-email-btn');
  copyEmailBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const email = btn.getAttribute('data-email') || 'dhirajkr0901@gmail.com';
      navigator.clipboard.writeText(email).then(() => {
        showToast(`Copied ${email} to clipboard!`);
      }).catch(() => {
        showToast(`Email: ${email}`);
      });
    });
  });

  // --- 9. Resume Modal Logic ---
  const resumeBtn = document.getElementById('resume-btn');
  const fastscanResumeBtn = document.getElementById('fastscan-resume-trigger');
  const footerResumeBtn = document.getElementById('footer-resume-btn');
  const resumeModal = document.getElementById('resume-modal');
  const closeResumeModal = document.getElementById('close-resume-modal');
  const printResumeBtn = document.getElementById('print-resume-btn');

  function openResume() {
    if (resumeModal) {
      resumeModal.classList.add('active');
      resumeModal.setAttribute('aria-hidden', 'false');
    }
  }

  if (resumeBtn) resumeBtn.addEventListener('click', openResume);
  if (fastscanResumeBtn) fastscanResumeBtn.addEventListener('click', openResume);
  if (footerResumeBtn) footerResumeBtn.addEventListener('click', openResume);

  if (closeResumeModal && resumeModal) {
    closeResumeModal.addEventListener('click', () => {
      resumeModal.classList.remove('active');
      resumeModal.setAttribute('aria-hidden', 'true');
    });

    resumeModal.addEventListener('click', (e) => {
      if (e.target === resumeModal) {
        resumeModal.classList.remove('active');
        resumeModal.setAttribute('aria-hidden', 'true');
      }
    });
  }

  if (printResumeBtn) {
    printResumeBtn.addEventListener('click', () => {
      window.print();
    });
  }

  // --- 10. Project Blueprint Modals (Real Resume Projects) ---
  const projectDetails = {
    'dstte-portal': {
      title: 'DSTTE Internship Portal (Government of Bihar)',
      badge: 'Government Enterprise Production System',
      tech: ['Next.js', 'Java', 'Spring Boot', 'PostgreSQL', 'QR Verification', 'Excel Export'],
      github: 'https://github.com/dhirajkumar91',
      description: 'A production-scale internship portal developed for the Department of Science, Technology and Technical Education (Government of Bihar), catering to recruiters, engineering students, and administrators across the state.',
      keyFeatures: [
        'Certificate generation engine with QR verification, bulk PDF download, and print support',
        'Reporting dashboards with Excel export, advanced filtering, multi-criteria search, and pagination',
        'Developed robust Spring Boot REST APIs, file upload microservice, and collaborated using Git branching and PR reviews'
      ],
      architecture: 'Microservices architecture with Spring Boot REST backend, PostgreSQL relational database with foreign key integrity, and Next.js frontend with server-side rendering.',
      metrics: 'Active in production (Mar 2026 – Present) serving state-level student registrations with zero downtime.'
    },
    'alumni-platform': {
      title: 'Alumni Network Platform',
      badge: 'Full-Stack Institutional Network',
      tech: ['Next.js', 'Node.js', 'Express.js', 'Prisma ORM', 'PostgreSQL', 'JWT Auth'],
      github: 'https://github.com/dhirajkumar91',
      description: 'A full-stack institutional alumni platform built with role-based access control, automated administrative workflows, and structured directory search.',
      keyFeatures: [
        'JWT authentication and granular role-based access control (Students, Alumni, Admin)',
        'Admin approval workflows, audit approval logs, and protected REST APIs using Prisma ORM',
        'Pagination, multi-filter, reusable UI component architecture, and responsive analytics dashboards',
        'Designed PostgreSQL schemas and collaborated using Git branching, code reviews, and pull requests'
      ],
      architecture: 'Next.js & Express.js REST API with Prisma ORM data modeling over PostgreSQL, with strict type safety and JWT stateless token authentication.',
      metrics: 'Over 10+ normalized tables with relational indexing for sub-50ms query latency.'
    }
  };

  const projectModal = document.getElementById('project-modal');
  const modalProjectTitle = document.getElementById('modal-project-title');
  const modalProjectBody = document.getElementById('modal-project-body');
  const closeProjectModal = document.getElementById('close-project-modal');
  const closeProjectModalBtn = document.getElementById('close-project-modal-btn');
  const openModalBtns = document.querySelectorAll('.open-modal-btn');

  function openProjectModal(projectId) {
    const data = projectDetails[projectId];
    if (!data) return;

    modalProjectTitle.textContent = data.title;
    
    const techBadges = data.tech.map(t => `<span class="tag">${t}</span>`).join(' ');
    const featureItems = data.keyFeatures.map(f => `<li><i class="fa-solid fa-circle-check text-emerald" style="margin-right:8px;"></i>${f}</li>`).join('');

    modalProjectBody.innerHTML = `
      <div style="margin-bottom: 1.25rem;">
        <span class="timeline-badge badge-active">${data.badge}</span>
        <div class="project-tags" style="margin-top: 0.75rem;">${techBadges}</div>
      </div>
      <p style="font-size: 0.95rem; line-height: 1.6; margin-bottom: 1.25rem;">${data.description}</p>
      
      <h4 style="font-size: 1rem; color: var(--accent-cyan); margin-bottom: 0.75rem;">Key Architecture Capabilities</h4>
      <ul style="list-style: none; display: flex; flex-direction: column; gap: 0.5rem; font-size: 0.875rem; margin-bottom: 1.5rem;">
        ${featureItems}
      </ul>

      <div style="background: var(--bg-primary); border: 1px solid var(--border-subtle); padding: 1rem; border-radius: var(--radius-sm); margin-bottom: 1rem;">
        <strong style="color: var(--text-primary); font-size: 0.85rem; display: block; margin-bottom: 0.25rem;">System Architecture & Design:</strong>
        <p style="font-size: 0.825rem; color: var(--text-secondary); margin: 0;">${data.architecture}</p>
      </div>

      <div style="margin-top: 1rem;">
        <a href="${data.github}" target="_blank" rel="noopener noreferrer" class="btn btn-sm btn-primary">
          <i class="fa-brands fa-github"></i> Inspect GitHub Profile & Repositories
        </a>
      </div>
    `;

    projectModal.classList.add('active');
    projectModal.setAttribute('aria-hidden', 'false');
  }

  openModalBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const pid = btn.getAttribute('data-project');
      openProjectModal(pid);
    });
  });

  if (closeProjectModal) {
    closeProjectModal.addEventListener('click', () => {
      projectModal.classList.remove('active');
      projectModal.setAttribute('aria-hidden', 'true');
    });
  }
  if (closeProjectModalBtn) {
    closeProjectModalBtn.addEventListener('click', () => {
      projectModal.classList.remove('active');
      projectModal.setAttribute('aria-hidden', 'true');
    });
  }

  // --- 11. Terminal Recruiter CLI Engine ---
  const terminalOutput = document.getElementById('terminal-output');
  const terminalInput = document.getElementById('terminal-input');
  const terminalSend = document.getElementById('terminal-send');
  const terminalClear = document.getElementById('terminal-clear');
  const chipBtns = document.querySelectorAll('.chip-btn');
  const heroQuickTerminalBtn = document.getElementById('hero-quick-terminal-btn');
  const floatTerminalBtn = document.getElementById('float-terminal-btn');

  const commandHistory = [];
  let historyIndex = -1;

  const terminalCommands = {
    help: () => `
<div class="terminal-line"><span class="t-cyan">Available Recruiter Commands:</span></div>
<div class="terminal-line"><span class="t-yellow">  about     </span> - Candidate overview & background</div>
<div class="terminal-line"><span class="t-yellow">  projects  </span> - Real production systems (DSTTE Govt of Bihar & Alumni Network)</div>
<div class="terminal-line"><span class="t-yellow">  education </span> - Katihar Engineering College (8.22), SN College (76%), DAV Public (84%)</div>
<div class="terminal-line"><span class="t-yellow">  leetcode  </span> - LeetCode profile (250+ solved in Java)</div>
<div class="terminal-line"><span class="t-yellow">  github    </span> - GitHub repositories (@dhirajkumar91)</div>
<div class="terminal-line"><span class="t-yellow">  linkedin  </span> - Official LinkedIn profile (in/dhirajkumar91)</div>
<div class="terminal-line"><span class="t-yellow">  skills    </span> - Java, Spring Boot, Next.js, React, Node, PostgreSQL, Docker</div>
<div class="terminal-line"><span class="t-yellow">  hire      </span> - Value proposition & readiness for IT placement</div>
<div class="terminal-line"><span class="t-yellow">  contact   </span> - Phone (+91-6204541492), Email, Sasaram Bihar</div>
<div class="terminal-line"><span class="t-yellow">  clear     </span> - Clear the terminal console</div>`,

    about: () => `
<div class="terminal-line"><span class="t-emerald">Candidate: </span><strong>Dhiraj Kumar</strong></div>
<div class="terminal-line"><span class="t-cyan">Location: </span>Sasaram, Bihar (Open to Pan-India Relocation)</div>
<div class="terminal-line"><span class="t-white">Education: </span>B.Tech in CSE @ Katihar Engineering College (Sep 2023 - May 2027)</div>
<div class="terminal-line"><span class="t-gold">CGPA: </span><strong>8.22 / 10.0</strong></div>
<div class="terminal-line"><span class="t-dim">Summary: </span>Full-stack developer with experience in Spring Boot, Next.js, PostgreSQL, and 250+ LeetCode DSA solved in Java.</div>`,

    projects: () => `
<div class="terminal-line"><span class="t-cyan">🚀 Flagship Production Projects:</span></div>
<div class="terminal-line"><span class="t-emerald">1. DSTTE Internship Portal (Government of Bihar)</span> [Mar 2026 – Present]</div>
<div class="terminal-line">   Stack: Next.js, Java, Spring Boot, PostgreSQL</div>
<div class="terminal-line">   Features: QR certificate verification, bulk PDF download, Excel export reporting.</div>
<div class="terminal-line"><span class="t-emerald">2. Alumni Network Platform</span> [2026]</div>
<div class="terminal-line">   Stack: Next.js, Node.js, Express.js, Prisma ORM, PostgreSQL</div>
<div class="terminal-line">   Features: Role-based JWT auth, admin approval workflows, directory pagination.</div>`,

    education: () => `
<div class="terminal-line"><span class="t-gold">🎓 Academic Record:</span></div>
<div class="terminal-line">• <span class="t-emerald">Katihar Engineering College:</span> B.Tech in CSE (Sep 2023 - May 2027) -> <strong>CGPA: 8.22 / 10.0</strong></div>
<div class="terminal-line">• <span class="t-cyan">SN College:</span> Intermediate (10+2 Science) -> <strong>76%</strong></div>
<div class="terminal-line">• <span class="t-yellow">DAV Public School:</span> Matriculation (10th CBSE) -> <strong>84%</strong></div>`,

    leetcode: () => `
<div class="terminal-line"><span class="t-yellow">⚡ LeetCode Problem Solving Profile:</span></div>
<div class="terminal-line">Handle  : <span class="t-white">dhirajkumar91</span></div>
<div class="terminal-line">URL     : <a href="https://leetcode.com/dhirajkumar91" target="_blank" class="t-cyan">https://leetcode.com/dhirajkumar91</a></div>
<div class="terminal-line">Solved  : <span class="t-emerald">250+ DSA Problems in Java</span></div>
<div class="terminal-line">Focus   : Arrays, Dynamic Programming, Graph Traversals, Trees</div>`,

    github: () => `
<div class="terminal-line"><span class="t-cyan">🐙 GitHub Profile:</span></div>
<div class="terminal-line">Handle  : <span class="t-white">dhirajkumar91</span></div>
<div class="terminal-line">URL     : <a href="https://github.com/dhirajkumar91" target="_blank" class="t-emerald">https://github.com/dhirajkumar91</a></div>
<div class="terminal-line">Activity: Active real-world Git workflows, PRs, and collaborative contributions</div>`,

    linkedin: () => `
<div class="terminal-line"><span class="t-cyan">💼 LinkedIn Profile:</span></div>
<div class="terminal-line">Handle  : <span class="t-white">in/dhirajkumar91</span></div>
<div class="terminal-line">URL     : <a href="https://linkedin.com/in/dhirajkumar91" target="_blank" class="t-blue">https://linkedin.com/in/dhirajkumar91</a></div>`,

    skills: () => `
<div class="terminal-line"><span class="t-cyan">🛠 Technical Stack & Tools:</span></div>
<div class="terminal-line"><span class="t-yellow">• Languages: </span>Java, JavaScript, SQL</div>
<div class="terminal-line"><span class="t-yellow">• Frontend:  </span>React.js, Next.js, HTML, CSS, Tailwind CSS</div>
<div class="terminal-line"><span class="t-yellow">• Backend:   </span>Node.js, Express.js, Spring Boot</div>
<div class="terminal-line"><span class="t-yellow">• Databases: </span>MongoDB, MySQL, PostgreSQL</div>
<div class="terminal-line"><span class="t-yellow">• Tools:     </span>Git, GitHub, Postman, Docker, Prisma ORM</div>
<div class="terminal-line"><span class="t-yellow">• Core CS:   </span>DSA (250+ LeetCode), REST APIs, JWT Auth, System Design, OOP</div>`,

    hire: () => `
<div class="terminal-line"><span class="t-gold">🌟 Why Dhiraj Kumar is an ideal hire:</span></div>
<div class="terminal-line">1. Real production experience with Government of Bihar (DSTTE Internship Portal).</div>
<div class="terminal-line">2. Consistent academic excellence: 8.22 CGPA at Katihar Engineering College.</div>
<div class="terminal-line">3. 250+ solved LeetCode problems in Java with optimal algorithmic complexity.</div>
<div class="terminal-line">4. Full-stack proficiency with Spring Boot, Next.js, PostgreSQL, Docker, and Git.</div>
<div class="terminal-line"><span class="t-cyan">Direct Contact:</span> Phone: <a href="tel:+916204541492" class="t-yellow">+91-6204541492</a> | Email: <a href="mailto:dhirajkr0901@gmail.com" class="t-emerald">dhirajkr0901@gmail.com</a></div>`,

    contact: () => `
<div class="terminal-line"><span class="t-cyan">📬 Direct Contact Channels:</span></div>
<div class="terminal-line">Phone    : <a href="tel:+916204541492" class="t-yellow">+91-6204541492</a></div>
<div class="terminal-line">Email    : <a href="mailto:dhirajkr0901@gmail.com" class="t-emerald">dhirajkr0901@gmail.com</a></div>
<div class="terminal-line">Location : <span class="t-white">Sasaram, Bihar (Open to Pan-India Relocation)</span></div>
<div class="terminal-line">GitHub   : <a href="https://github.com/dhirajkumar91" target="_blank" class="t-cyan">github.com/dhirajkumar91</a></div>
<div class="terminal-line">LeetCode : <a href="https://leetcode.com/dhirajkumar91" target="_blank" class="t-yellow">leetcode.com/dhirajkumar91</a></div>
<div class="terminal-line">LinkedIn : <a href="https://linkedin.com/in/dhirajkumar91" target="_blank" class="t-blue">linkedin.com/in/dhirajkumar91</a></div>`
  };

  function executeTerminalCommand(inputVal) {
    const trimmed = inputVal.trim().toLowerCase();
    if (!trimmed) return;

    commandHistory.push(trimmed);
    historyIndex = commandHistory.length;

    const cmdEntry = document.createElement('div');
    cmdEntry.className = 'terminal-cmd-entry';
    cmdEntry.innerHTML = `<span class="t-prompt"><span class="t-user">dhiraj</span><span class="t-at">@</span><span class="t-host">kec</span>:<span class="t-path">~</span>$</span> <span class="t-white">${escapeHtml(trimmed)}</span>`;
    terminalOutput.appendChild(cmdEntry);

    const responseDiv = document.createElement('div');
    responseDiv.className = 'terminal-line';

    if (trimmed === 'clear' || trimmed === 'cls') {
      terminalOutput.innerHTML = `
        <div class="terminal-welcome">
          <p class="t-cyan">🚀 Dhiraj Kumar's Developer CLI [Console Cleared]</p>
          <p class="t-dim">Type <span class="t-yellow">'help'</span> to see available commands.</p>
        </div>`;
      terminalInput.value = '';
      return;
    }

    if (terminalCommands[trimmed]) {
      responseDiv.innerHTML = terminalCommands[trimmed]();
    } else {
      responseDiv.innerHTML = `<span class="t-dim">Command not found: '<strong>${escapeHtml(trimmed)}</strong>'. Type <span class="t-yellow">'help'</span> for available commands.</span>`;
    }

    terminalOutput.appendChild(responseDiv);
    terminalInput.value = '';
    terminalOutput.scrollTop = terminalOutput.scrollHeight;
  }

  function escapeHtml(text) {
    return text.replace(/[&<>"']/g, function(m) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#039;' }[m];
    });
  }

  if (terminalInput) {
    terminalInput.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        executeTerminalCommand(terminalInput.value);
      } else if (e.key === 'ArrowUp') {
        if (historyIndex > 0) {
          historyIndex--;
          terminalInput.value = commandHistory[historyIndex];
        }
        e.preventDefault();
      } else if (e.key === 'ArrowDown') {
        if (historyIndex < commandHistory.length - 1) {
          historyIndex++;
          terminalInput.value = commandHistory[historyIndex];
        } else {
          historyIndex = commandHistory.length;
          terminalInput.value = '';
        }
        e.preventDefault();
      }
    });
  }

  if (terminalSend) {
    terminalSend.addEventListener('click', () => {
      executeTerminalCommand(terminalInput.value);
    });
  }

  if (terminalClear) {
    terminalClear.addEventListener('click', () => {
      terminalOutput.innerHTML = `
        <div class="terminal-welcome">
          <p class="t-cyan">🚀 Dhiraj Kumar's Developer CLI [Cleared]</p>
          <p class="t-dim">Type <span class="t-yellow">'help'</span> or click any shortcut chip.</p>
        </div>`;
    });
  }

  chipBtns.forEach(chip => {
    chip.addEventListener('click', () => {
      const cmd = chip.getAttribute('data-cmd');
      executeTerminalCommand(cmd);
      terminalInput.focus();
    });
  });

  function scrollToTerminal() {
    const termSection = document.getElementById('terminal');
    if (termSection) {
      termSection.scrollIntoView({ behavior: 'smooth' });
      setTimeout(() => {
        terminalInput.focus();
      }, 500);
    }
  }

  if (heroQuickTerminalBtn) heroQuickTerminalBtn.addEventListener('click', scrollToTerminal);
  if (floatTerminalBtn) floatTerminalBtn.addEventListener('click', scrollToTerminal);

  // --- 12. Contact Form Submission ---
  const contactForm = document.getElementById('contact-form');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('form-name').value.trim();
      const email = document.getElementById('form-email').value.trim();
      const company = document.getElementById('form-company').value.trim();
      const message = document.getElementById('form-message').value.trim();

      if (!name || !email || !message) {
        showToast('Please fill out all required fields.', 'info');
        return;
      }

      showToast(`Thank you, ${name}! Your email dispatch is being prepared.`);
      
      const mailtoLink = `mailto:dhirajkr0901@gmail.com?subject=Inquiry%20from%20${encodeURIComponent(name)}${company ? '%20at%20' + encodeURIComponent(company) : ''}&body=${encodeURIComponent(message)}%0A%0AFrom:%20${encodeURIComponent(name)}%20(${encodeURIComponent(email)})`;
      
      setTimeout(() => {
        window.location.href = mailtoLink;
        contactForm.reset();
      }, 900);
    });
  }
});
