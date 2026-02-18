import LoginPage from '../pom/loginpage'

Cypress.on('uncaught:exception', () => false)

let testData   // 👈 declare globally

describe('Login Module', () => {

    before(() => {
        cy.fixture('loginData').then((data) => {
            testData = data
        })
    })
    it('Invalid Login', () => {

        cy.intercept("POST", "**/login").as("loginRequest")

        LoginPage.visitloginpage()
        LoginPage.Enteremail(testData.invalidUser.email)
        LoginPage.Enterpassword(testData.invalidUser.password)
        LoginPage.clickloginbutton()

        cy.wait("@loginRequest").then((interception) => {

            console.log("INVALID LOGIN RESPONSE")
            console.log(interception.response.body)

            expect(interception.response.statusCode).to.not.eq(200)

        })

    })

})