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
const BotAnalyticsV1 = require('../../dist/bot-analytics/v1');

const {
  getOptions,
  checkUrlAndMethod,
  checkMediaHeaders,
  expectToBePromise,
} = require('@ibm-cloud/sdk-test-utilities');

const botAnalyticsServiceOptions = {
  authenticator: new NoAuthAuthenticator(),
  url: 'https://api.cis.cloud.ibm.com',
  crn: 'testString',
  zoneIdentifier: 'testString',
};

const botAnalyticsService = new BotAnalyticsV1(botAnalyticsServiceOptions);

let createRequestMock = null;
function mock_createRequest() {
  if (!createRequestMock) {
    createRequestMock = jest.spyOn(botAnalyticsService, 'createRequest');
    createRequestMock.mockImplementation(() => Promise.resolve());
  }
}

// dont actually construct an authenticator
const getAuthenticatorMock = jest.spyOn(sdkCorePackage, 'getAuthenticatorFromEnvironment');
getAuthenticatorMock.mockImplementation(() => new NoAuthAuthenticator());

// used for the service construction tests
let requiredGlobals;

describe('BotAnalyticsV1', () => {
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
      const testInstance = BotAnalyticsV1.newInstance(requiredGlobals);

      expect(getAuthenticatorMock).toHaveBeenCalled();
      expect(testInstance.baseOptions.authenticator).toBeInstanceOf(NoAuthAuthenticator);
      expect(testInstance.baseOptions.serviceName).toBe(BotAnalyticsV1.DEFAULT_SERVICE_NAME);
      expect(testInstance.baseOptions.serviceUrl).toBe(BotAnalyticsV1.DEFAULT_SERVICE_URL);
      expect(testInstance).toBeInstanceOf(BotAnalyticsV1);
    });

    test('should set serviceName, serviceUrl, and authenticator when provided', () => {
      let options = {
        authenticator: new NoAuthAuthenticator(),
        serviceUrl: 'custom.com',
        serviceName: 'my-service',
      };

      options = Object.assign(options, requiredGlobals);

      const testInstance = BotAnalyticsV1.newInstance(options);

      expect(getAuthenticatorMock).not.toHaveBeenCalled();
      expect(testInstance.baseOptions.authenticator).toBeInstanceOf(NoAuthAuthenticator);
      expect(testInstance.baseOptions.serviceUrl).toBe('custom.com');
      expect(testInstance.baseOptions.serviceName).toBe('my-service');
      expect(testInstance).toBeInstanceOf(BotAnalyticsV1);
    });
  });

  describe('the constructor', () => {
    test('use user-given service url', () => {
      let options = {
        authenticator: new NoAuthAuthenticator(),
        serviceUrl: 'custom.com',
      };

      options = Object.assign(options, requiredGlobals);

      const testInstance = new BotAnalyticsV1(options);

      expect(testInstance.baseOptions.serviceUrl).toBe('custom.com');
    });

    test('use default service url', () => {
      let options = {
        authenticator: new NoAuthAuthenticator(),
      };

      options = Object.assign(options, requiredGlobals);

      const testInstance = new BotAnalyticsV1(options);

      expect(testInstance.baseOptions.serviceUrl).toBe(BotAnalyticsV1.DEFAULT_SERVICE_URL);
    });
  });

  describe('service-level tests', () => {
    describe('positive tests', () => {
      test('construct service with global params', () => {
        const serviceObj = new BotAnalyticsV1(botAnalyticsServiceOptions);
        expect(serviceObj).not.toBeNull();
        expect(serviceObj.crn).toEqual(botAnalyticsServiceOptions.crn);
        expect(serviceObj.zoneIdentifier).toEqual(botAnalyticsServiceOptions.zoneIdentifier);
      });
    });
  });

  describe('getBotScore', () => {
    describe('positive tests', () => {
      function __getBotScoreTest() {
        // Construct the params object for operation getBotScore
        const since = '{"value":"2021-06-10T00:00:00Z","summmary":"Example of since parameter"}';
        const until = '{"value":"2021-06-11T00:00:00Z","summmary":"Example of until parameter"}';
        const getBotScoreParams = {
          since,
          until,
        };

        const getBotScoreResult = botAnalyticsService.getBotScore(getBotScoreParams);

        // all methods should return a Promise
        expectToBePromise(getBotScoreResult);

        // assert that create request was called
        expect(createRequestMock).toHaveBeenCalledTimes(1);

        const mockRequestOptions = getOptions(createRequestMock);

        checkUrlAndMethod(mockRequestOptions, '/v1/{crn}/zones/{zone_identifier}/bot_analytics/score_source', 'GET');
        const expectedAccept = 'application/json';
        const expectedContentType = undefined;
        checkMediaHeaders(createRequestMock, expectedAccept, expectedContentType);
        expect(mockRequestOptions.qs.since).toEqual(since);
        expect(mockRequestOptions.qs.until).toEqual(until);
        expect(mockRequestOptions.path.crn).toEqual(botAnalyticsServiceOptions.crn);
        expect(mockRequestOptions.path.zone_identifier).toEqual(botAnalyticsServiceOptions.zoneIdentifier);
      }

      test('should pass the right params to createRequest with enable and disable retries', () => {
        // baseline test
        __getBotScoreTest();

        // enable retries and test again
        createRequestMock.mockClear();
        botAnalyticsService.enableRetries();
        __getBotScoreTest();

        // disable retries and test again
        createRequestMock.mockClear();
        botAnalyticsService.disableRetries();
        __getBotScoreTest();
      });

      test('should prioritize user-given headers', () => {
        // parameters
        const since = '{"value":"2021-06-10T00:00:00Z","summmary":"Example of since parameter"}';
        const until = '{"value":"2021-06-11T00:00:00Z","summmary":"Example of until parameter"}';
        const userAccept = 'fake/accept';
        const userContentType = 'fake/contentType';
        const getBotScoreParams = {
          since,
          until,
          headers: {
            Accept: userAccept,
            'Content-Type': userContentType,
          },
        };

        botAnalyticsService.getBotScore(getBotScoreParams);
        checkMediaHeaders(createRequestMock, userAccept, userContentType);
      });
    });

    describe('negative tests', () => {
      test('should enforce required parameters', async () => {
        let err;
        try {
          await botAnalyticsService.getBotScore({});
        } catch (e) {
          err = e;
        }

        expect(err.message).toMatch(/Missing required parameters/);
      });

      test('should reject promise when required params are not given', async () => {
        let err;
        try {
          await botAnalyticsService.getBotScore();
        } catch (e) {
          err = e;
        }

        expect(err.message).toMatch(/Missing required parameters/);
      });
    });
  });

  describe('getBotTimeseries', () => {
    describe('positive tests', () => {
      function __getBotTimeseriesTest() {
        // Construct the params object for operation getBotTimeseries
        const since = '{"value":"2021-06-10T00:00:00Z","summmary":"Example of since parameter"}';
        const until = '{"value":"2021-06-11T00:00:00Z","summmary":"Example of until parameter"}';
        const getBotTimeseriesParams = {
          since,
          until,
        };

        const getBotTimeseriesResult = botAnalyticsService.getBotTimeseries(getBotTimeseriesParams);

        // all methods should return a Promise
        expectToBePromise(getBotTimeseriesResult);

        // assert that create request was called
        expect(createRequestMock).toHaveBeenCalledTimes(1);

        const mockRequestOptions = getOptions(createRequestMock);

        checkUrlAndMethod(mockRequestOptions, '/v1/{crn}/zones/{zone_identifier}/bot_analytics/timeseries', 'GET');
        const expectedAccept = 'application/json';
        const expectedContentType = undefined;
        checkMediaHeaders(createRequestMock, expectedAccept, expectedContentType);
        expect(mockRequestOptions.qs.since).toEqual(since);
        expect(mockRequestOptions.qs.until).toEqual(until);
        expect(mockRequestOptions.path.crn).toEqual(botAnalyticsServiceOptions.crn);
        expect(mockRequestOptions.path.zone_identifier).toEqual(botAnalyticsServiceOptions.zoneIdentifier);
      }

      test('should pass the right params to createRequest with enable and disable retries', () => {
        // baseline test
        __getBotTimeseriesTest();

        // enable retries and test again
        createRequestMock.mockClear();
        botAnalyticsService.enableRetries();
        __getBotTimeseriesTest();

        // disable retries and test again
        createRequestMock.mockClear();
        botAnalyticsService.disableRetries();
        __getBotTimeseriesTest();
      });

      test('should prioritize user-given headers', () => {
        // parameters
        const since = '{"value":"2021-06-10T00:00:00Z","summmary":"Example of since parameter"}';
        const until = '{"value":"2021-06-11T00:00:00Z","summmary":"Example of until parameter"}';
        const userAccept = 'fake/accept';
        const userContentType = 'fake/contentType';
        const getBotTimeseriesParams = {
          since,
          until,
          headers: {
            Accept: userAccept,
            'Content-Type': userContentType,
          },
        };

        botAnalyticsService.getBotTimeseries(getBotTimeseriesParams);
        checkMediaHeaders(createRequestMock, userAccept, userContentType);
      });
    });

    describe('negative tests', () => {
      test('should enforce required parameters', async () => {
        let err;
        try {
          await botAnalyticsService.getBotTimeseries({});
        } catch (e) {
          err = e;
        }

        expect(err.message).toMatch(/Missing required parameters/);
      });

      test('should reject promise when required params are not given', async () => {
        let err;
        try {
          await botAnalyticsService.getBotTimeseries();
        } catch (e) {
          err = e;
        }

        expect(err.message).toMatch(/Missing required parameters/);
      });
    });
  });

  describe('getBotTopns', () => {
    describe('positive tests', () => {
      function __getBotTopnsTest() {
        // Construct the params object for operation getBotTopns
        const since = '{"value":"2021-06-10T00:00:00Z","summmary":"Example of since parameter"}';
        const until = '{"value":"2021-06-11T00:00:00Z","summmary":"Example of until parameter"}';
        const getBotTopnsParams = {
          since,
          until,
        };

        const getBotTopnsResult = botAnalyticsService.getBotTopns(getBotTopnsParams);

        // all methods should return a Promise
        expectToBePromise(getBotTopnsResult);

        // assert that create request was called
        expect(createRequestMock).toHaveBeenCalledTimes(1);

        const mockRequestOptions = getOptions(createRequestMock);

        checkUrlAndMethod(mockRequestOptions, '/v1/{crn}/zones/{zone_identifier}/bot_analytics/top_ns', 'GET');
        const expectedAccept = 'application/json';
        const expectedContentType = undefined;
        checkMediaHeaders(createRequestMock, expectedAccept, expectedContentType);
        expect(mockRequestOptions.qs.since).toEqual(since);
        expect(mockRequestOptions.qs.until).toEqual(until);
        expect(mockRequestOptions.path.crn).toEqual(botAnalyticsServiceOptions.crn);
        expect(mockRequestOptions.path.zone_identifier).toEqual(botAnalyticsServiceOptions.zoneIdentifier);
      }

      test('should pass the right params to createRequest with enable and disable retries', () => {
        // baseline test
        __getBotTopnsTest();

        // enable retries and test again
        createRequestMock.mockClear();
        botAnalyticsService.enableRetries();
        __getBotTopnsTest();

        // disable retries and test again
        createRequestMock.mockClear();
        botAnalyticsService.disableRetries();
        __getBotTopnsTest();
      });

      test('should prioritize user-given headers', () => {
        // parameters
        const since = '{"value":"2021-06-10T00:00:00Z","summmary":"Example of since parameter"}';
        const until = '{"value":"2021-06-11T00:00:00Z","summmary":"Example of until parameter"}';
        const userAccept = 'fake/accept';
        const userContentType = 'fake/contentType';
        const getBotTopnsParams = {
          since,
          until,
          headers: {
            Accept: userAccept,
            'Content-Type': userContentType,
          },
        };

        botAnalyticsService.getBotTopns(getBotTopnsParams);
        checkMediaHeaders(createRequestMock, userAccept, userContentType);
      });
    });

    describe('negative tests', () => {
      test('should enforce required parameters', async () => {
        let err;
        try {
          await botAnalyticsService.getBotTopns({});
        } catch (e) {
          err = e;
        }

        expect(err.message).toMatch(/Missing required parameters/);
      });

      test('should reject promise when required params are not given', async () => {
        let err;
        try {
          await botAnalyticsService.getBotTopns();
        } catch (e) {
          err = e;
        }

        expect(err.message).toMatch(/Missing required parameters/);
      });
    });
  });
});
