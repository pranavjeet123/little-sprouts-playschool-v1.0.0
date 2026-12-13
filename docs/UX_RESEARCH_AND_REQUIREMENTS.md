# Little Sprouts Early Learning & Playschool — Website Requirements & Look-and-Feel

**Category / Domain:** Playschool

## Executive Summary
A warm, vibrant, and safety-first playschool web platform designed for parents exploring early childhood education, preschool programs, and daycare options. Built with a welcoming Montessori-inspired visual aesthetic in coral, sky blue, and mint green, the website allows parents to review child-to-teacher ratios, explore sensory play zones, schedule campus tours, and register for admissions effortlessly.

## Functional Requirements
- **FR-01 (Must Have) — Interactive Hero & Quick Tour Booking Trigger**: Engaging full-width hero presentation highlighting core philosophy, key admission alerts, and direct CTA to schedule a school walk-through.
- **FR-02 (Must Have) — Programs & Age-Wise Curriculum Breakdown**: Tabbed or modular card display segmenting programs: Toddler Nest (1.5-2.5 yrs), Early Explorers (2.5-3.5 yrs), and Kindergarten Readiness (3.5-5 yrs).
- **FR-03 (Must Have) — Sensory Play Zones & Campus Facility Showcase**: Interactive visual showcase presenting Montessori sensory areas, indoor soft-play gym, nap pods, and reading nooks.
- **FR-04 (Should Have) — Teacher-to-Child Ratio & Safety Standards Metric Bar**: Interactive counter metrics and trust badges highlighting 1:5 ratio, 100% CCTV surveillance, certified paediatric first-aid staff, and sanitised toys.
- **FR-05 (Must Have) — Admissions & Campus Tour Scheduling Form**: Form allowing parents to input child name, age, preferred start date, session preference (Morning/Full-day), and select an appointment date for a tour.
- **FR-06 (Could Have) — Parent Testimonials & Daily Life Glimpse**: Carousel featuring parent reviews with verified child-grade tags alongside a typical day schedule breakdown.

## UX Heuristics & Guidelines Applied
- **Visibility of System Status** (*Nielsen Heuristic #1*): Display live counter ticks on ratio metrics, interactive active tab pills on age programs, and an instant animated toast message when the campus tour form is successfully submitted.
- **Match between System and the Real World** (*Nielsen Heuristic #2*): Display the 'Daily Life Glimpse' as a sequential, chronological visual day clock running from '9:00 AM Circle Time' to '12:30 PM Pickup' with iconography representing snacks, nap, and sensory play.
- **Error Prevention & Clear Validation** (*Nielsen Heuristic #5 & #9*): Real-time client-side checks for child age (<18 months shows warning badge 'Child must be at least 18 months of age for enrollment') and 10-digit telephone pattern validation before button submission.
- **Recognition Rather Than Recall** (*Nielsen Heuristic #6*): Age program tabs clearly display the age range (e.g., '1.5 - 2.5 yrs') and corresponding 1:5 ratio badge directly on the selection card.
- **Fitts's Law & Touch Accessibility** (*Laws of UX*): All navigation links, program pills, and CTA buttons maintain a touch target size of at least 48x48px with generous spacing and distinct hover/focus elevations.
