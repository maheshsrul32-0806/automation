import LoginPage from '../pom/loginpage'


Cypress.on('uncaught:exception', () => false)

describe('Login Module', () => {

  before(function () {
    cy.fixture('loginData').then((data) => {
      this.testData = data
    })
  })

  //   it('Valid Login', function () {
  //     cy.intercept("GET", "/api/users").as("getUsers")

  //     LoginPage.visitloginpage()
  //     LoginPage.Enteremail(this.testData.validUser.email)
  //     LoginPage.Enterpassword(this.testData.validUser.password)
  //     LoginPage.clickloginbutton()
  //     cy.wait(5000)

  //   })
  // })
  it('Valid Login', function () {

    cy.intercept("POST", "**/api/codechef/login").as("loginRequest")

    LoginPage.visitloginpage()
    LoginPage.Enteremail(this.testData.validUser.email)
    LoginPage.Enterpassword(this.testData.validUser.password)
    LoginPage.clickloginbutton()

    cy.wait("@loginRequest").then((interception) => {

      console.log("===== LOGIN RESPONSE =====")
      console.log(interception.response.body)
      console.log("Status Code:", interception.response.statusCode)
      console.log("==========================")

      expect(interception.response.statusCode).to.eq(200)

    })

  })
})