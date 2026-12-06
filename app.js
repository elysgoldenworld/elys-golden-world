document.addEventListener('DOMContentLoaded', () => {
  // Set current year
  document.getElementById('year').textContent = new Date().getFullYear();

  // Project Filter Tabs
  const tabs = document.querySelectorAll('.tab');
  const projectCards = document.querySelectorAll('.project-card');

  tabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      tabs.forEach((t) => t.classList.remove('active'));
      tab.classList.add('active');

      const filter = tab.dataset.filter;
      projectCards.forEach((card) => {
        const matches = filter === 'all' || card.dataset.category === filter;
        card.style.display = matches ? 'flex' : 'none';
      });
    });
  });

  // Modal System
  const modalBackdrop = document.getElementById('modalBackdrop');
  const modalContent = document.getElementById('modalContent');
  const closeModalBtn = document.getElementById('closeModalBtn');

  const projectDetails = {
    epigenetic: {
      tag: 'COMPUTATIONAL BIOLOGY • ARCHITECTURE',
      title: 'Epigenetic & Developmental Outcome Simulator',
      body: `
        <p style="color: var(--text-muted); margin: 0.8rem 0 1.2rem;">
          Models mammalian somatic cell nuclear transfer (SCNT) outcomes by tracking allelic expression 
          across <strong>Igf2/H19</strong> imprinting control regions and mapping survival probabilities from reconstructed zygote to term.
        </p>
        <ul style="color: var(--text-main); padding-left: 1.2rem; display: grid; gap: 0.5rem; margin-bottom: 1.5rem;">
          <li>Interactive 3D developmental stage visualizer</li>
          <li>Real-time methylation & gene expression table</li>
          <li>Companion <em>Learn</em> (theory) & <em>Build</em> (code architecture) articles</li>
        </ul>
      `
    },
    soil: {
      tag: 'ENVIRONMENTAL ENGINEERING • SCHEMATICS',
      title: 'Autonomous Soil Restoration System',
      body: `
        <p style="color: var(--text-muted); margin: 0.8rem 0 1.2rem;">
          Designed to diagnose degraded soil profiles over a structured 14-day baseline observation cycle before 
          deploying targeted mineral and biological amendments.
        </p>
        <ul style="color: var(--text-main); padding-left: 1.2rem; display: grid; gap: 0.5rem; margin-bottom: 1.5rem;">
          <li>Interior & exterior mechanical chassis schematics</li>
          <li>Sensor-to-actuator I/O software logic</li>
          <li>Scalable deployment model for agricultural & ecological recovery</li>
        </ul>
      `
    },
    robotics: {
      tag: 'APPLIED HARDWARE • LAB NOTES',
      title: 'Electrathon & Robotics Engineering Archive',
      body: `
        <p style="color: var(--text-muted); margin: 0.8rem 0 1.2rem;">
          Hands-on systems integration spanning single-seater electric race vehicle electronics, 
          hydraulic actuation prototypes, and autonomous VEX V5 routines.
        </p>
        <ul style="color: var(--text-main); padding-left: 1.2rem; display: grid; gap: 0.5rem; margin-bottom: 1.5rem;">
          <li>Powertrain & telemetry wiring diagnostics</li>
          <li>Fluid-power mechanical testing</li>
          <li>Iterative CAD & physical prototype validation</li>
        </ul>
      `
    }
  };

  function openModal(html) {
    modalContent.innerHTML = html;
    modalBackdrop.hidden = false;
  }

  function closeModal() {
    modalBackdrop.hidden = true;
  }

  closeModalBtn.addEventListener('click', closeModal);
  modalBackdrop.addEventListener('click', (e) => {
    if (e.target === modalBackdrop) closeModal();
  });

  // Open Project Detail Modals
  document.querySelectorAll('.project-detail-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const data = projectDetails[btn.dataset.project];
      if (!data) return;
      openModal(`
        <div class="card-tag">${data.tag}</div>
        <h3 style="font-family: var(--font-serif); font-size: 1.5rem;">${data.title}</h3>
        ${data.body}
        <button class="btn-gold" onclick="document.getElementById('modalBackdrop').hidden = true">Close Preview</button>
      `);
    });
  });

  // Open Booking / Collaboration Drawer
  function openBookingModal() {
    openModal(`
      <div class="card-tag">COLLABORATIONS • MENTORS • PRESS</div>
      <h3 style="font-family: var(--font-serif); font-size: 1.5rem;">Connect with Elyra</h3>
      <p style="color: var(--text-muted); font-size: 0.9rem; margin-top: 0.4rem;">
        Reach out for research discussions, engineering collaborations, podcasts, or brand partnerships.
      </p>
      <form class="modal-form" id="bookingForm">
        <input type="text" placeholder="Your Name / Organization" required />
        <input type="email" placeholder="Your Email" required />
        <select required>
          <option value="">Select Inquiry Type...</option>
          <option value="research">Research / Engineering Collaboration</option>
          <option value="mentorship">Mentorship / Advisory</option>
          <option value="media">Media / Brand Partnership</option>
        </select>
        <textarea rows="3" placeholder="Tell me briefly what you're building or proposing..." required></textarea>
        <button type="submit" class="btn-magenta">Send Inquiry</button>
      </form>
    `);

    const bookingForm = document.getElementById('bookingForm');
    bookingForm.addEventListener('submit', (e) => {
      e.preventDefault();
      modalContent.innerHTML = `
        <div class="card-tag">RECEIVED</div>
        <h3 style="font-family: var(--font-serif); font-size: 1.5rem;">Message Logged</h3>
        <p style="color: var(--text-muted); margin: 0.8rem 0 1.4rem;">
          Thank you for reaching out. Elyra will review your note and reply shortly.
        </p>
        <button class="btn-gold" onclick="document.getElementById('modalBackdrop').hidden = true">Done</button>
      `;
    });
  }

  document.getElementById('openBookingBtn').addEventListener('click', openBookingModal);
  document.getElementById('quickBookTrigger').addEventListener('click', openBookingModal);

  // Newsletter Submission
  const newsletterForm = document.getElementById('newsletterForm');
  const newsletterStatus = document.getElementById('newsletterStatus');

  newsletterForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const email = document.getElementById('newsletterEmail').value.trim();
    if (!email) return;
    newsletterStatus.textContent = `You're on the list (${email}). Welcome to Elyra's Golden World.`;
    newsletterForm.reset();
  });
});
