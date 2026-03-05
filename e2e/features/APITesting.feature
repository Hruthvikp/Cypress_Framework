Feature: Listing‑Notes API

  API Testing

  Background:
    Given the request url is "https://app.pricelabs.co/api/listing_notes"
    And the API key is "R41KXLX84UUMBsCDev7an1L1gpr4nVvOmB96xiSG"

  Scenario: create a note with valid payload (stubbed success)
    And I stub a successful listing note response
    When I post a valid listing note
    Then the response status should be 200
    And the response body should contain listing_id "VRMREALTY___160"

  Scenario: missing required field returns an error
    When I post an invalid listing note with missing fields
    Then the response status should be 200
    And the response should indicate failure

  Scenario: invalid API key is rejected
    Given the API key is "invalid"
    When I post a valid listing note
    Then the response status should be 200
    And the response should indicate failure