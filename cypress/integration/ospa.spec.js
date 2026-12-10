/// <reference types="cypress" />

import { testProgrammeCode, defaultYears } from '../../config/common'
import '../support/commands'

const form = 1 // yearly assessment

describe('SuperAdmin user tests', () => {
  beforeEach(() => {
    cy.login('cypressSuperAdminUser')
    cy.visit('/yearly')
  })

  it('A second year cannot be opened if another year is already open.', () => {
    cy.get(`[data-cy=colortable-link-to-${testProgrammeCode}]`)

    cy.get('[data-cy=nav-admin]').click()
    cy.contains('Deadline settings').click()

    // Try adding deadline for another draft year
    cy.get('[data-cy=draft-year-selector]').click()
    cy.get(`[data-cy=draft-year-2026`).click()
    cy.get('[data-cy=form-selector]').click()
    cy.get(`[data-cy=form-yearlyAssessment-10]`).click()
    const day = new Date().getDate()
    const dayString = day < 10 ? `00${day}` : `0${day}`
    cy.get('.react-datepicker__input-container > input').click() // Open datepicker

    cy.get(`.react-datepicker__day--${dayString}`).click() // take same day, tests will fail just once a year, if year not set
    cy.get('[data-cy=updateDeadline]').click()
    cy.get('[data-cy=previousDeadline-warning]').should('not.exist')

    cy.get('[data-cy=draft-year-selector]').click()
    cy.get(`[data-cy=draft-year-${defaultYears[1]}]`).click()
    cy.get('[data-cy=updateDeadline]').should('be.disabled')
    cy.get('[data-cy=previousDeadline-warning]')




  })

  it('Old text exist', () => {
    cy.login('cypressSuperAdminUser')
    cy.request(`/api/cypress/createAnswers/${form}`)

    cy.login('cypressOspaUser')

    // Check that changes persisted and fields with no changes stay the same
    cy.visit('/yearly/form/1/KH50_004')
    cy.selectYear(defaultYears[1])
    cy.get('[data-cy=textarea-curriculum]').should('contain.text', `Hello from ${defaultYears[1]}`)
  })

  // todo when new stuff is there
  it.skip('Multiple deadlines can be opened and all relevant forms are editable', () => {
    // check that page is ready
    cy.get(`[data-cy=colortable-link-to-${testProgrammeCode}]`)

    cy.get('[data-cy=nav-admin]').click()
    cy.contains('Deadline settings').click()

    cy.closeDeadline(defaultYears[0], 'yearlyAssessment', 1)
    cy.get('[data-cy=form-1-deadline]').should('not.exist')

    // Create new deadline
    cy.get('[data-cy=nav-admin]').click()
    cy.contains('Deadline settings').click()

    cy.createDeadline(defaultYears[0], 'yearlyAssessment', 1)
    cy.get('[data-cy=form-1-deadline]').contains('14.')

    // Create other deadline
    cy.createDeadline(defaultYears[0], 'evaluation', 4)
    cy.get('[data-cy=form-4-deadline]').contains('14.')
  })
})
