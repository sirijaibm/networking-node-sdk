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
const BotManagementV1 = require('../../dist/bot-management/v1');

const {
  getOptions,
  checkUrlAndMethod,
  checkMediaHeaders,
  expectToBePromise,
  checkForSuccessfulExecution,
} = require('@ibm-cloud/sdk-test-utilities');

const botManagementServiceOptions = {
  authenticator: new NoAuthAuthenticator(),
  url: 'https://api.cis.cloud.ibm.com',
  crn: 'testString',
  zoneIdentifier: 'testString',
};

const botManagementService = new BotManagementV1(botManagementServiceOptions);

let createRequestMock = null;
function mock_createRequest() {
  if (!createRequestMock) {
    createRequestMock = jest.spyOn(botManagementService, 'createRequest');
    createRequestMock.mockImplementation(() => Promise.resolve());
  }
}

// dont actually construct an authenticator
const getAuthenticatorMock = jest.spyOn(sdkCorePackage, 'getAuthenticatorFromEnvironment');
getAuthenticatorMock.mockImplementation(() => new NoAuthAuthenticator());

// used for the service construction tests
let requiredGlobals;

describe('BotManagementV1', () => {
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
      const testInstance = BotManagementV1.newInstance(requiredGlobals);

      expect(getAuthenticatorMock).toHaveBeenCalled();
      expect(testInstance.baseOptions.authenticator).toBeInstanceOf(NoAuthAuthenticator);
      expect(testInstance.baseOptions.serviceName).toBe(BotManagementV1.DEFAULT_SERVICE_NAME);
      expect(testInstance.baseOptions.serviceUrl).toBe(BotManagementV1.DEFAULT_SERVICE_URL);
      expect(testInstance).toBeInstanceOf(BotManagementV1);
    });

    test('should set serviceName, serviceUrl, and authenticator when provided', () => {
      let options = {
        authenticator: new NoAuthAuthenticator(),
        serviceUrl: 'custom.com',
        serviceName: 'my-service',
      };

      options = Object.assign(options, requiredGlobals);

      const testInstance = BotManagementV1.newInstance(options);

      expect(getAuthenticatorMock).not.toHaveBeenCalled();
      expect(testInstance.baseOptions.authenticator).toBeInstanceOf(NoAuthAuthenticator);
      expect(testInstance.baseOptions.serviceUrl).toBe('custom.com');
      expect(testInstance.baseOptions.serviceName).toBe('my-service');
      expect(testInstance).toBeInstanceOf(BotManagementV1);
    });
  });

  describe('the constructor', () => {
    test('use user-given service url', () => {
      let options = {
        authenticator: new NoAuthAuthenticator(),
        serviceUrl: 'custom.com',
      };

      options = Object.assign(options, requiredGlobals);

      const testInstance = new BotManagementV1(options);

      expect(testInstance.baseOptions.serviceUrl).toBe('custom.com');
    });

    test('use default service url', () => {
      let options = {
        authenticator: new NoAuthAuthenticator(),
      };

      options = Object.assign(options, requiredGlobals);

      const testInstance = new BotManagementV1(options);

      expect(testInstance.baseOptions.serviceUrl).toBe(BotManagementV1.DEFAULT_SERVICE_URL);
    });
  });

  describe('service-level tests', () => {
    describe('positive tests', () => {
      test('construct service with global params', () => {
        const serviceObj = new BotManagementV1(botManagementServiceOptions);
        expect(serviceObj).not.toBeNull();
        expect(serviceObj.crn).toEqual(botManagementServiceOptions.crn);
        expect(serviceObj.zoneIdentifier).toEqual(botManagementServiceOptions.zoneIdentifier);
      });
    });
  });

  describe('getBotManagement', () => {
    describe('positive tests', () => {
      function __getBotManagementTest() {
        // Construct the params object for operation getBotManagement
        const getBotManagementParams = {};

        const getBotManagementResult = botManagementService.getBotManagement(getBotManagementParams);

        // all methods should return a Promise
        expectToBePromise(getBotManagementResult);

        // assert that create request was called
        expect(createRequestMock).toHaveBeenCalledTimes(1);

        const mockRequestOptions = getOptions(createRequestMock);

        checkUrlAndMethod(mockRequestOptions, '/v1/{crn}/zones/{zone_identifier}/bot_management', 'GET');
        const expectedAccept = 'application/json';
        const expectedContentType = undefined;
        checkMediaHeaders(createRequestMock, expectedAccept, expectedContentType);
        expect(mockRequestOptions.path.crn).toEqual(botManagementServiceOptions.crn);
        expect(mockRequestOptions.path.zone_identifier).toEqual(botManagementServiceOptions.zoneIdentifier);
      }

      test('should pass the right params to createRequest with enable and disable retries', () => {
        // baseline test
        __getBotManagementTest();

        // enable retries and test again
        createRequestMock.mockClear();
        botManagementService.enableRetries();
        __getBotManagementTest();

        // disable retries and test again
        createRequestMock.mockClear();
        botManagementService.disableRetries();
        __getBotManagementTest();
      });

      test('should prioritize user-given headers', () => {
        // parameters
        const userAccept = 'fake/accept';
        const userContentType = 'fake/contentType';
        const getBotManagementParams = {
          headers: {
            Accept: userAccept,
            'Content-Type': userContentType,
          },
        };

        botManagementService.getBotManagement(getBotManagementParams);
        checkMediaHeaders(createRequestMock, userAccept, userContentType);
      });

      test('should not have any problems when no parameters are passed in', () => {
        // invoke the method with no parameters
        botManagementService.getBotManagement({});
        checkForSuccessfulExecution(createRequestMock);
      });
    });
  });

  describe('updateBotManagement', () => {
    describe('positive tests', () => {
      function __updateBotManagementTest() {
        // Construct the params object for operation updateBotManagement
        const fightMode = false;
        const sessionScore = false;
        const enableJs = false;
        const authIdLogging = false;
        const useLatestModel = false;
        const updateBotManagementParams = {
          fightMode,
          sessionScore,
          enableJs,
          authIdLogging,
          useLatestModel,
        };

        const updateBotManagementResult = botManagementService.updateBotManagement(updateBotManagementParams);

        // all methods should return a Promise
        expectToBePromise(updateBotManagementResult);

        // assert that create request was called
        expect(createRequestMock).toHaveBeenCalledTimes(1);

        const mockRequestOptions = getOptions(createRequestMock);

        checkUrlAndMethod(mockRequestOptions, '/v1/{crn}/zones/{zone_identifier}/bot_management', 'PUT');
        const expectedAccept = 'application/json';
        const expectedContentType = 'application/json';
        checkMediaHeaders(createRequestMock, expectedAccept, expectedContentType);
        expect(mockRequestOptions.body.fight_mode).toEqual(fightMode);
        expect(mockRequestOptions.body.session_score).toEqual(sessionScore);
        expect(mockRequestOptions.body.enable_js).toEqual(enableJs);
        expect(mockRequestOptions.body.auth_id_logging).toEqual(authIdLogging);
        expect(mockRequestOptions.body.use_latest_model).toEqual(useLatestModel);
        expect(mockRequestOptions.path.crn).toEqual(botManagementServiceOptions.crn);
        expect(mockRequestOptions.path.zone_identifier).toEqual(botManagementServiceOptions.zoneIdentifier);
      }

      test('should pass the right params to createRequest with enable and disable retries', () => {
        // baseline test
        __updateBotManagementTest();

        // enable retries and test again
        createRequestMock.mockClear();
        botManagementService.enableRetries();
        __updateBotManagementTest();

        // disable retries and test again
        createRequestMock.mockClear();
        botManagementService.disableRetries();
        __updateBotManagementTest();
      });

      test('should prioritize user-given headers', () => {
        // parameters
        const userAccept = 'fake/accept';
        const userContentType = 'fake/contentType';
        const updateBotManagementParams = {
          headers: {
            Accept: userAccept,
            'Content-Type': userContentType,
          },
        };

        botManagementService.updateBotManagement(updateBotManagementParams);
        checkMediaHeaders(createRequestMock, userAccept, userContentType);
      });

      test('should not have any problems when no parameters are passed in', () => {
        // invoke the method with no parameters
        botManagementService.updateBotManagement({});
        checkForSuccessfulExecution(createRequestMock);
      });
    });
  });
});
