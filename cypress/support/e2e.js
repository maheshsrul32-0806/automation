// ***********************************************************
// This example support/e2e.js is processed and
// loaded automatically before your test files.
//
// This is a great place to put global configuration and
// behavior that modifies Cypress.
//
// You can change the location of this file or turn off
// automatically serving support files with the
// 'supportFile' configuration option.
//
// You can read more here:
// https://on.cypress.io/configuration
// ***********************************************************

// Import commands.js using ES2015 syntax:
// import './commands'
// import 'cypress-mochawesome-reporter/register';



// afterEach(function () {

//     const testName = this.currentTest.title;
//     const testState = this.currentTest.state;

//     if (testState === 'passed') {
//         cy.screenshot(`PASSED -- ${testName}`);
//     }
//     if (testState === 'failed') {
//         cy.screenshot(`FAILED -- ${testName}`)
//     }

// })
import './commands'
// import 'cypress-mochawesome-reporter/register'

// afterEach(function () {

//     if (this.currentTest.state === 'passed') {
//         cy.screenshot(this.currentTest.title)

//         cy.then(() => {
//             const screenshotFileName = `${Cypress.spec.name}/${this.currentTest.title}.png`
//             cy.addTestContext(screenshotFileName)
//         })
//     }

// })
import 'cypress-mochawesome-reporter/register'

afterEach(function () {

    const testName = this.currentTest.title

    if (this.currentTest.state === 'passed') {
        cy.screenshot(`PASS - ${testName}`)
    }

    if (this.currentTest.state === 'failed') {
        cy.screenshot(`FAIL - ${testName}`)
    }

})
Cypress.on('uncaught:exception', (err) => {

    if (err.message.includes('Script error')) {
        return false
    }

    if (err.message.includes('offset')) {
        return false
    }

})

