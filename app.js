// Little Sprouts Early Learning & Playschool
// Interactive Navigation, Program Filter, Routine, Testimonials, Form Validation, & Modals

document.addEventListener('DOMContentLoaded', () => {
  // 1. Dynamic Year in Footer
  const yearEl = document.querySelector('.dynamic-year');
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  // 2. Mobile Nav Toggle
  const mobileTogglers = document.querySelectorAll('.mobile-nav__toggler');
  const mobileWrapper = document.querySelector('.mobile-nav__wrapper');
  mobileTogglers.forEach(btn => {
    btn.addEventListener('click', () => {
      if (mobileWrapper) {
        mobileWrapper.classList.toggle('expanded');
        document.body.classList.toggle('locked');
      }
    });
  });

  // Close mobile nav when clicking on anchor links
  const mobileLinks = document.querySelectorAll('.mobile-nav__content a');
  mobileLinks.forEach(link => {
    link.addEventListener('click', () => {
      if (mobileWrapper && mobileWrapper.classList.contains('expanded')) {
        mobileWrapper.classList.remove('expanded');
        document.body.classList.remove('locked');
      }
    });
  });

  // 3. Child Safety Policy Accordion Toggle (SC-04)
  const policyToggle = document.getElementById('safety-policy-toggle');
  const policyCollapse = document.getElementById('safety-policy-collapse');
  if (policyToggle && policyCollapse) {
    const triggerAccordion = () => {
      const isExpanded = policyToggle.getAttribute('aria-expanded') === 'true';
      policyToggle.setAttribute('aria-expanded', !isExpanded);
      policyCollapse.style.display = isExpanded ? 'none' : 'block';
      const badge = policyToggle.querySelector('.policy-arrow');
      if (badge) {
        badge.innerHTML = isExpanded ? '<i class="fas fa-chevron-down"></i> Expand' : '<i class="fas fa-chevron-up"></i> Collapse';
      }
    };
    policyToggle.addEventListener('click', triggerAccordion);
    policyToggle.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        triggerAccordion();
      }
    });
  }

  // 4. Programs & Age-Wise Curriculum Filter (SC-02)
  const filterButtons = document.querySelectorAll('.program-filter-btn');
  const programCards = document.querySelectorAll('.program-card-item');

  filterButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      filterButtons.forEach(b => {
        b.classList.remove('active');
        b.setAttribute('aria-selected', 'false');
      });
      btn.classList.add('active');
      btn.setAttribute('aria-selected', 'true');

      const filter = btn.getAttribute('data-filter');
      programCards.forEach(card => {
        const category = card.getAttribute('data-category');
        if (filter === 'all' || category === filter) {
          card.style.display = 'block';
        } else {
          card.style.display = 'none';
        }
      });
    });
  });

  // 5. Facility Zones Filter (SC-03)
  const facilityFilterBtns = document.querySelectorAll('.facility-filter-btn');
  const facilityCards = document.querySelectorAll('.facility-card');

  facilityFilterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      facilityFilterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const cat = btn.getAttribute('data-category');

      facilityCards.forEach(card => {
        if (cat === 'all' || card.getAttribute('data-category') === cat) {
          card.style.display = 'block';
        } else {
          card.style.display = 'none';
        }
      });
    });
  });

  // 6. Testimonial Carousel Auto-Advance & Pause on Hover (SC-06)
  const slides = document.querySelectorAll('.testimonial-slide');
  const prevBtn = document.getElementById('prev-testi-btn');
  const nextBtn = document.getElementById('next-testi-btn');
  const sliderBox = document.getElementById('testimonial-slider-box');
  let currentSlide = 0;
  let testiInterval = null;

  const showSlide = (idx) => {
    slides.forEach((s, i) => {
      s.style.display = i === idx ? 'block' : 'none';
    });
  };

  const nextSlide = () => {
    currentSlide = (currentSlide + 1) % slides.length;
    showSlide(currentSlide);
  };

  const prevSlideFunc = () => {
    currentSlide = (currentSlide - 1 + slides.length) % slides.length;
    showSlide(currentSlide);
  };

  if (nextBtn && prevBtn && slides.length > 0) {
    nextBtn.addEventListener('click', nextSlide);
    prevBtn.addEventListener('click', prevSlideFunc);

    const startAuto = () => {
      if (!testiInterval) {
        testiInterval = setInterval(nextSlide, 5000);
      }
    };
    const stopAuto = () => {
      clearInterval(testiInterval);
      testiInterval = null;
    };

    startAuto();
    if (sliderBox) {
      sliderBox.addEventListener('mouseenter', stopAuto);
      sliderBox.addEventListener('mouseleave', startAuto);
    }
  }

  // 7. Tour Booking Modal Trigger & Focus Trapping (SC-01, SC-05)
  const modalTriggers = document.querySelectorAll('.btn-trigger-tour-modal, #btn-tour-header, #btn-tour-footer');
  const modalOverlay = document.getElementById('tour-booking-modal');
  const modalCloseBtn = document.getElementById('modal-close-btn');

  const openModal = () => {
    if (modalOverlay) {
      modalOverlay.style.display = 'flex';
      modalOverlay.setAttribute('aria-hidden', 'false');
      const firstInput = modalOverlay.querySelector('#modal-parent-name');
      if (firstInput) firstInput.focus();
    }
  };

  const closeModal = () => {
    if (modalOverlay) {
      modalOverlay.style.display = 'none';
      modalOverlay.setAttribute('aria-hidden', 'true');
    }
  };

  modalTriggers.forEach(btn => {
    btn.addEventListener('click', openModal);
  });

  if (modalCloseBtn) {
    modalCloseBtn.addEventListener('click', closeModal);
  }

  if (modalOverlay) {
    modalOverlay.addEventListener('click', (e) => {
      if (e.target === modalOverlay) {
        closeModal();
      }
    });
  }

  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modalOverlay && modalOverlay.style.display === 'flex') {
      closeModal();
    }
  });

  // 8. Form Validation & Submission (Inline & Modal Form) (SC-05)
  const handleTourForm = (formId, alertBoxId) => {
    const form = document.getElementById(formId);
    const alertBox = document.getElementById(alertBoxId);
    if (!form) return;

    form.addEventListener('submit', (e) => {
      e.preventDefault();

      const parentName = form.querySelector('[id$="parent-name"]');
      const childName = form.querySelector('[id$="child-name"]');
      const childAge = form.querySelector('[id$="child-age"]');
      const phone = form.querySelector('[id$="parent-phone"]');
      const email = form.querySelector('[id$="parent-email"]');
      const date = form.querySelector('[id$="tour-date"]');

      let isValid = true;

      // Validate Age >= 1.5 yrs (18 months)
      if (childAge) {
        const ageVal = parseFloat(childAge.value);
        if (isNaN(ageVal) || ageVal < 1.5) {
          childAge.classList.add('is-invalid');
          isValid = false;
        } else {
          childAge.classList.remove('is-invalid');
        }
      }

      // Validate 10-digit Phone
      if (phone) {
        const phoneClean = phone.value.replace(/\D/g, '');
        if (phoneClean.length !== 10) {
          phone.classList.add('is-invalid');
          isValid = false;
        } else {
          phone.classList.remove('is-invalid');
        }
      }

      // Generic checks
      [parentName, childName, email, date].forEach(input => {
        if (input && !input.value.trim()) {
          input.classList.add('is-invalid');
          isValid = false;
        } else if (input) {
          input.classList.remove('is-invalid');
        }
      });

      if (!isValid) return;

      // Success
      if (alertBox) {
        alertBox.innerHTML = `
          <div class="alert alert-success d-flex align-items-center gap-2 p-3 rounded-3" role="alert">
            <i class="fas fa-check-circle fs-4"></i>
            <div>
              <strong>Tour Scheduled!</strong> Thank you ${parentName ? parentName.value : ''}. An appointment confirmation has been sent to ${email ? email.value : ''}.
            </div>
          </div>
        `;
        alertBox.style.display = 'block';
      }

      // Show confirmation toast
      const toast = document.createElement('div');
      toast.className = 'custom-toast-notification';
      toast.innerHTML = `<i class="fas fa-calendar-check fs-4"></i> <span>Campus Tour Confirmed for ${childName ? childName.value : 'your child'}! Check your email.</span>`;
      document.body.appendChild(toast);
      setTimeout(() => {
        toast.remove();
      }, 4500);

      form.reset();
      if (formId === 'modal-tour-booking-form') {
        setTimeout(closeModal, 2500);
      }
    });
  };

  handleTourForm('tour-booking-form', 'form-alert-msg');
  handleTourForm('modal-tour-booking-form', 'modal-form-alert-msg');

  // 9. Curriculum PDF Download feedback
  const downloadBtn = document.getElementById('btn-download-curriculum');
  if (downloadBtn) {
    downloadBtn.addEventListener('click', () => {
      alert('Thank you! Little Sprouts 2026-27 Comprehensive Curriculum & Enrollment Guide PDF has started downloading.');
    });
  }
});
