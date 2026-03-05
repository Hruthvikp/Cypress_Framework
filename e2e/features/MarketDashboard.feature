Feature: Market Research

    Market Research

    Background:
        Given Launch the Browser and Enter Application URL
        When User should be able to Login when enters Valid Credentials

    Scenario: Header of the page should be Market Dashboard when user Navigates to Market Dashboard page
        Given Navigate to Market Dashboard page
        Then Header of the page should be Market Dashboard

    Scenario: Add New Dashboard button should be enabled when user Navigates to Market Dashboard page
        Given Navigate to Market Dashboard page
        Then Add New Dashboard button should be enabled

    Scenario: Header of the page should be Revenue Estimator Pro when user Navigates to Revenue Estimator page
        Given Navigate to Revenue Estimator page
        Then Header of the page should be Revenue Estimator Pro

    Scenario: User should be able to filter and View Dashboard
        Given Navigate to Market Dashboard page
        When Serach for the Dashboard in search field
        Then Select searched Dashboard and View the Dashboard

    Scenario: User should be able to download Revenue Enstimates
        Given Navigate to Revenue Estimator page
        When Click on Open Estimate button
        Then Click on Download button and Verify the file is downloaded successfully

    Scenario: Show Dashboard button should not be enabled for Unsubscribed user
        Given Navigate to Market Dashboard page
        Then Show Dashboard button should not be enabled for Unsubscribed user

    Scenario: Verify URL should not included Login text when User Navigates to Market Dashboard page
        Given Navigate to Market Dashboard page
        Then Verify URL should not included Login text

