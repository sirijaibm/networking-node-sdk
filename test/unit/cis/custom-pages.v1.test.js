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
const CustomPagesV1 = require('../../dist/custom-pages/v1');

const {
  getOptions,
  checkUrlAndMethod,
  checkMediaHeaders,
  expectToBePromise,
  checkForSuccessfulExecution,
} = require('@ibm-cloud/sdk-test-utilities');

const customPagesServiceOptions = {
  authenticator: new NoAuthAuthenticator(),
  url: 'https://api.cis.cloud.ibm.com',
  crn: 'testString',
  zoneIdentifier: 'testString',
};

const customPagesService = new CustomPagesV1(customPagesServiceOptions);

let createRequestMock = null;
function mock_createRequest() {
  if (!createRequestMock) {
    createRequestMock = jest.spyOn(customPagesService, 'createRequest');
    createRequestMock.mockImplementation(() => Promise.resolve());
  }
}

// dont actually construct an authenticator
const getAuthenticatorMock = jest.spyOn(sdkCorePackage, 'getAuthenticatorFromEnvironment');
getAuthenticatorMock.mockImplementation(() => new NoAuthAuthenticator());

// used for the service construction tests
let requiredGlobals;

describe('CustomPagesV1', () => {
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
      const testInstance = CustomPagesV1.newInstance(requiredGlobals);

      expect(getAuthenticatorMock).toHaveBeenCalled();
      expect(testInstance.baseOptions.authenticator).toBeInstanceOf(NoAuthAuthenticator);
      expect(testInstance.baseOptions.serviceName).toBe(CustomPagesV1.DEFAULT_SERVICE_NAME);
      expect(testInstance.baseOptions.serviceUrl).toBe(CustomPagesV1.DEFAULT_SERVICE_URL);
      expect(testInstance).toBeInstanceOf(CustomPagesV1);
    });

    test('should set serviceName, serviceUrl, and authenticator when provided', () => {
      let options = {
        authenticator: new NoAuthAuthenticator(),
        serviceUrl: 'custom.com',
        serviceName: 'my-service',
      };

      options = Object.assign(options, requiredGlobals);

      const testInstance = CustomPagesV1.newInstance(options);

      expect(getAuthenticatorMock).not.toHaveBeenCalled();
      expect(testInstance.baseOptions.authenticator).toBeInstanceOf(NoAuthAuthenticator);
      expect(testInstance.baseOptions.serviceUrl).toBe('custom.com');
      expect(testInstance.baseOptions.serviceName).toBe('my-service');
      expect(testInstance).toBeInstanceOf(CustomPagesV1);
    });
  });

  describe('the constructor', () => {
    test('use user-given service url', () => {
      let options = {
        authenticator: new NoAuthAuthenticator(),
        serviceUrl: 'custom.com',
      };

      options = Object.assign(options, requiredGlobals);

      const testInstance = new CustomPagesV1(options);

      expect(testInstance.baseOptions.serviceUrl).toBe('custom.com');
    });

    test('use default service url', () => {
      let options = {
        authenticator: new NoAuthAuthenticator(),
      };

      options = Object.assign(options, requiredGlobals);

      const testInstance = new CustomPagesV1(options);

      expect(testInstance.baseOptions.serviceUrl).toBe(CustomPagesV1.DEFAULT_SERVICE_URL);
    });
  });

  describe('service-level tests', () => {
    describe('positive tests', () => {
      test('construct service with global params', () => {
        const serviceObj = new CustomPagesV1(customPagesServiceOptions);
        expect(serviceObj).not.toBeNull();
        expect(serviceObj.crn).toEqual(customPagesServiceOptions.crn);
        expect(serviceObj.zoneIdentifier).toEqual(customPagesServiceOptions.zoneIdentifier);
      });
    });
  });

  describe('listInstanceCustomPages', () => {
    describe('positive tests', () => {
      function __listInstanceCustomPagesTest() {
        // Construct the params object for operation listInstanceCustomPages
        const listInstanceCustomPagesParams = {};

        const listInstanceCustomPagesResult = customPagesService.listInstanceCustomPages(listInstanceCustomPagesParams);

        // all methods should return a Promise
        expectToBePromise(listInstanceCustomPagesResult);

        // assert that create request was called
        expect(createRequestMock).toHaveBeenCalledTimes(1);

        const mockRequestOptions = getOptions(createRequestMock);

        checkUrlAndMethod(mockRequestOptions, '/v1/{crn}/custom_pages', 'GET');
        const expectedAccept = 'application/json';
        const expectedContentType = undefined;
        checkMediaHeaders(createRequestMock, expectedAccept, expectedContentType);
        expect(mockRequestOptions.path.crn).toEqual(customPagesServiceOptions.crn);
      }

      test('should pass the right params to createRequest with enable and disable retries', () => {
        // baseline test
        __listInstanceCustomPagesTest();

        // enable retries and test again
        createRequestMock.mockClear();
        customPagesService.enableRetries();
        __listInstanceCustomPagesTest();

        // disable retries and test again
        createRequestMock.mockClear();
        customPagesService.disableRetries();
        __listInstanceCustomPagesTest();
      });

      test('should prioritize user-given headers', () => {
        // parameters
        const userAccept = 'fake/accept';
        const userContentType = 'fake/contentType';
        const listInstanceCustomPagesParams = {
          headers: {
            Accept: userAccept,
            'Content-Type': userContentType,
          },
        };

        customPagesService.listInstanceCustomPages(listInstanceCustomPagesParams);
        checkMediaHeaders(createRequestMock, userAccept, userContentType);
      });

      test('should not have any problems when no parameters are passed in', () => {
        // invoke the method with no parameters
        customPagesService.listInstanceCustomPages({});
        checkForSuccessfulExecution(createRequestMock);
      });
    });
  });

  describe('getInstanceCustomPage', () => {
    describe('positive tests', () => {
      function __getInstanceCustomPageTest() {
        // Construct the params object for operation getInstanceCustomPage
        const pageIdentifier = 'basic_challenge';
        const getInstanceCustomPageParams = {
          pageIdentifier,
        };

        const getInstanceCustomPageResult = customPagesService.getInstanceCustomPage(getInstanceCustomPageParams);

        // all methods should return a Promise
        expectToBePromise(getInstanceCustomPageResult);

        // assert that create request was called
        expect(createRequestMock).toHaveBeenCalledTimes(1);

        const mockRequestOptions = getOptions(createRequestMock);

        checkUrlAndMethod(mockRequestOptions, '/v1/{crn}/custom_pages/{page_identifier}', 'GET');
        const expectedAccept = 'application/json';
        const expectedContentType = undefined;
        checkMediaHeaders(createRequestMock, expectedAccept, expectedContentType);
        expect(mockRequestOptions.path.crn).toEqual(customPagesServiceOptions.crn);
        expect(mockRequestOptions.path.page_identifier).toEqual(pageIdentifier);
      }

      test('should pass the right params to createRequest with enable and disable retries', () => {
        // baseline test
        __getInstanceCustomPageTest();

        // enable retries and test again
        createRequestMock.mockClear();
        customPagesService.enableRetries();
        __getInstanceCustomPageTest();

        // disable retries and test again
        createRequestMock.mockClear();
        customPagesService.disableRetries();
        __getInstanceCustomPageTest();
      });

      test('should prioritize user-given headers', () => {
        // parameters
        const pageIdentifier = 'basic_challenge';
        const userAccept = 'fake/accept';
        const userContentType = 'fake/contentType';
        const getInstanceCustomPageParams = {
          pageIdentifier,
          headers: {
            Accept: userAccept,
            'Content-Type': userContentType,
          },
        };

        customPagesService.getInstanceCustomPage(getInstanceCustomPageParams);
        checkMediaHeaders(createRequestMock, userAccept, userContentType);
      });
    });

    describe('negative tests', () => {
      test('should enforce required parameters', async () => {
        let err;
        try {
          await customPagesService.getInstanceCustomPage({});
        } catch (e) {
          err = e;
        }

        expect(err.message).toMatch(/Missing required parameters/);
      });

      test('should reject promise when required params are not given', async () => {
        let err;
        try {
          await customPagesService.getInstanceCustomPage();
        } catch (e) {
          err = e;
        }

        expect(err.message).toMatch(/Missing required parameters/);
      });
    });
  });

  describe('updateInstanceCustomPage', () => {
    describe('positive tests', () => {
      function __updateInstanceCustomPageTest() {
        // Construct the params object for operation updateInstanceCustomPage
        const pageIdentifier = 'basic_challenge';
        const url = 'https://www.example.com/basic_challenge_error.html';
        const state = 'customized';
        const updateInstanceCustomPageParams = {
          pageIdentifier,
          url,
          state,
        };

        const updateInstanceCustomPageResult = customPagesService.updateInstanceCustomPage(updateInstanceCustomPageParams);

        // all methods should return a Promise
        expectToBePromise(updateInstanceCustomPageResult);

        // assert that create request was called
        expect(createRequestMock).toHaveBeenCalledTimes(1);

        const mockRequestOptions = getOptions(createRequestMock);

        checkUrlAndMethod(mockRequestOptions, '/v1/{crn}/custom_pages/{page_identifier}', 'PUT');
        const expectedAccept = 'application/json';
        const expectedContentType = 'application/json';
        checkMediaHeaders(createRequestMock, expectedAccept, expectedContentType);
        expect(mockRequestOptions.body.url).toEqual(url);
        expect(mockRequestOptions.body.state).toEqual(state);
        expect(mockRequestOptions.path.crn).toEqual(customPagesServiceOptions.crn);
        expect(mockRequestOptions.path.page_identifier).toEqual(pageIdentifier);
      }

      test('should pass the right params to createRequest with enable and disable retries', () => {
        // baseline test
        __updateInstanceCustomPageTest();

        // enable retries and test again
        createRequestMock.mockClear();
        customPagesService.enableRetries();
        __updateInstanceCustomPageTest();

        // disable retries and test again
        createRequestMock.mockClear();
        customPagesService.disableRetries();
        __updateInstanceCustomPageTest();
      });

      test('should prioritize user-given headers', () => {
        // parameters
        const pageIdentifier = 'basic_challenge';
        const userAccept = 'fake/accept';
        const userContentType = 'fake/contentType';
        const updateInstanceCustomPageParams = {
          pageIdentifier,
          headers: {
            Accept: userAccept,
            'Content-Type': userContentType,
          },
        };

        customPagesService.updateInstanceCustomPage(updateInstanceCustomPageParams);
        checkMediaHeaders(createRequestMock, userAccept, userContentType);
      });
    });

    describe('negative tests', () => {
      test('should enforce required parameters', async () => {
        let err;
        try {
          await customPagesService.updateInstanceCustomPage({});
        } catch (e) {
          err = e;
        }

        expect(err.message).toMatch(/Missing required parameters/);
      });

      test('should reject promise when required params are not given', async () => {
        let err;
        try {
          await customPagesService.updateInstanceCustomPage();
        } catch (e) {
          err = e;
        }

        expect(err.message).toMatch(/Missing required parameters/);
      });
    });
  });

  describe('listZoneCustomPages', () => {
    describe('positive tests', () => {
      function __listZoneCustomPagesTest() {
        // Construct the params object for operation listZoneCustomPages
        const listZoneCustomPagesParams = {};

        const listZoneCustomPagesResult = customPagesService.listZoneCustomPages(listZoneCustomPagesParams);

        // all methods should return a Promise
        expectToBePromise(listZoneCustomPagesResult);

        // assert that create request was called
        expect(createRequestMock).toHaveBeenCalledTimes(1);

        const mockRequestOptions = getOptions(createRequestMock);

        checkUrlAndMethod(mockRequestOptions, '/v1/{crn}/zones/{zone_identifier}/custom_pages', 'GET');
        const expectedAccept = 'application/json';
        const expectedContentType = undefined;
        checkMediaHeaders(createRequestMock, expectedAccept, expectedContentType);
        expect(mockRequestOptions.path.crn).toEqual(customPagesServiceOptions.crn);
        expect(mockRequestOptions.path.zone_identifier).toEqual(customPagesServiceOptions.zoneIdentifier);
      }

      test('should pass the right params to createRequest with enable and disable retries', () => {
        // baseline test
        __listZoneCustomPagesTest();

        // enable retries and test again
        createRequestMock.mockClear();
        customPagesService.enableRetries();
        __listZoneCustomPagesTest();

        // disable retries and test again
        createRequestMock.mockClear();
        customPagesService.disableRetries();
        __listZoneCustomPagesTest();
      });

      test('should prioritize user-given headers', () => {
        // parameters
        const userAccept = 'fake/accept';
        const userContentType = 'fake/contentType';
        const listZoneCustomPagesParams = {
          headers: {
            Accept: userAccept,
            'Content-Type': userContentType,
          },
        };

        customPagesService.listZoneCustomPages(listZoneCustomPagesParams);
        checkMediaHeaders(createRequestMock, userAccept, userContentType);
      });

      test('should not have any problems when no parameters are passed in', () => {
        // invoke the method with no parameters
        customPagesService.listZoneCustomPages({});
        checkForSuccessfulExecution(createRequestMock);
      });
    });
  });

  describe('getZoneCustomPage', () => {
    describe('positive tests', () => {
      function __getZoneCustomPageTest() {
        // Construct the params object for operation getZoneCustomPage
        const pageIdentifier = 'basic_challenge';
        const getZoneCustomPageParams = {
          pageIdentifier,
        };

        const getZoneCustomPageResult = customPagesService.getZoneCustomPage(getZoneCustomPageParams);

        // all methods should return a Promise
        expectToBePromise(getZoneCustomPageResult);

        // assert that create request was called
        expect(createRequestMock).toHaveBeenCalledTimes(1);

        const mockRequestOptions = getOptions(createRequestMock);

        checkUrlAndMethod(mockRequestOptions, '/v1/{crn}/zones/{zone_identifier}/custom_pages/{page_identifier}', 'GET');
        const expectedAccept = 'application/json';
        const expectedContentType = undefined;
        checkMediaHeaders(createRequestMock, expectedAccept, expectedContentType);
        expect(mockRequestOptions.path.crn).toEqual(customPagesServiceOptions.crn);
        expect(mockRequestOptions.path.zone_identifier).toEqual(customPagesServiceOptions.zoneIdentifier);
        expect(mockRequestOptions.path.page_identifier).toEqual(pageIdentifier);
      }

      test('should pass the right params to createRequest with enable and disable retries', () => {
        // baseline test
        __getZoneCustomPageTest();

        // enable retries and test again
        createRequestMock.mockClear();
        customPagesService.enableRetries();
        __getZoneCustomPageTest();

        // disable retries and test again
        createRequestMock.mockClear();
        customPagesService.disableRetries();
        __getZoneCustomPageTest();
      });

      test('should prioritize user-given headers', () => {
        // parameters
        const pageIdentifier = 'basic_challenge';
        const userAccept = 'fake/accept';
        const userContentType = 'fake/contentType';
        const getZoneCustomPageParams = {
          pageIdentifier,
          headers: {
            Accept: userAccept,
            'Content-Type': userContentType,
          },
        };

        customPagesService.getZoneCustomPage(getZoneCustomPageParams);
        checkMediaHeaders(createRequestMock, userAccept, userContentType);
      });
    });

    describe('negative tests', () => {
      test('should enforce required parameters', async () => {
        let err;
        try {
          await customPagesService.getZoneCustomPage({});
        } catch (e) {
          err = e;
        }

        expect(err.message).toMatch(/Missing required parameters/);
      });

      test('should reject promise when required params are not given', async () => {
        let err;
        try {
          await customPagesService.getZoneCustomPage();
        } catch (e) {
          err = e;
        }

        expect(err.message).toMatch(/Missing required parameters/);
      });
    });
  });

  describe('updateZoneCustomPage', () => {
    describe('positive tests', () => {
      function __updateZoneCustomPageTest() {
        // Construct the params object for operation updateZoneCustomPage
        const pageIdentifier = 'basic_challenge';
        const url = 'https://www.example.com/basic_challenge_error.html';
        const state = 'customized';
        const updateZoneCustomPageParams = {
          pageIdentifier,
          url,
          state,
        };

        const updateZoneCustomPageResult = customPagesService.updateZoneCustomPage(updateZoneCustomPageParams);

        // all methods should return a Promise
        expectToBePromise(updateZoneCustomPageResult);

        // assert that create request was called
        expect(createRequestMock).toHaveBeenCalledTimes(1);

        const mockRequestOptions = getOptions(createRequestMock);

        checkUrlAndMethod(mockRequestOptions, '/v1/{crn}/zones/{zone_identifier}/custom_pages/{page_identifier}', 'PUT');
        const expectedAccept = 'application/json';
        const expectedContentType = 'application/json';
        checkMediaHeaders(createRequestMock, expectedAccept, expectedContentType);
        expect(mockRequestOptions.body.url).toEqual(url);
        expect(mockRequestOptions.body.state).toEqual(state);
        expect(mockRequestOptions.path.crn).toEqual(customPagesServiceOptions.crn);
        expect(mockRequestOptions.path.zone_identifier).toEqual(customPagesServiceOptions.zoneIdentifier);
        expect(mockRequestOptions.path.page_identifier).toEqual(pageIdentifier);
      }

      test('should pass the right params to createRequest with enable and disable retries', () => {
        // baseline test
        __updateZoneCustomPageTest();

        // enable retries and test again
        createRequestMock.mockClear();
        customPagesService.enableRetries();
        __updateZoneCustomPageTest();

        // disable retries and test again
        createRequestMock.mockClear();
        customPagesService.disableRetries();
        __updateZoneCustomPageTest();
      });

      test('should prioritize user-given headers', () => {
        // parameters
        const pageIdentifier = 'basic_challenge';
        const userAccept = 'fake/accept';
        const userContentType = 'fake/contentType';
        const updateZoneCustomPageParams = {
          pageIdentifier,
          headers: {
            Accept: userAccept,
            'Content-Type': userContentType,
          },
        };

        customPagesService.updateZoneCustomPage(updateZoneCustomPageParams);
        checkMediaHeaders(createRequestMock, userAccept, userContentType);
      });
    });

    describe('negative tests', () => {
      test('should enforce required parameters', async () => {
        let err;
        try {
          await customPagesService.updateZoneCustomPage({});
        } catch (e) {
          err = e;
        }

        expect(err.message).toMatch(/Missing required parameters/);
      });

      test('should reject promise when required params are not given', async () => {
        let err;
        try {
          await customPagesService.updateZoneCustomPage();
        } catch (e) {
          err = e;
        }

        expect(err.message).toMatch(/Missing required parameters/);
      });
    });
  });
});
