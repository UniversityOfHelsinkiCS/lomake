/* eslint-disable cypress/unsafe-to-chain-command */
/// <reference types="cypress" />

import { ARCHIVE_LAST_YEAR } from '../../config/common'
import { setHeaders } from '../../config/mockHeaders'

/**
 * Logs in as specified user.
 * @param {string} uid Uid of user to login as
 */
Cypress.Commands.add('login', uid => {
  setHeaders(uid)
  cy.log('Logged in as', uid)
})

Cypress.Commands.add('writeToTextField', (editorName, textToBeTyped) => {
  cy.get(editorName).click().type(`{moveToEnd}${textToBeTyped}`)
})


Cypress.Commands.add('getYearSelector', () => {
  cy.get('[data-cy=yearSelector]').click()
  cy.get('[data-cy=yearSelector]').then(newEl => {
    expect(newEl.find('.item')).to.have.length(ARCHIVE_LAST_YEAR - 2018)
  })
})

Cypress.Commands.add('selectYear', year => {
  cy.get('[data-cy=yearSelector]').click({ force: true })
  cy.get('[data-cy=yearSelector]').then(newEl => {
    expect(newEl.find('.item')).to.have.length(ARCHIVE_LAST_YEAR - 2018)
  })
  cy.get('[data-cy=yearSelector]').click().contains(year).click({ force: true })
})

Cypress.Commands.add('hasAccess', (uid, programCode, access) => {
  cy.login('cypressToskaUser')
  cy.visit('/yearly')
  cy.visit('/yearly')
  cy.get(`[data-cy=${programCode}-manage]`).click()
  cy.get(`[data-cy=read-${uid}${access.read ? '' : '-false'}]`)
  cy.get(`[data-cy=write-${uid}${access.write ? '' : '-false'}]`)
  cy.get(`[data-cy=admin-${uid}${access.admin ? '' : '-false'}]`)
})

Cypress.Commands.add('hasAccessEvaluation', (uid, programCode, access) => {
  cy.login('cypressToskaUser')
  cy.visit('/evaluation')
  cy.get(`[data-cy=${programCode}-manage]`).click()
  cy.get(`[data-cy=read-${uid}${access.read ? '' : '-false'}]`)
  cy.get(`[data-cy=write-${uid}${access.write ? '' : '-false'}]`)
  cy.get(`[data-cy=admin-${uid}${access.admin ? '' : '-false'}]`)
})

Cypress.Commands.add('hasAccessEvaluationFaculty', (uid, programCode, access) => {
  cy.login('cypressToskaUser')
  cy.visit('/evaluation-faculty')
  cy.get(`[data-cy=${programCode}-manage]`).click()
  cy.get(`[data-cy=read-${uid}${access.read ? '' : '-false'}]`)
  cy.get(`[data-cy=write-${uid}${access.write ? '' : '-false'}]`)
  cy.get(`[data-cy=admin-${uid}${access.admin ? '' : '-false'}]`)
})

Cypress.Commands.add('hasAccessDegreeReform', (uid, programCode, access) => {
  cy.login('cypressToskaUser')
  cy.visit('/degree-reform')
  cy.get(`[data-cy=${programCode}-manage]`).click()
  cy.get(`[data-cy=read-${uid}${access.read ? '' : '-false'}]`)
  cy.get(`[data-cy=write-${uid}${access.write ? '' : '-false'}]`)
  cy.get(`[data-cy=admin-${uid}${access.admin ? '' : '-false'}]`)
})

Cypress.Commands.add('hasAccessEvaluationUniversity', (uid, programCode, access) => {
  cy.login('cypressToskaUser')
  cy.visit('/evaluation-university/form/6/UNI')
  cy.get(`[data-cy=${programCode}-manage]`).click()
  cy.get(`[data-cy=read-${uid}${access.read ? '' : '-false'}]`)
  cy.get(`[data-cy=write-${uid}${access.write ? '' : '-false'}]`)
  cy.get(`[data-cy=admin-${uid}${access.admin ? '' : '-false'}]`)
})

Cypress.Commands.add('hasSpecialGroups', (uid, ...specialGroup) => {
  cy.login('cypressToskaUser')
  cy.visit('/admin')
  specialGroup.forEach(sg => {
    cy.get('[data-cy^=user-access-groups]').contains(sg)
  })
})


Cypress.Commands.add('closeDeadline', (draftYear, form, key) => {
  cy.get('[data-cy=draft-year-selector]').click()
  cy.get(`[data-cy=draft-year-${draftYear}]`).click()

  cy.get('[data-cy=form-selector]').click()
  cy.get(`[data-cy=form-${form}-${key}]`).click()

  cy.get('[data-cy=deleteDeadline]').click()
})

Cypress.Commands.add('typeInTextField', (id, textToBeTyped) => {
  const attempt = Cypress.currentRetry + 1
  // eslint-disable-next-line cypress/no-unnecessary-waiting
  cy.wait(100)
  cy.get(`[data-cy="edit-${id}"]`, { timeout: 10000 })
    .should('be.enabled')
    .click()
    .wait(500 * attempt)

  cy.get(`[data-cy="editor-${id}"]`).type(textToBeTyped, { delay: 1 })
})
