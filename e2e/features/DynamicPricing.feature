Feature: Login to Application
    Login to application is the first step for any user to access the application and perform the operations based on the role assigned to them

    Background:
        Given Launch the Browser and Enter Application URL
        When User should be able to Login when enters Valid Credentials

    ##Dynamic Pricing Scenarios

    Scenario: User should be able to Navigate to Customization page and Header of the page should be Customization
        Given Navigate to Customization page
        Then Header of the page should be Customization

    Scenario: User should be able to Drag and Drap between 2 cells in calender
        Given Select the one cell and Drag and Drap to another cell
        Then Verify the Drag and Drap is successful by verifying Header of the page is Date Specifc Overrides

    Scenario: Pricing Dashboard should show all the Listing for the first time Navigation
        Given Navigate to Pricing Dashboard
        Then Verify all the listing numbers are showing in pricing dashboard

    Scenario: User should get Validation message when Add note for Listings
        Given Click on Add Note for any listing
        When User should be able to enter note and click on save button
        Then User should get validation message after Adding note for listing

    Scenario: User Should be able to Sync prices when Toggle button turned off
        Given TurnOff Toggle Sync Pricess button
        When Click on Sync Pricess button
        Then User should get Alert message

    Scenario: Base field should not allow to enter letters
        Given Enter letters in Base field
        Then Verify that the button value did not change

    Scenario: Values should not be fileter when user enters Invalid inputs in search field
        Given Click on search field and Enter Invalid inputs
        Then Verify no data showing








