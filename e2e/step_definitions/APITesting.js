import { Given, When, Then, Before } from 'cypress-cucumber-preprocessor/steps';

let url;
let headers;
let response;
let stubCreateNoteActive = false;

Before(() => {
  url = '';
  headers = {};
  response = undefined;
  stubCreateNoteActive = false; 
});

Given('I stub a successful listing note response', () => {
  stubCreateNoteActive = true;
  cy.intercept('POST', '**/api/listing_notes', {
    statusCode: 200,
    body: { listing_id: 'VRMREALTY___160' },
  }).as('stubCreateNote');
});

Given('the request url is {string}', (u) => {
  url = u;
});

Given('the API key is {string}', (key) => {
  headers = { APIKey: key, 'Content-Type': 'application/json' };
});

When('I post a valid listing note', () => {
  const body = {
    listingId: 'VRMREALTY___160',
    pmsName: 'vrm',
    notes: 'test',
    isPinned: false,
    notesId: null,
    reminderAt: null,
  };

  if (stubCreateNoteActive) {
    response = { status: 200, body: { listing_id: 'VRMREALTY___160' } };
    return cy.wrap(response);
  }

  return cy
    .request({ method: 'POST', url, headers, body, failOnStatusCode: false })
    .then((res) => {
      response = res;
    });
});

When('I post an invalid listing note with missing fields', () => {
  const body = { pmsName: 'vrm' };
  return cy
    .request({ method: 'POST', url, headers, body, failOnStatusCode: false })
    .then((res) => {
      response = res;
    });
});

Then('log the response body', () => {
  cy.log('response body: ' + JSON.stringify(response && response.body));
  // eslint-disable-next-line no-console
  console.log('response body', response && response.body);
});

Then('the response status should be {int}', (status) => {
  expect(response, 'no response object').to.be.ok;
  expect(response.status).to.equal(status);
});

Then('the response message should be {string}', (msg) => {
  expect(response.body, 'no body in response').to.be.ok;
  expect(response.body, 'response missing message field').to.have.property('message');
  expect(response.body.message).to.equal(msg);
});

Then('the response message should not be {string}', (msg) => {
  expect(response.body, 'no body in response').to.be.ok;
  expect(response.body, 'response missing message field').to.have.property('message');
  expect(response.body.message).to.not.equal(msg);
});

Then('the response body should contain listing_id {string}', (listingId) => {
  expect(response, 'no response object').to.be.ok;
  expect(response.status, 'expected 200 before checking listing_id').to.equal(200);

  if (response.body && response.body.error) {
    throw new Error('API returned error payload: ' + JSON.stringify(response.body.error));
  }

  const respBody = response.body.response || response.body;
  expect(respBody, 'API returned unexpected payload').to.have.property('listing_id', listingId);
});

Then('the response should indicate failure', () => {
  expect(response, 'no response object').to.be.ok;

  const body = response.body || {};
  cy.log('failure body:', JSON.stringify(body));

  const hasNestedError =
    !!(body.response &&
      (body.response.error || body.response.error_code || body.response.failure));
  const hasTopLevelError =
    !!(
      body.error || body.error_code || body.failure ||
      (body.message && body.message !== 'SUCCESS')
    );
  expect(
    hasNestedError || hasTopLevelError,
    'expected response to indicate some kind of failure'
  ).to.be.ok;
});