

@ui @core @hero
Feature: Interactive Hero & Quick Tour Booking Trigger
  As a prospective parent
  I want to immediately see what makes the playschool special and book a tour
  So that I can experience the environment firsthand

  Background:
    Given the user navigates to the Little Sprouts homepage

  @ui @happy-path
  Scenario: Display primary value proposition and tour trigger CTA
    Given the user is on the homepage hero section
    Then the hero title "Nurturing Curiosity, Joyful Play, and Confident Early Steps" is visible
    And the primary CTA button "Book a Campus Tour" is clearly clickable
    And the quick contact button "Call Admissions" is displayed with high-contrast styling

  @ui @accessibility
  Scenario: Open tour booking modal via hero CTA with keyboard focus
    Given the user focuses on the "Book a Campus Tour" CTA via keyboard
    When the user presses the "Enter" key
    Then the tour booking modal dialog opens
    And keyboard focus is trapped inside the active modal dialog
    And the modal contains child name, age, and preferred date input fields

#------------------------------------------------------------------------

@ui @curriculum
Feature: Programs & Age-Wise Curriculum Breakdown
  As a parent
  I want to filter curriculums by my child's age group
  So that I can understand learning outcomes and age-appropriate daily activities

  Background:
    Given the user opens the Programs & Montessori Curriculum screen

  @ui @happy-path
  Scenario: Filter programs by Toddler Nest age group
    When the user selects the "Toddler Nest (1.5-2.5 yrs)" program tab
    Then the curriculum card updates to show age span "1.5-2.5 yrs"
    And the teacher-to-child ratio badge displays "1:6"
    And key developmental skills including sensory exploration and motor play are visible
    And the "Download Curriculum PDF" button is available for download

  @ui @responsive
  Scenario: View curriculum breakdown on mobile devices
    Given the browser viewport is set to 390 pixels width
    When the user scrolls through program tabs
    Then the tabs are swipe-accessible horizontally
    And cards maintain readable typography with minimum 4.5:1 contrast

#------------------------------------------------------------------------

@ui @facilities
Feature: Sensory Play Zones & Campus Facility Showcase
  As a visitor
  I want to explore the playschool facilities visually
  So that I can assess safety and cleanliness

  Background:
    Given the user opens the Facilities & Sensory Play Zones screen

  @ui @happy-path
  Scenario: Filter facility images by category
    When the user clicks the "Sensory Lab" filter category
    Then the gallery updates to display sensory play area images
    And each image thumbnail shows descriptive alt text and safety feature badges

  @ui @accessibility
  Scenario: Open image in lightbox viewer and navigate
    Given the user clicks on the "Indoor Soft-Play Arena" image card
    Then the fullscreen lightbox modal opens
    And the caption highlights padded foam obstacles and child-proof corners
    When the user presses the "Escape" key
    Then the lightbox modal closes and focus returns to the selected card

#------------------------------------------------------------------------

@ui @safety
Feature: Teacher-to-Child Ratio & Safety Standards Metric Bar
  As a cautious parent
  I want transparent safety metrics and caregiver certifications
  So that I feel confident leaving my toddler in their care

  Background:
    Given the user navigates to the Homepage

  @ui @happy-path
  Scenario: View animated trust metrics on scroll
    When the user scrolls to the safety metric bar
    Then the ratio counter animates to display "1:5"
    And the surveillance metric displays "100% CCTV Surveillance"
    And the staff qualification badge indicates "Certified Paediatric First-Aid Staff"

  @ui @happy-path
  Scenario: Expand child safety policy summary
    Given the user locates the safety metric bar
    When the user clicks the "Child Safety Policy Summary" expander
    Then an accordion unfolds revealing toy sanitization schedules and entry authorization protocols

#------------------------------------------------------------------------

@ui @validation @admissions
Feature: Admissions & Campus Tour Scheduling Form
  As an interested parent
  I want to submit my inquiry with preferred tour timings
  So that the admissions coordinator can confirm my visit

  Background:
    Given the user visits the Admissions & Tour Booking screen

  @ui @happy-path
  Scenario: Successfully schedule a campus tour
    When the user enters parent name "Priya Sharma"
    And the user enters child name "Aarav" and age "2"
    And the user enters a valid 10-digit phone number "9876543210"
    And the user enters email "priya@example.com"
    And the user selects a future weekday appointment date
    And the user chooses session preference "Morning"
    And the user clicks "Submit Tour Booking Form"
    Then a success confirmation toast message is displayed
    And an appointment summary email confirmation note is shown

  @ui @validation
  Scenario: Reject submission when child age is under 18 months
    When the user enters child age "1.1"
    And the user clicks "Submit Tour Booking Form"
    Then an inline validation error displays "Child must be at least 18 months of age for enrollment"
    And the form is not submitted

  @ui @validation
  Scenario: Reject invalid phone numbers
    When the user enters phone number "12345"
    And the user clicks "Submit Tour Booking Form"
    Then an inline validation error displays "Please enter a valid 10-digit phone number"

#------------------------------------------------------------------------

@ui @testimonials
Feature: Parent Testimonials & Daily Life Glimpse
  As a prospective parent
  I want to read verified reviews from enrolled families
  So that I can gauge the community and satisfaction levels

  Background:
    Given the user navigates to the Homepage

  @ui @happy-path
  Scenario: Navigate testimonial cards with pause on hover
    When the user scrolls to the Parent Testimonials carousel
    Then parent reviews with verified child grade tags are visible
    When the user hovers over the active testimonial card
    Then the auto-advance slider pauses automatically

  @ui @happy-path
  Scenario: Inspect typical daily routine timeline
    When the user scrolls to the Daily Life Glimpse section
    Then a progressive timeline from "9:00 AM Circle Time" to "12:30 PM Pickup" is displayed
    And clicking each time node highlights activities, snacks, and outdoor play routines
