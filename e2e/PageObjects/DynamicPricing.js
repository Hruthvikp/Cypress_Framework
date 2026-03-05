class DynamicPricing {

    enterURL() {
        cy.visit(Cypress.env("qaurl"))
    }
    enterUsername(text, userdata) {
        cy.get(text).type(userdata);

    }
    enterPassword(text, userdata) {
        cy.get(text).type(userdata);
    }
    clickOnLogin(text) {
        cy.get(text).click()
    }
    ClickOnDynamicPricing(text) {
        cy.get(text).click({force: true})
    }
    clickOnCustomization(text) {
        cy.get(text).click({force: true})

    }
    ClickOnPricingDashboard(text) {
        cy.get(text).click({force: true})
}
ClickOnAddNoteByQaId(qaId){
  cy.get('button[qa-id^="listing-notes-"]', { timeout: 10000 }) 
    .should('have.length.greaterThan', 0)                    
    .first()                                                  
    .scrollIntoView()                                        
    .click({ force: true });
}
NoteTextField(text){
    cy.get(text).type("QA Automation Note")
}
SaveNoteButton(text){
    cy.get(text).click({force: true})   
}
NoteValidation(text){
    cy.get(text).should("include.text","Note has been successfully added")
}
// toggle or refresh buttons may be dynamic; accept selector or compute
ToggleSyncPrices(selector){
    if (!selector) throw new Error('ToggleSyncPrices called with undefined selector');
    cy.get(selector)
      .should('exist')
      .scrollIntoView()
      .click({ force: true });
}

RefreshSyncPrices(selector){
    if (!selector) throw new Error('RefreshSyncPrices called with undefined selector');
    cy.get(selector)
      .should('exist')
      .scrollIntoView()
      .click({ force: true });
}
RefreshSyncPrices(text){
    cy.get(text).click({force: true})
}
TogleButtonValidation(text){
    cy.wait(1000)
    cy.get(text).should("have.text", "We have stopped updating your prices. Note:Our last pushed prices, minimum stay and check-in check-out (if any) will remain unchanged on your PMS/OTA. Please manage them directly on your PMS/OTA until you turn the sync on again. This listing will be included in your current billing cycle and removed from your next billing cycle. Review Billing Policy Prices will be updated shortly!")
}
BaseField(text){    
    return cy.get(text)
      .should('not.be.disabled')                  
}
SearchField(text){
    cy.get(text).click({force: true}).type("@#$%^&*()")
}
SearchValidation(text){
    cy.get(text).should("have.text","No Listings To Show")
}
}
export default DynamicPricing