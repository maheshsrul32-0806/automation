class Loginpage {
    visitloginpage() {
        cy.visit('/login?destination=/')
    }
    Enteremail(email) {
        cy.get('#edit-name').type(email)
    }
    Enterpassword(password) {
        cy.get('#edit-pass').type(password)
    }
    clickloginbutton() {
        cy.get('.ccl-f-input.ccl-float-right.cc-login-btn').click()
    }

}
export default new Loginpage()