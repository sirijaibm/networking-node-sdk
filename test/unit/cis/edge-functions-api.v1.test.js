/**
 * (C) Copyright IBM Corp. 2026.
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

// need to import the whole package to mock getAuthenticatorFromEnvironment
const sdkCorePackage = require('ibm-cloud-sdk-core');

const { NoAuthAuthenticator } = sdkCorePackage;
const EdgeFunctionsApiV1 = require('../../dist/edge-functions-api/v1');

const {
  getOptions,
  checkUrlAndMethod,
  checkMediaHeaders,
  expectToBePromise,
  checkUserHeader,
  checkForSuccessfulExecution,
} = require('@ibm-cloud/sdk-test-utilities');

const edgeFunctionsApiServiceOptions = {
  authenticator: new NoAuthAuthenticator(),
  url: 'https://api.cis.cloud.ibm.com',
  crn: 'testString',
  zoneIdentifier: 'testString',
};

const edgeFunctionsApiService = new EdgeFunctionsApiV1(edgeFunctionsApiServiceOptions);

let createRequestMock = null;
function mock_createRequest() {
  if (!createRequestMock) {
    createRequestMock = jest.spyOn(edgeFunctionsApiService, 'createRequest');
    createRequestMock.mockImplementation(() => Promise.resolve());
  }
}

// dont actually construct an authenticator
const getAuthenticatorMock = jest.spyOn(sdkCorePackage, 'getAuthenticatorFromEnvironment');
getAuthenticatorMock.mockImplementation(() => new NoAuthAuthenticator());

// used for the service construction tests
let requiredGlobals;

describe('EdgeFunctionsApiV1', () => {
  beforeEach(() => {
    mock_createRequest();
    // these are changed when passed into the factory/constructor, so re-init
    requiredGlobals = {
      crn: 'testString',
      zoneIdentifier: 'testString',
    };
  });

  afterEach(() => {
    if (createRequestMock) {
      createRequestMock.mockClear();
    }
    getAuthenticatorMock.mockClear();
  });

  describe('the newInstance method', () => {
    test('should use defaults when options not provided', () => {
      const testInstance = EdgeFunctionsApiV1.newInstance(requiredGlobals);

      expect(getAuthenticatorMock).toHaveBeenCalled();
      expect(testInstance.baseOptions.authenticator).toBeInstanceOf(NoAuthAuthenticator);
      expect(testInstance.baseOptions.serviceName).toBe(EdgeFunctionsApiV1.DEFAULT_SERVICE_NAME);
      expect(testInstance.baseOptions.serviceUrl).toBe(EdgeFunctionsApiV1.DEFAULT_SERVICE_URL);
      expect(testInstance).toBeInstanceOf(EdgeFunctionsApiV1);
    });

    test('should set serviceName, serviceUrl, and authenticator when provided', () => {
      let options = {
        authenticator: new NoAuthAuthenticator(),
        serviceUrl: 'custom.com',
        serviceName: 'my-service',
      };

      options = Object.assign(options, requiredGlobals);

      const testInstance = EdgeFunctionsApiV1.newInstance(options);

      expect(getAuthenticatorMock).not.toHaveBeenCalled();
      expect(testInstance.baseOptions.authenticator).toBeInstanceOf(NoAuthAuthenticator);
      expect(testInstance.baseOptions.serviceUrl).toBe('custom.com');
      expect(testInstance.baseOptions.serviceName).toBe('my-service');
      expect(testInstance).toBeInstanceOf(EdgeFunctionsApiV1);
    });
  });

  describe('the constructor', () => {
    test('use user-given service url', () => {
      let options = {
        authenticator: new NoAuthAuthenticator(),
        serviceUrl: 'custom.com',
      };

      options = Object.assign(options, requiredGlobals);

      const testInstance = new EdgeFunctionsApiV1(options);

      expect(testInstance.baseOptions.serviceUrl).toBe('custom.com');
    });

    test('use default service url', () => {
      let options = {
        authenticator: new NoAuthAuthenticator(),
      };

      options = Object.assign(options, requiredGlobals);

      const testInstance = new EdgeFunctionsApiV1(options);

      expect(testInstance.baseOptions.serviceUrl).toBe(EdgeFunctionsApiV1.DEFAULT_SERVICE_URL);
    });
  });

  describe('service-level tests', () => {
    describe('positive tests', () => {
      test('construct service with global params', () => {
        const serviceObj = new EdgeFunctionsApiV1(edgeFunctionsApiServiceOptions);
        expect(serviceObj).not.toBeNull();
        expect(serviceObj.crn).toEqual(edgeFunctionsApiServiceOptions.crn);
        expect(serviceObj.zoneIdentifier).toEqual(edgeFunctionsApiServiceOptions.zoneIdentifier);
      });
    });
  });

  describe('listEdgeFunctionsActions', () => {
    describe('positive tests', () => {
      function __listEdgeFunctionsActionsTest() {
        // Construct the params object for operation listEdgeFunctionsActions
        const xCorrelationId = 'testString';
        const listEdgeFunctionsActionsParams = {
          xCorrelationId,
        };

        const listEdgeFunctionsActionsResult = edgeFunctionsApiService.listEdgeFunctionsActions(listEdgeFunctionsActionsParams);

        // all methods should return a Promise
        expectToBePromise(listEdgeFunctionsActionsResult);

        // assert that create request was called
        expect(createRequestMock).toHaveBeenCalledTimes(1);

        const mockRequestOptions = getOptions(createRequestMock);

        checkUrlAndMethod(mockRequestOptions, '/v1/{crn}/workers/scripts', 'GET');
        const expectedAccept = 'application/json';
        const expectedContentType = undefined;
        checkMediaHeaders(createRequestMock, expectedAccept, expectedContentType);
        checkUserHeader(createRequestMock, 'X-Correlation-ID', xCorrelationId);
        expect(mockRequestOptions.path.crn).toEqual(edgeFunctionsApiServiceOptions.crn);
      }

      test('should pass the right params to createRequest with enable and disable retries', () => {
        // baseline test
        __listEdgeFunctionsActionsTest();

        // enable retries and test again
        createRequestMock.mockClear();
        edgeFunctionsApiService.enableRetries();
        __listEdgeFunctionsActionsTest();

        // disable retries and test again
        createRequestMock.mockClear();
        edgeFunctionsApiService.disableRetries();
        __listEdgeFunctionsActionsTest();
      });

      test('should prioritize user-given headers', () => {
        // parameters
        const userAccept = 'fake/accept';
        const userContentType = 'fake/contentType';
        const listEdgeFunctionsActionsParams = {
          headers: {
            Accept: userAccept,
            'Content-Type': userContentType,
          },
        };

        edgeFunctionsApiService.listEdgeFunctionsActions(listEdgeFunctionsActionsParams);
        checkMediaHeaders(createRequestMock, userAccept, userContentType);
      });

      test('should not have any problems when no parameters are passed in', () => {
        // invoke the method with no parameters
        edgeFunctionsApiService.listEdgeFunctionsActions({});
        checkForSuccessfulExecution(createRequestMock);
      });
    });
  });

  describe('updateEdgeFunctionsAction', () => {
    describe('positive tests', () => {
      function __updateEdgeFunctionsActionTest() {
        // Construct the params object for operation updateEdgeFunctionsAction
        const scriptName = 'testString';
        const edgeFunctionsAction = 'testString';
        const xCorrelationId = 'testString';
        const updateEdgeFunctionsActionParams = {
          scriptName,
          edgeFunctionsAction,
          xCorrelationId,
        };

        const updateEdgeFunctionsActionResult = edgeFunctionsApiService.updateEdgeFunctionsAction(updateEdgeFunctionsActionParams);

        // all methods should return a Promise
        expectToBePromise(updateEdgeFunctionsActionResult);

        // assert that create request was called
        expect(createRequestMock).toHaveBeenCalledTimes(1);

        const mockRequestOptions = getOptions(createRequestMock);

        checkUrlAndMethod(mockRequestOptions, '/v1/{crn}/workers/scripts/{script_name}', 'PUT');
        const expectedAccept = 'application/json';
        const expectedContentType = 'application/javascript';
        checkMediaHeaders(createRequestMock, expectedAccept, expectedContentType);
        checkUserHeader(createRequestMock, 'X-Correlation-ID', xCorrelationId);
        expect(mockRequestOptions.body).toEqual(edgeFunctionsAction);
        expect(mockRequestOptions.path.crn).toEqual(edgeFunctionsApiServiceOptions.crn);
        expect(mockRequestOptions.path.script_name).toEqual(scriptName);
      }

      test('should pass the right params to createRequest with enable and disable retries', () => {
        // baseline test
        __updateEdgeFunctionsActionTest();

        // enable retries and test again
        createRequestMock.mockClear();
        edgeFunctionsApiService.enableRetries();
        __updateEdgeFunctionsActionTest();

        // disable retries and test again
        createRequestMock.mockClear();
        edgeFunctionsApiService.disableRetries();
        __updateEdgeFunctionsActionTest();
      });

      test('should prioritize user-given headers', () => {
        // parameters
        const scriptName = 'testString';
        const userAccept = 'fake/accept';
        const userContentType = 'fake/contentType';
        const updateEdgeFunctionsActionParams = {
          scriptName,
          headers: {
            Accept: userAccept,
            'Content-Type': userContentType,
          },
        };

        edgeFunctionsApiService.updateEdgeFunctionsAction(updateEdgeFunctionsActionParams);
        checkMediaHeaders(createRequestMock, userAccept, userContentType);
      });
    });

    describe('negative tests', () => {
      test('should enforce required parameters', async () => {
        let err;
        try {
          await edgeFunctionsApiService.updateEdgeFunctionsAction({});
        } catch (e) {
          err = e;
        }

        expect(err.message).toMatch(/Missing required parameters/);
      });

      test('should reject promise when required params are not given', async () => {
        let err;
        try {
          await edgeFunctionsApiService.updateEdgeFunctionsAction();
        } catch (e) {
          err = e;
        }

        expect(err.message).toMatch(/Missing required parameters/);
      });
    });
  });

  describe('getEdgeFunctionsAction', () => {
    describe('positive tests', () => {
      function __getEdgeFunctionsActionTest() {
        // Construct the params object for operation getEdgeFunctionsAction
        const scriptName = 'testString';
        const xCorrelationId = 'testString';
        const getEdgeFunctionsActionParams = {
          scriptName,
          xCorrelationId,
        };

        const getEdgeFunctionsActionResult = edgeFunctionsApiService.getEdgeFunctionsAction(getEdgeFunctionsActionParams);

        // all methods should return a Promise
        expectToBePromise(getEdgeFunctionsActionResult);

        // assert that create request was called
        expect(createRequestMock).toHaveBeenCalledTimes(1);

        const mockRequestOptions = getOptions(createRequestMock);

        checkUrlAndMethod(mockRequestOptions, '/v1/{crn}/workers/scripts/{script_name}', 'GET');
        const expectedAccept = 'application/javascript';
        const expectedContentType = undefined;
        checkMediaHeaders(createRequestMock, expectedAccept, expectedContentType);
        checkUserHeader(createRequestMock, 'X-Correlation-ID', xCorrelationId);
        expect(mockRequestOptions.path.crn).toEqual(edgeFunctionsApiServiceOptions.crn);
        expect(mockRequestOptions.path.script_name).toEqual(scriptName);
        expect(mockRequestOptions.responseType).toBe('stream');
      }

      test('should pass the right params to createRequest with enable and disable retries', () => {
        // baseline test
        __getEdgeFunctionsActionTest();

        // enable retries and test again
        createRequestMock.mockClear();
        edgeFunctionsApiService.enableRetries();
        __getEdgeFunctionsActionTest();

        // disable retries and test again
        createRequestMock.mockClear();
        edgeFunctionsApiService.disableRetries();
        __getEdgeFunctionsActionTest();
      });

      test('should prioritize user-given headers', () => {
        // parameters
        const scriptName = 'testString';
        const userAccept = 'fake/accept';
        const userContentType = 'fake/contentType';
        const getEdgeFunctionsActionParams = {
          scriptName,
          headers: {
            Accept: userAccept,
            'Content-Type': userContentType,
          },
        };

        edgeFunctionsApiService.getEdgeFunctionsAction(getEdgeFunctionsActionParams);
        checkMediaHeaders(createRequestMock, userAccept, userContentType);
      });
    });

    describe('negative tests', () => {
      test('should enforce required parameters', async () => {
        let err;
        try {
          await edgeFunctionsApiService.getEdgeFunctionsAction({});
        } catch (e) {
          err = e;
        }

        expect(err.message).toMatch(/Missing required parameters/);
      });

      test('should reject promise when required params are not given', async () => {
        let err;
        try {
          await edgeFunctionsApiService.getEdgeFunctionsAction();
        } catch (e) {
          err = e;
        }

        expect(err.message).toMatch(/Missing required parameters/);
      });
    });
  });

  describe('deleteEdgeFunctionsAction', () => {
    describe('positive tests', () => {
      function __deleteEdgeFunctionsActionTest() {
        // Construct the params object for operation deleteEdgeFunctionsAction
        const scriptName = 'testString';
        const xCorrelationId = 'testString';
        const deleteEdgeFunctionsActionParams = {
          scriptName,
          xCorrelationId,
        };

        const deleteEdgeFunctionsActionResult = edgeFunctionsApiService.deleteEdgeFunctionsAction(deleteEdgeFunctionsActionParams);

        // all methods should return a Promise
        expectToBePromise(deleteEdgeFunctionsActionResult);

        // assert that create request was called
        expect(createRequestMock).toHaveBeenCalledTimes(1);

        const mockRequestOptions = getOptions(createRequestMock);

        checkUrlAndMethod(mockRequestOptions, '/v1/{crn}/workers/scripts/{script_name}', 'DELETE');
        const expectedAccept = 'application/json';
        const expectedContentType = undefined;
        checkMediaHeaders(createRequestMock, expectedAccept, expectedContentType);
        checkUserHeader(createRequestMock, 'X-Correlation-ID', xCorrelationId);
        expect(mockRequestOptions.path.crn).toEqual(edgeFunctionsApiServiceOptions.crn);
        expect(mockRequestOptions.path.script_name).toEqual(scriptName);
      }

      test('should pass the right params to createRequest with enable and disable retries', () => {
        // baseline test
        __deleteEdgeFunctionsActionTest();

        // enable retries and test again
        createRequestMock.mockClear();
        edgeFunctionsApiService.enableRetries();
        __deleteEdgeFunctionsActionTest();

        // disable retries and test again
        createRequestMock.mockClear();
        edgeFunctionsApiService.disableRetries();
        __deleteEdgeFunctionsActionTest();
      });

      test('should prioritize user-given headers', () => {
        // parameters
        const scriptName = 'testString';
        const userAccept = 'fake/accept';
        const userContentType = 'fake/contentType';
        const deleteEdgeFunctionsActionParams = {
          scriptName,
          headers: {
            Accept: userAccept,
            'Content-Type': userContentType,
          },
        };

        edgeFunctionsApiService.deleteEdgeFunctionsAction(deleteEdgeFunctionsActionParams);
        checkMediaHeaders(createRequestMock, userAccept, userContentType);
      });
    });

    describe('negative tests', () => {
      test('should enforce required parameters', async () => {
        let err;
        try {
          await edgeFunctionsApiService.deleteEdgeFunctionsAction({});
        } catch (e) {
          err = e;
        }

        expect(err.message).toMatch(/Missing required parameters/);
      });

      test('should reject promise when required params are not given', async () => {
        let err;
        try {
          await edgeFunctionsApiService.deleteEdgeFunctionsAction();
        } catch (e) {
          err = e;
        }

        expect(err.message).toMatch(/Missing required parameters/);
      });
    });
  });

  describe('createEdgeFunctionsTrigger', () => {
    describe('positive tests', () => {
      function __createEdgeFunctionsTriggerTest() {
        // Construct the params object for operation createEdgeFunctionsTrigger
        const pattern = 'example.net/*';
        const script = 'this-is_my_script-01';
        const xCorrelationId = 'testString';
        const createEdgeFunctionsTriggerParams = {
          pattern,
          script,
          xCorrelationId,
        };

        const createEdgeFunctionsTriggerResult = edgeFunctionsApiService.createEdgeFunctionsTrigger(createEdgeFunctionsTriggerParams);

        // all methods should return a Promise
        expectToBePromise(createEdgeFunctionsTriggerResult);

        // assert that create request was called
        expect(createRequestMock).toHaveBeenCalledTimes(1);

        const mockRequestOptions = getOptions(createRequestMock);

        checkUrlAndMethod(mockRequestOptions, '/v1/{crn}/zones/{zone_identifier}/workers/routes', 'POST');
        const expectedAccept = 'application/json';
        const expectedContentType = 'application/json';
        checkMediaHeaders(createRequestMock, expectedAccept, expectedContentType);
        checkUserHeader(createRequestMock, 'X-Correlation-ID', xCorrelationId);
        expect(mockRequestOptions.body.pattern).toEqual(pattern);
        expect(mockRequestOptions.body.script).toEqual(script);
        expect(mockRequestOptions.path.crn).toEqual(edgeFunctionsApiServiceOptions.crn);
        expect(mockRequestOptions.path.zone_identifier).toEqual(edgeFunctionsApiServiceOptions.zoneIdentifier);
      }

      test('should pass the right params to createRequest with enable and disable retries', () => {
        // baseline test
        __createEdgeFunctionsTriggerTest();

        // enable retries and test again
        createRequestMock.mockClear();
        edgeFunctionsApiService.enableRetries();
        __createEdgeFunctionsTriggerTest();

        // disable retries and test again
        createRequestMock.mockClear();
        edgeFunctionsApiService.disableRetries();
        __createEdgeFunctionsTriggerTest();
      });

      test('should prioritize user-given headers', () => {
        // parameters
        const userAccept = 'fake/accept';
        const userContentType = 'fake/contentType';
        const createEdgeFunctionsTriggerParams = {
          headers: {
            Accept: userAccept,
            'Content-Type': userContentType,
          },
        };

        edgeFunctionsApiService.createEdgeFunctionsTrigger(createEdgeFunctionsTriggerParams);
        checkMediaHeaders(createRequestMock, userAccept, userContentType);
      });

      test('should not have any problems when no parameters are passed in', () => {
        // invoke the method with no parameters
        edgeFunctionsApiService.createEdgeFunctionsTrigger({});
        checkForSuccessfulExecution(createRequestMock);
      });
    });
  });

  describe('listEdgeFunctionsTriggers', () => {
    describe('positive tests', () => {
      function __listEdgeFunctionsTriggersTest() {
        // Construct the params object for operation listEdgeFunctionsTriggers
        const xCorrelationId = 'testString';
        const listEdgeFunctionsTriggersParams = {
          xCorrelationId,
        };

        const listEdgeFunctionsTriggersResult = edgeFunctionsApiService.listEdgeFunctionsTriggers(listEdgeFunctionsTriggersParams);

        // all methods should return a Promise
        expectToBePromise(listEdgeFunctionsTriggersResult);

        // assert that create request was called
        expect(createRequestMock).toHaveBeenCalledTimes(1);

        const mockRequestOptions = getOptions(createRequestMock);

        checkUrlAndMethod(mockRequestOptions, '/v1/{crn}/zones/{zone_identifier}/workers/routes', 'GET');
        const expectedAccept = 'application/json';
        const expectedContentType = undefined;
        checkMediaHeaders(createRequestMock, expectedAccept, expectedContentType);
        checkUserHeader(createRequestMock, 'X-Correlation-ID', xCorrelationId);
        expect(mockRequestOptions.path.crn).toEqual(edgeFunctionsApiServiceOptions.crn);
        expect(mockRequestOptions.path.zone_identifier).toEqual(edgeFunctionsApiServiceOptions.zoneIdentifier);
      }

      test('should pass the right params to createRequest with enable and disable retries', () => {
        // baseline test
        __listEdgeFunctionsTriggersTest();

        // enable retries and test again
        createRequestMock.mockClear();
        edgeFunctionsApiService.enableRetries();
        __listEdgeFunctionsTriggersTest();

        // disable retries and test again
        createRequestMock.mockClear();
        edgeFunctionsApiService.disableRetries();
        __listEdgeFunctionsTriggersTest();
      });

      test('should prioritize user-given headers', () => {
        // parameters
        const userAccept = 'fake/accept';
        const userContentType = 'fake/contentType';
        const listEdgeFunctionsTriggersParams = {
          headers: {
            Accept: userAccept,
            'Content-Type': userContentType,
          },
        };

        edgeFunctionsApiService.listEdgeFunctionsTriggers(listEdgeFunctionsTriggersParams);
        checkMediaHeaders(createRequestMock, userAccept, userContentType);
      });

      test('should not have any problems when no parameters are passed in', () => {
        // invoke the method with no parameters
        edgeFunctionsApiService.listEdgeFunctionsTriggers({});
        checkForSuccessfulExecution(createRequestMock);
      });
    });
  });

  describe('getEdgeFunctionsTrigger', () => {
    describe('positive tests', () => {
      function __getEdgeFunctionsTriggerTest() {
        // Construct the params object for operation getEdgeFunctionsTrigger
        const routeId = 'testString';
        const xCorrelationId = 'testString';
        const getEdgeFunctionsTriggerParams = {
          routeId,
          xCorrelationId,
        };

        const getEdgeFunctionsTriggerResult = edgeFunctionsApiService.getEdgeFunctionsTrigger(getEdgeFunctionsTriggerParams);

        // all methods should return a Promise
        expectToBePromise(getEdgeFunctionsTriggerResult);

        // assert that create request was called
        expect(createRequestMock).toHaveBeenCalledTimes(1);

        const mockRequestOptions = getOptions(createRequestMock);

        checkUrlAndMethod(mockRequestOptions, '/v1/{crn}/zones/{zone_identifier}/workers/routes/{route_id}', 'GET');
        const expectedAccept = 'application/json';
        const expectedContentType = undefined;
        checkMediaHeaders(createRequestMock, expectedAccept, expectedContentType);
        checkUserHeader(createRequestMock, 'X-Correlation-ID', xCorrelationId);
        expect(mockRequestOptions.path.crn).toEqual(edgeFunctionsApiServiceOptions.crn);
        expect(mockRequestOptions.path.zone_identifier).toEqual(edgeFunctionsApiServiceOptions.zoneIdentifier);
        expect(mockRequestOptions.path.route_id).toEqual(routeId);
      }

      test('should pass the right params to createRequest with enable and disable retries', () => {
        // baseline test
        __getEdgeFunctionsTriggerTest();

        // enable retries and test again
        createRequestMock.mockClear();
        edgeFunctionsApiService.enableRetries();
        __getEdgeFunctionsTriggerTest();

        // disable retries and test again
        createRequestMock.mockClear();
        edgeFunctionsApiService.disableRetries();
        __getEdgeFunctionsTriggerTest();
      });

      test('should prioritize user-given headers', () => {
        // parameters
        const routeId = 'testString';
        const userAccept = 'fake/accept';
        const userContentType = 'fake/contentType';
        const getEdgeFunctionsTriggerParams = {
          routeId,
          headers: {
            Accept: userAccept,
            'Content-Type': userContentType,
          },
        };

        edgeFunctionsApiService.getEdgeFunctionsTrigger(getEdgeFunctionsTriggerParams);
        checkMediaHeaders(createRequestMock, userAccept, userContentType);
      });
    });

    describe('negative tests', () => {
      test('should enforce required parameters', async () => {
        let err;
        try {
          await edgeFunctionsApiService.getEdgeFunctionsTrigger({});
        } catch (e) {
          err = e;
        }

        expect(err.message).toMatch(/Missing required parameters/);
      });

      test('should reject promise when required params are not given', async () => {
        let err;
        try {
          await edgeFunctionsApiService.getEdgeFunctionsTrigger();
        } catch (e) {
          err = e;
        }

        expect(err.message).toMatch(/Missing required parameters/);
      });
    });
  });

  describe('updateEdgeFunctionsTrigger', () => {
    describe('positive tests', () => {
      function __updateEdgeFunctionsTriggerTest() {
        // Construct the params object for operation updateEdgeFunctionsTrigger
        const routeId = 'testString';
        const pattern = 'example.net/*';
        const script = 'this-is_my_script-01';
        const xCorrelationId = 'testString';
        const updateEdgeFunctionsTriggerParams = {
          routeId,
          pattern,
          script,
          xCorrelationId,
        };

        const updateEdgeFunctionsTriggerResult = edgeFunctionsApiService.updateEdgeFunctionsTrigger(updateEdgeFunctionsTriggerParams);

        // all methods should return a Promise
        expectToBePromise(updateEdgeFunctionsTriggerResult);

        // assert that create request was called
        expect(createRequestMock).toHaveBeenCalledTimes(1);

        const mockRequestOptions = getOptions(createRequestMock);

        checkUrlAndMethod(mockRequestOptions, '/v1/{crn}/zones/{zone_identifier}/workers/routes/{route_id}', 'PUT');
        const expectedAccept = 'application/json';
        const expectedContentType = 'application/json';
        checkMediaHeaders(createRequestMock, expectedAccept, expectedContentType);
        checkUserHeader(createRequestMock, 'X-Correlation-ID', xCorrelationId);
        expect(mockRequestOptions.body.pattern).toEqual(pattern);
        expect(mockRequestOptions.body.script).toEqual(script);
        expect(mockRequestOptions.path.crn).toEqual(edgeFunctionsApiServiceOptions.crn);
        expect(mockRequestOptions.path.zone_identifier).toEqual(edgeFunctionsApiServiceOptions.zoneIdentifier);
        expect(mockRequestOptions.path.route_id).toEqual(routeId);
      }

      test('should pass the right params to createRequest with enable and disable retries', () => {
        // baseline test
        __updateEdgeFunctionsTriggerTest();

        // enable retries and test again
        createRequestMock.mockClear();
        edgeFunctionsApiService.enableRetries();
        __updateEdgeFunctionsTriggerTest();

        // disable retries and test again
        createRequestMock.mockClear();
        edgeFunctionsApiService.disableRetries();
        __updateEdgeFunctionsTriggerTest();
      });

      test('should prioritize user-given headers', () => {
        // parameters
        const routeId = 'testString';
        const userAccept = 'fake/accept';
        const userContentType = 'fake/contentType';
        const updateEdgeFunctionsTriggerParams = {
          routeId,
          headers: {
            Accept: userAccept,
            'Content-Type': userContentType,
          },
        };

        edgeFunctionsApiService.updateEdgeFunctionsTrigger(updateEdgeFunctionsTriggerParams);
        checkMediaHeaders(createRequestMock, userAccept, userContentType);
      });
    });

    describe('negative tests', () => {
      test('should enforce required parameters', async () => {
        let err;
        try {
          await edgeFunctionsApiService.updateEdgeFunctionsTrigger({});
        } catch (e) {
          err = e;
        }

        expect(err.message).toMatch(/Missing required parameters/);
      });

      test('should reject promise when required params are not given', async () => {
        let err;
        try {
          await edgeFunctionsApiService.updateEdgeFunctionsTrigger();
        } catch (e) {
          err = e;
        }

        expect(err.message).toMatch(/Missing required parameters/);
      });
    });
  });

  describe('deleteEdgeFunctionsTrigger', () => {
    describe('positive tests', () => {
      function __deleteEdgeFunctionsTriggerTest() {
        // Construct the params object for operation deleteEdgeFunctionsTrigger
        const routeId = 'testString';
        const xCorrelationId = 'testString';
        const deleteEdgeFunctionsTriggerParams = {
          routeId,
          xCorrelationId,
        };

        const deleteEdgeFunctionsTriggerResult = edgeFunctionsApiService.deleteEdgeFunctionsTrigger(deleteEdgeFunctionsTriggerParams);

        // all methods should return a Promise
        expectToBePromise(deleteEdgeFunctionsTriggerResult);

        // assert that create request was called
        expect(createRequestMock).toHaveBeenCalledTimes(1);

        const mockRequestOptions = getOptions(createRequestMock);

        checkUrlAndMethod(mockRequestOptions, '/v1/{crn}/zones/{zone_identifier}/workers/routes/{route_id}', 'DELETE');
        const expectedAccept = 'application/json';
        const expectedContentType = undefined;
        checkMediaHeaders(createRequestMock, expectedAccept, expectedContentType);
        checkUserHeader(createRequestMock, 'X-Correlation-ID', xCorrelationId);
        expect(mockRequestOptions.path.crn).toEqual(edgeFunctionsApiServiceOptions.crn);
        expect(mockRequestOptions.path.zone_identifier).toEqual(edgeFunctionsApiServiceOptions.zoneIdentifier);
        expect(mockRequestOptions.path.route_id).toEqual(routeId);
      }

      test('should pass the right params to createRequest with enable and disable retries', () => {
        // baseline test
        __deleteEdgeFunctionsTriggerTest();

        // enable retries and test again
        createRequestMock.mockClear();
        edgeFunctionsApiService.enableRetries();
        __deleteEdgeFunctionsTriggerTest();

        // disable retries and test again
        createRequestMock.mockClear();
        edgeFunctionsApiService.disableRetries();
        __deleteEdgeFunctionsTriggerTest();
      });

      test('should prioritize user-given headers', () => {
        // parameters
        const routeId = 'testString';
        const userAccept = 'fake/accept';
        const userContentType = 'fake/contentType';
        const deleteEdgeFunctionsTriggerParams = {
          routeId,
          headers: {
            Accept: userAccept,
            'Content-Type': userContentType,
          },
        };

        edgeFunctionsApiService.deleteEdgeFunctionsTrigger(deleteEdgeFunctionsTriggerParams);
        checkMediaHeaders(createRequestMock, userAccept, userContentType);
      });
    });

    describe('negative tests', () => {
      test('should enforce required parameters', async () => {
        let err;
        try {
          await edgeFunctionsApiService.deleteEdgeFunctionsTrigger({});
        } catch (e) {
          err = e;
        }

        expect(err.message).toMatch(/Missing required parameters/);
      });

      test('should reject promise when required params are not given', async () => {
        let err;
        try {
          await edgeFunctionsApiService.deleteEdgeFunctionsTrigger();
        } catch (e) {
          err = e;
        }

        expect(err.message).toMatch(/Missing required parameters/);
      });
    });
  });
});
