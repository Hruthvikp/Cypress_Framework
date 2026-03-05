/// <reference types="Cypress" />

import { Given, When, Then, And } from "cypress-cucumber-preprocessor/steps";
import DynamicPricing from "../PageObjects/DynamicPricing";


const dynamicPricingPage = new DynamicPricing();


Given("Launch the Browser and Enter Application URL", () => {
    dynamicPricingPage.enterURL()

})

When("User should be able to Login when enters Valid Credentials", () => {
    cy.fixture("commonconfig_Login.json").then((textdata) => {
        cy.fixture("Elements.json").then((userdata) => {
            dynamicPricingPage.enterUsername(textdata.usernamefield, userdata.UserName)
            dynamicPricingPage.enterPassword(textdata.passwordfield, userdata.password)
            dynamicPricingPage.clickOnLogin(textdata.login)
            cy.wait(2000)
        })
    })
})

Given("Navigate to Customization page", () => {
    cy.fixture("Elements.json").then((textdata) => {
        dynamicPricingPage.ClickOnDynamicPricing(textdata.DynamicPricing)
        dynamicPricingPage.clickOnCustomization(textdata.Customization)
    })
})

Then("Header of the page should be Customization", () => {
    cy.get(".css-k7rwba").should("have.text", "Customizations")
    cy.wait(2000)
})

Given("Select the one cell and Drag and Drap to another cell", () => {
    // cells are dynamic; match by visible text rather than hardcoded classes
    cy.contains('td.pricing-cell', '72', { timeout: 10000 }).as('start');
    cy.contains('td.pricing-cell', '75', { timeout: 10000 }).as('end');

    cy.get('@start')
        .trigger('mousedown', { button: 0, force: true })      // press down on the first cell
        .trigger('mousemove', {                            // move the pointer
            clientX: 100, clientY: 200,                    // you can also compute coords
            force: true
        });

    cy.get('@end')
        .trigger('mousemove', { force: true })              // ensure the pointer is over the target
        .trigger('mouseup', { force: true });               // release the button
})

Then("Verify the Drag and Drap is successful by verifying Header of the page is Date Specifc Overrides", () => {
    cy.get("p[qa-id='dso-modal-title']").should("have.text", "Date Specific Overrides")
    cy.wait(2000)
})

Given("Navigate to Pricing Dashboard", () => {
    cy.fixture("Elements.json").then((textdata) => {
        dynamicPricingPage.ClickOnDynamicPricing(textdata.DynamicPricing)
        dynamicPricingPage.ClickOnPricingDashboard(textdata.PricingDashboard)
    })
})
Then("Verify all the listing numbers are showing in pricing dashboard", () => {
    cy.get(".chakra-text.css-1qv1bjo").should("not.be.empty")
    cy.wait(2000)
})

Given("Click on Add Note for any listing", () => {
    // using a wildcard selector so we don't depend on a specific listing id
    cy.get('button[qa-id^="listing-notes-"]', { timeout: 10000 })
        .should('have.length.greaterThan', 0)
        .first()
        .scrollIntoView()
        .click({ force: true });
})


When("User should be able to enter note and click on save button", () => {
    cy.fixture("Elements.json").then((textdata) => {
        dynamicPricingPage.NoteTextField(textdata.NoteTextArea)
        dynamicPricingPage.SaveNoteButton(textdata.SaveNoteButton)
    })
})

Then("User should get validation message after Adding note for listing", () => {
   cy.fixture("Elements.json").then((textdata) => {
    dynamicPricingPage.NoteValidation(textdata.NoteValidation)
    cy.wait(2000)
})
})

Given("TurnOff Toggle Sync Pricess button", () => {
    cy.fixture("Elements.json").then((textdata) => {
        // click the first visible toggle switch on the page
        cy.get(textdata.ToggleSyncPrices, { timeout: 10000 })
          .first()
          .scrollIntoView()
          .click({ force: true });

        // then hit the refresh button if it exists

    })
})
When("Click on Sync Pricess button", () => {
    cy.fixture("Elements.json").then((textdata) => {
        // click the first visible refresh button on the page   
        cy.get(textdata.RefreshSyncPrices, { timeout: 10000 })
          .first()
          .scrollIntoView()
          .click({ force: true });
    })
})
Then("User should get Alert message", () => {
    cy.fixture("Elements.json").then((textdata) => {
        dynamicPricingPage.TogleButtonValidation(textdata.RefreshValidation)
        cy.wait(2000)
    })
})  


Given("Enter letters in Base field", () => {
    cy.fixture("Elements.json").then((textdata) => {
        // the helper checks for a disabled attribute before typing
        // if the field is disabled this assertion fails instead of
        // allowing Cypress to throw the generic "disabled element" error
        dynamicPricingPage.BaseField(textdata.BaseField)
          // we could also chain assertions here if desired
          // .should('not.have.value', 'Test');
    })
})

Then("Verify that the button value/text did not change", () => {
    cy.fixture("Elements.json").then((textdata) => {
        // assert directly on the input instead of calling BaseField again
        cy.get(textdata.BaseField).should('not.have.value', 'Test');
        cy.wait(2000)
    })
})

Given("Click on search field and Enter Invalid inputs", () => {
    cy.fixture("Elements.json").then((textdata) => {
        dynamicPricingPage.SearchField(textdata.SearchField,"InvalidInput")
    })
})
Then("Verify no data showing", () => {
    cy.fixture("Elements.json").then((textdata) => {
        dynamicPricingPage.SearchValidation(textdata.SearchValidation)
        cy.wait(2000)
    })
})
