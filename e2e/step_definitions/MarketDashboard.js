/// <reference types="Cypress" />

import { Given, When, Then, And } from "cypress-cucumber-preprocessor/steps";
import MarketDashboard from "../PageObjects/MarketDashboard";

const marketDashboard = new MarketDashboard();


Given("Navigate to Market Dashboard page", () => {
    cy.fixture("Elements.json").then((textdata) => {
       marketDashboard.MarketResearchButton(textdata.MarketResearch)
        marketDashboard.MarketDashboardButton(textdata.MarketDashboard)
    })
})
Then("Header of the page should be Market Dashboard", () => {
    cy.fixture("Elements.json").then((textdata) => {
        cy.get(textdata.MarketDashboardHeader).should("have.text", "Market Dashboard")
        cy.wait(2000)
    })
})
Then("Add New Dashboard button should be enabled", () => {
    cy.fixture("Elements.json").then((textdata) => {
        marketDashboard.AddNewDashboardButton(textdata.AddNewDashboardButton)
         cy.wait(2000)
    })
})

Given("Navigate to Revenue Estimator page", () => {
    cy.fixture("Elements.json").then((textdata) => {
        marketDashboard.MarketResearchButton(textdata.MarketResearch)
        marketDashboard.RevenueEstimatorProButton(textdata.RevenueEstimatorProButton)
    })
})
Then("Header of the page should be Revenue Estimator Pro", () => {
    cy.fixture("Elements.json").then((textdata) => {
        marketDashboard.RevenueEstimatorProButton(textdata.RevenueEstimatorProButton)
         cy.wait(4000)
    }) 
})

When("Serach for the Dashboard in search field", () => {
    cy.fixture("Elements.json").then((textdata) => {
        marketDashboard.SearchDashboardField(textdata.SearchDashboardField)
    })
})

Then("Select searched Dashboard and View the Dashboard", () => {
    cy.fixture("Elements.json").then((textdata) => {
        marketDashboard.SelectDashboardSearchResult(textdata.DashboardSearchResult)
        cy.wait(6000)
        marketDashboard.UserDashboardHeader(textdata.UserDashboardHeader)
         cy.wait(2000)
    })  
})

When("Click on Open Estimate button", () => {
    cy.fixture("Elements.json").then((textdata) => {
        marketDashboard.EstimateButton(textdata.EstimateButton)
    }) 
})
Then("Click on Download button and Verify the file is downloaded successfully", () => {
    cy.fixture("Elements.json").then((textdata) => {
        marketDashboard.DownloadPDFButton(textdata.DownloadPDFButton)
        marketDashboard.DownLoadPDFButton1(textdata.DownLoadPDFButton1)
         cy.wait(2000)
    })
})  

Then("Show Dashboard button should not be enabled for Unsubscribed user", () => {
    cy.fixture("Elements.json").then((textdata) => {
        marketDashboard.PleaseSubscribeButton(textdata.PleaseSubscribeButton)
         cy.wait(2000)
    })
})
Then("Verify URL should not included Login text", () => {
    cy.url().should('not.include', 'login');
     cy.wait(2000)

})
