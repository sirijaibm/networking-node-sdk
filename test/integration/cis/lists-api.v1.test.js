/**
 * Copyright 2026 IBM All Rights Reserved.
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *      http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */
'use strict';

const ListsApiV1 = require('../../../dist/cis/lists-api/v1');
const { IamAuthenticator } = require('ibm-cloud-sdk-core');
const authHelper = require('../../resources/auth-helper.js');

const timeout = 120000; // two minutes

// Location of our config file.
const configFile = 'cis.env';

// Use authHelper to skip tests if our configFile is not available.
const describe = authHelper.prepareTests(configFile);

// Retrieve the config file as an object.
// We do this because we're going to directly use the
// config properties, rather than let the SDK do it for us.
const config = authHelper.loadConfig();

describe.skip('ListsApiV1', () => {
  jest.setTimeout(timeout);

  const baseOptions = {
    authenticator: new IamAuthenticator({
      apikey: config.CIS_SERVICES_APIKEY,
      url: config.CIS_SERVICES_AUTH_URL,
    }),
    crn: config.CIS_SERVICES_CRN,
    serviceUrl: config.CIS_SERVICES_URL,
    itemId: 'test-item-id',
    listId: 'test-list-id',
    operationId: 'test-operation-id',
  };

  let listsApiV1;
  let customList;
  let listIdentifier;
  let listItemIdentifier;
  let listOperationIdentifier;

  test('should successfully complete initialization', done => {
    listsApiV1 = ListsApiV1.newInstance(baseOptions);
    expect(listsApiV1).not.toBeNull();
    done();
  });

  describe('List Managed Lists', () => {
    test('should successfully list Managed Lists', async done => {
      try {
        const response = await listsApiV1.getManagedLists();
        expect(response).toBeDefined();
        expect(response.status).toEqual(200);

        const { result } = response || {};
        expect(result).toBeDefined();

        if (result && result.result) {
          expect(Array.isArray(result.result)).toBeTruthy();
          expect(result.success).toBeTruthy();
        }
        done();
      } catch (err) {
        done(err);
      }
    });
  });

  describe('List Custom Lists', () => {
    test('should successfully list Custom Lists', async done => {
      try {
        const response = await listsApiV1.getCustomLists();
        expect(response).toBeDefined();
        expect(response.status).toEqual(200);

        const { result } = response || {};
        expect(result).toBeDefined();

        if (result && result.result) {
          expect(Array.isArray(result.result)).toBeTruthy();
          expect(result.success).toBeTruthy();
        }
        done();
      } catch (err) {
        done(err);
      }
    });
  });

  describe('Create Custom List', () => {
    test('should successfully create Custom List', async done => {
      try {
        const params = {
          kind: 'ip',
          name: `sdk-integration-list-${Date.now()}`,
          description: 'Integration test custom list',
        };

        const response = await listsApiV1.createCustomLists(params);
        expect(response).toBeDefined();
        expect(response.status).toEqual(201);

        const { result } = response || {};
        expect(result).toBeDefined();
        expect(result.result).toBeDefined();

        listIdentifier = result.result.id;
        expect(listIdentifier).toBeDefined();

        if (result && result.result) {
          customList = result.result;
          expect(customList).toBeDefined();
          expect(result.success).toBeTruthy();
          expect(customList.id).toBeDefined();
        }
        done();
      } catch (err) {
        done(err);
      }
    });
  });

  describe('Get Custom List', () => {
    test('should successfully get Custom List', async done => {
      try {
        listsApiV1.listId = listIdentifier;

        const response = await listsApiV1.getCustomList();
        expect(response).toBeDefined();
        expect(response.status).toEqual(200);

        const { result } = response || {};
        expect(result).toBeDefined();

        if (result && result.result) {
          expect(result.result).toBeDefined();
          expect(result.result.id).toEqual(listIdentifier);
        }
        done();
      } catch (err) {
        done(err);
      }
    });
  });

  describe('Update Custom List', () => {
    test('should successfully update Custom List', async done => {
      try {
        listsApiV1.listId = listIdentifier;

        const params = {
          description: 'Updated integration test custom list',
        };

        const response = await listsApiV1.updateCustomList(params);
        expect(response).toBeDefined();
        expect(response.status).toEqual(200);

        const { result } = response || {};
        expect(result).toBeDefined();
        expect(result.result).toBeDefined();

        if (result && result.result) {
          customList = result.result;
          expect(result.success).toBeTruthy();
          expect(customList.id).toEqual(listIdentifier);
          expect(customList.description).toEqual(params.description);
        }
        done();
      } catch (err) {
        done(err);
      }
    });
  });

  describe('Create List Items', () => {
    test('should successfully create List Items', async done => {
      try {
        listsApiV1.listId = listIdentifier;

        const params = {
          createListItemsReqItem: [
            {
              ip: '192.0.2.1',
              comment: 'Integration test item',
            },
          ],
        };

        const response = await listsApiV1.createListItems(params);
        expect(response).toBeDefined();
        expect(response.status).toEqual(202);

        const { result } = response || {};
        expect(result).toBeDefined();
        expect(result.result).toBeDefined();

        listOperationIdentifier = result.result.operation_id;
        expect(listOperationIdentifier).toBeDefined();

        if (result && result.result) {
          expect(result.success).toBeTruthy();
          expect(result.result.operation_id).toBeDefined();
        }
        done();
      } catch (err) {
        done(err);
      }
    });
  });

  describe('Get Operation Status after create', () => {
    test('should successfully get operation status', async done => {
      try {
        listsApiV1.operationId = listOperationIdentifier;

        const response = await listsApiV1.getOperationStatus();
        expect(response).toBeDefined();
        expect(response.status).toEqual(200);

        const { result } = response || {};
        expect(result).toBeDefined();

        if (result && result.result) {
          expect(result.result).toBeDefined();
          expect(result.result.id).toBeDefined();
        }
        done();
      } catch (err) {
        done(err);
      }
    });
  });

  describe('Get List Items', () => {
    test('should successfully get List Items', async done => {
      try {
        listsApiV1.listId = listIdentifier;

        const response = await listsApiV1.getListItems();
        expect(response).toBeDefined();
        expect(response.status).toEqual(200);

        const { result } = response || {};
        expect(result).toBeDefined();

        if (result && result.result) {
          expect(Array.isArray(result.result)).toBeTruthy();
          if (result.result.length > 0) {
            listItemIdentifier = result.result[0].id;
            expect(listItemIdentifier).toBeDefined();
          }
        }
        done();
      } catch (err) {
        done(err);
      }
    });
  });

  describe('Get List Item', () => {
    test('should successfully get List Item', async done => {
      try {
        listsApiV1.listId = listIdentifier;
        listsApiV1.itemId = listItemIdentifier;

        const response = await listsApiV1.getListItem();
        expect(response).toBeDefined();
        expect(response.status).toEqual(200);

        const { result } = response || {};
        expect(result).toBeDefined();

        if (result && result.result) {
          expect(result.result).toBeDefined();
          expect(result.result.id).toEqual(listItemIdentifier);
        }
        done();
      } catch (err) {
        done(err);
      }
    });
  });

  describe('Update All List Items', () => {
    test('should successfully update all List Items', async done => {
      try {
        listsApiV1.listId = listIdentifier;

        const params = {
          createListItemsReqItem: [
            {
              ip: '192.0.2.2',
              comment: 'Updated integration test item',
            },
          ],
        };

        const response = await listsApiV1.updateListItems(params);
        expect(response).toBeDefined();
        expect(response.status).toEqual(202);

        const { result } = response || {};
        expect(result).toBeDefined();
        expect(result.result).toBeDefined();

        listOperationIdentifier = result.result.operation_id;
        expect(listOperationIdentifier).toBeDefined();

        if (result && result.result) {
          expect(result.success).toBeTruthy();
          expect(result.result.operation_id).toBeDefined();
        }
        done();
      } catch (err) {
        done(err);
      }
    });
  });

  describe('Get Operation Status after update', () => {
    test('should successfully get operation status after update', async done => {
      try {
        listsApiV1.operationId = listOperationIdentifier;

        const response = await listsApiV1.getOperationStatus();
        expect(response).toBeDefined();
        expect(response.status).toEqual(200);

        const { result } = response || {};
        expect(result).toBeDefined();

        if (result && result.result) {
          expect(result.result).toBeDefined();
          expect(result.result.id).toBeDefined();
        }
        done();
      } catch (err) {
        done(err);
      }
    });
  });

  describe('Refresh List Items', () => {
    test('should successfully refresh List Items', async done => {
      try {
        listsApiV1.listId = listIdentifier;

        const response = await listsApiV1.getListItems();
        expect(response).toBeDefined();
        expect(response.status).toEqual(200);

        const { result } = response || {};
        expect(result).toBeDefined();

        if (result && result.result) {
          expect(Array.isArray(result.result)).toBeTruthy();
          if (result.result.length > 0) {
            listItemIdentifier = result.result[0].id;
            expect(listItemIdentifier).toBeDefined();
          }
        }
        done();
      } catch (err) {
        done(err);
      }
    });
  });

  describe('Delete List Items', () => {
    test('should successfully delete List Items', async done => {
      try {
        listsApiV1.listId = listIdentifier;

        const params = {
          items: [
            {
              id: listItemIdentifier,
            },
          ],
        };

        const response = await listsApiV1.deleteListItems(params);
        expect(response).toBeDefined();
        expect(response.status).toEqual(202);

        const { result } = response || {};
        expect(result).toBeDefined();
        expect(result.result).toBeDefined();

        listOperationIdentifier = result.result.operation_id;
        expect(listOperationIdentifier).toBeDefined();

        if (result && result.result) {
          expect(result.success).toBeTruthy();
          expect(result.result.operation_id).toBeDefined();
        }
        done();
      } catch (err) {
        done(err);
      }
    });
  });

  describe('Get Operation Status after delete', () => {
    test('should successfully get operation status after delete', async done => {
      try {
        listsApiV1.operationId = listOperationIdentifier;

        const response = await listsApiV1.getOperationStatus();
        expect(response).toBeDefined();
        expect(response.status).toEqual(200);

        const { result } = response || {};
        expect(result).toBeDefined();

        if (result && result.result) {
          expect(result.result).toBeDefined();
          expect(result.result.id).toBeDefined();
        }
        done();
      } catch (err) {
        done(err);
      }
    });
  });

  describe('Delete Custom List', () => {
    test('should successfully delete Custom List', async done => {
      try {
        listsApiV1.listId = listIdentifier;

        const response = await listsApiV1.deleteCustomList();
        expect(response).toBeDefined();
        expect(response.status).toEqual(200);

        const { result } = response || {};
        expect(result).toBeDefined();

        if (result && result.result) {
          expect(result.success).toBeTruthy();
          expect(result.result.id).toEqual(listIdentifier);
        }
        done();
      } catch (err) {
        done(err);
      }
    });
  });
});
