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
const RoutingV1 = require('../../dist/routing/v1');

const {
  getOptions,
  checkUrlAndMethod,
  checkMediaHeaders,
  expectToBePromise,
  checkForSuccessfulExecution,
} = require('@ibm-cloud/sdk-test-utilities');

const routingServiceOptions = {
  authenticator: new NoAuthAuthenticator(),
  url: 'https://api.cis.cloud.ibm.com',
  crn: 'testString',
  zoneIdentifier: 'testString',
};

const routingService = new RoutingV1(routingServiceOptions);

let createRequestMock = null;
function mock_createRequest() {
  if (!createRequestMock) {
    createRequestMock = jest.spyOn(routingService, 'createRequest');
    createRequestMock.mockImplementation(() => Promise.resolve());
  }
}

// dont actually construct an authenticator
const getAuthenticatorMock = jest.spyOn(sdkCorePackage, 'getAuthenticatorFromEnvironment');
getAuthenticatorMock.mockImplementation(() => new NoAuthAuthenticator());

// used for the service construction tests
let requiredGlobals;

describe('RoutingV1', () => {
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
      const testInstance = RoutingV1.newInstance(requiredGlobals);

      expect(getAuthenticatorMock).toHaveBeenCalled();
      expect(testInstance.baseOptions.authenticator).toBeInstanceOf(NoAuthAuthenticator);
      expect(testInstance.baseOptions.serviceName).toBe(RoutingV1.DEFAULT_SERVICE_NAME);
      expect(testInstance.baseOptions.serviceUrl).toBe(RoutingV1.DEFAULT_SERVICE_URL);
      expect(testInstance).toBeInstanceOf(RoutingV1);
    });

    test('should set serviceName, serviceUrl, and authenticator when provided', () => {
      let options = {
        authenticator: new NoAuthAuthenticator(),
        serviceUrl: 'custom.com',
        serviceName: 'my-service',
      };

      options = Object.assign(options, requiredGlobals);

      const testInstance = RoutingV1.newInstance(options);

      expect(getAuthenticatorMock).not.toHaveBeenCalled();
      expect(testInstance.baseOptions.authenticator).toBeInstanceOf(NoAuthAuthenticator);
      expect(testInstance.baseOptions.serviceUrl).toBe('custom.com');
      expect(testInstance.baseOptions.serviceName).toBe('my-service');
      expect(testInstance).toBeInstanceOf(RoutingV1);
    });
  });

  describe('the constructor', () => {
    test('use user-given service url', () => {
      let options = {
        authenticator: new NoAuthAuthenticator(),
        serviceUrl: 'custom.com',
      };

      options = Object.assign(options, requiredGlobals);

      const testInstance = new RoutingV1(options);

      expect(testInstance.baseOptions.serviceUrl).toBe('custom.com');
    });

    test('use default service url', () => {
      let options = {
        authenticator: new NoAuthAuthenticator(),
      };

      options = Object.assign(options, requiredGlobals);

      const testInstance = new RoutingV1(options);

      expect(testInstance.baseOptions.serviceUrl).toBe(RoutingV1.DEFAULT_SERVICE_URL);
    });
  });

  describe('service-level tests', () => {
    describe('positive tests', () => {
      test('construct service with global params', () => {
        const serviceObj = new RoutingV1(routingServiceOptions);
        expect(serviceObj).not.toBeNull();
        expect(serviceObj.crn).toEqual(routingServiceOptions.crn);
        expect(serviceObj.zoneIdentifier).toEqual(routingServiceOptions.zoneIdentifier);
      });
    });
  });

  describe('getSmartRouting', () => {
    describe('positive tests', () => {
      function __getSmartRoutingTest() {
        // Construct the params object for operation getSmartRouting
        const getSmartRoutingParams = {};

        const getSmartRoutingResult = routingService.getSmartRouting(getSmartRoutingParams);

        // all methods should return a Promise
        expectToBePromise(getSmartRoutingResult);

        // assert that create request was called
        expect(createRequestMock).toHaveBeenCalledTimes(1);

        const mockRequestOptions = getOptions(createRequestMock);

        checkUrlAndMethod(mockRequestOptions, '/v1/{crn}/zones/{zone_identifier}/routing/smart_routing', 'GET');
        const expectedAccept = 'application/json';
        const expectedContentType = undefined;
        checkMediaHeaders(createRequestMock, expectedAccept, expectedContentType);
        expect(mockRequestOptions.path.crn).toEqual(routingServiceOptions.crn);
        expect(mockRequestOptions.path.zone_identifier).toEqual(routingServiceOptions.zoneIdentifier);
      }

      test('should pass the right params to createRequest with enable and disable retries', () => {
        // baseline test
        __getSmartRoutingTest();

        // enable retries and test again
        createRequestMock.mockClear();
        routingService.enableRetries();
        __getSmartRoutingTest();

        // disable retries and test again
        createRequestMock.mockClear();
        routingService.disableRetries();
        __getSmartRoutingTest();
      });

      test('should prioritize user-given headers', () => {
        // parameters
        const userAccept = 'fake/accept';
        const userContentType = 'fake/contentType';
        const getSmartRoutingParams = {
          headers: {
            Accept: userAccept,
            'Content-Type': userContentType,
          },
        };

        routingService.getSmartRouting(getSmartRoutingParams);
        checkMediaHeaders(createRequestMock, userAccept, userContentType);
      });

      test('should not have any problems when no parameters are passed in', () => {
        // invoke the method with no parameters
        routingService.getSmartRouting({});
        checkForSuccessfulExecution(createRequestMock);
      });
    });
  });

  describe('updateSmartRouting', () => {
    describe('positive tests', () => {
      function __updateSmartRoutingTest() {
        // Construct the params object for operation updateSmartRouting
        const value = 'off';
        const updateSmartRoutingParams = {
          value,
        };

        const updateSmartRoutingResult = routingService.updateSmartRouting(updateSmartRoutingParams);

        // all methods should return a Promise
        expectToBePromise(updateSmartRoutingResult);

        // assert that create request was called
        expect(createRequestMock).toHaveBeenCalledTimes(1);

        const mockRequestOptions = getOptions(createRequestMock);

        checkUrlAndMethod(mockRequestOptions, '/v1/{crn}/zones/{zone_identifier}/routing/smart_routing', 'PATCH');
        const expectedAccept = 'application/json';
        const expectedContentType = 'application/json';
        checkMediaHeaders(createRequestMock, expectedAccept, expectedContentType);
        expect(mockRequestOptions.body.value).toEqual(value);
        expect(mockRequestOptions.path.crn).toEqual(routingServiceOptions.crn);
        expect(mockRequestOptions.path.zone_identifier).toEqual(routingServiceOptions.zoneIdentifier);
      }

      test('should pass the right params to createRequest with enable and disable retries', () => {
        // baseline test
        __updateSmartRoutingTest();

        // enable retries and test again
        createRequestMock.mockClear();
        routingService.enableRetries();
        __updateSmartRoutingTest();

        // disable retries and test again
        createRequestMock.mockClear();
        routingService.disableRetries();
        __updateSmartRoutingTest();
      });

      test('should prioritize user-given headers', () => {
        // parameters
        const userAccept = 'fake/accept';
        const userContentType = 'fake/contentType';
        const updateSmartRoutingParams = {
          headers: {
            Accept: userAccept,
            'Content-Type': userContentType,
          },
        };

        routingService.updateSmartRouting(updateSmartRoutingParams);
        checkMediaHeaders(createRequestMock, userAccept, userContentType);
      });

      test('should not have any problems when no parameters are passed in', () => {
        // invoke the method with no parameters
        routingService.updateSmartRouting({});
        checkForSuccessfulExecution(createRequestMock);
      });
    });
  });

  describe('getRoutingTieredCaching', () => {
    describe('positive tests', () => {
      function __getRoutingTieredCachingTest() {
        // Construct the params object for operation getRoutingTieredCaching
        const getRoutingTieredCachingParams = {};

        const getRoutingTieredCachingResult = routingService.getRoutingTieredCaching(getRoutingTieredCachingParams);

        // all methods should return a Promise
        expectToBePromise(getRoutingTieredCachingResult);

        // assert that create request was called
        expect(createRequestMock).toHaveBeenCalledTimes(1);

        const mockRequestOptions = getOptions(createRequestMock);

        checkUrlAndMethod(mockRequestOptions, '/v1/{crn}/zones/{zone_identifier}/routing/tiered_caching', 'GET');
        const expectedAccept = 'application/json';
        const expectedContentType = undefined;
        checkMediaHeaders(createRequestMock, expectedAccept, expectedContentType);
        expect(mockRequestOptions.path.crn).toEqual(routingServiceOptions.crn);
        expect(mockRequestOptions.path.zone_identifier).toEqual(routingServiceOptions.zoneIdentifier);
      }

      test('should pass the right params to createRequest with enable and disable retries', () => {
        // baseline test
        __getRoutingTieredCachingTest();

        // enable retries and test again
        createRequestMock.mockClear();
        routingService.enableRetries();
        __getRoutingTieredCachingTest();

        // disable retries and test again
        createRequestMock.mockClear();
        routingService.disableRetries();
        __getRoutingTieredCachingTest();
      });

      test('should prioritize user-given headers', () => {
        // parameters
        const userAccept = 'fake/accept';
        const userContentType = 'fake/contentType';
        const getRoutingTieredCachingParams = {
          headers: {
            Accept: userAccept,
            'Content-Type': userContentType,
          },
        };

        routingService.getRoutingTieredCaching(getRoutingTieredCachingParams);
        checkMediaHeaders(createRequestMock, userAccept, userContentType);
      });

      test('should not have any problems when no parameters are passed in', () => {
        // invoke the method with no parameters
        routingService.getRoutingTieredCaching({});
        checkForSuccessfulExecution(createRequestMock);
      });
    });
  });

  describe('updateRoutingTieredCaching', () => {
    describe('positive tests', () => {
      function __updateRoutingTieredCachingTest() {
        // Construct the params object for operation updateRoutingTieredCaching
        const value = 'on';
        const updateRoutingTieredCachingParams = {
          value,
        };

        const updateRoutingTieredCachingResult = routingService.updateRoutingTieredCaching(updateRoutingTieredCachingParams);

        // all methods should return a Promise
        expectToBePromise(updateRoutingTieredCachingResult);

        // assert that create request was called
        expect(createRequestMock).toHaveBeenCalledTimes(1);

        const mockRequestOptions = getOptions(createRequestMock);

        checkUrlAndMethod(mockRequestOptions, '/v1/{crn}/zones/{zone_identifier}/routing/tiered_caching', 'PATCH');
        const expectedAccept = 'application/json';
        const expectedContentType = 'application/json';
        checkMediaHeaders(createRequestMock, expectedAccept, expectedContentType);
        expect(mockRequestOptions.body.value).toEqual(value);
        expect(mockRequestOptions.path.crn).toEqual(routingServiceOptions.crn);
        expect(mockRequestOptions.path.zone_identifier).toEqual(routingServiceOptions.zoneIdentifier);
      }

      test('should pass the right params to createRequest with enable and disable retries', () => {
        // baseline test
        __updateRoutingTieredCachingTest();

        // enable retries and test again
        createRequestMock.mockClear();
        routingService.enableRetries();
        __updateRoutingTieredCachingTest();

        // disable retries and test again
        createRequestMock.mockClear();
        routingService.disableRetries();
        __updateRoutingTieredCachingTest();
      });

      test('should prioritize user-given headers', () => {
        // parameters
        const userAccept = 'fake/accept';
        const userContentType = 'fake/contentType';
        const updateRoutingTieredCachingParams = {
          headers: {
            Accept: userAccept,
            'Content-Type': userContentType,
          },
        };

        routingService.updateRoutingTieredCaching(updateRoutingTieredCachingParams);
        checkMediaHeaders(createRequestMock, userAccept, userContentType);
      });

      test('should not have any problems when no parameters are passed in', () => {
        // invoke the method with no parameters
        routingService.updateRoutingTieredCaching({});
        checkForSuccessfulExecution(createRequestMock);
      });
    });
  });

  describe('getRoutingLatency', () => {
    describe('positive tests', () => {
      function __getRoutingLatencyTest() {
        // Construct the params object for operation getRoutingLatency
        const bins = 50;
        const getRoutingLatencyParams = {
          bins,
        };

        const getRoutingLatencyResult = routingService.getRoutingLatency(getRoutingLatencyParams);

        // all methods should return a Promise
        expectToBePromise(getRoutingLatencyResult);

        // assert that create request was called
        expect(createRequestMock).toHaveBeenCalledTimes(1);

        const mockRequestOptions = getOptions(createRequestMock);

        checkUrlAndMethod(mockRequestOptions, '/v1/{crn}/zones/{zone_identifier}/routing/latency', 'GET');
        const expectedAccept = 'application/json';
        const expectedContentType = undefined;
        checkMediaHeaders(createRequestMock, expectedAccept, expectedContentType);
        expect(mockRequestOptions.qs.bins).toEqual(bins);
        expect(mockRequestOptions.path.crn).toEqual(routingServiceOptions.crn);
        expect(mockRequestOptions.path.zone_identifier).toEqual(routingServiceOptions.zoneIdentifier);
      }

      test('should pass the right params to createRequest with enable and disable retries', () => {
        // baseline test
        __getRoutingLatencyTest();

        // enable retries and test again
        createRequestMock.mockClear();
        routingService.enableRetries();
        __getRoutingLatencyTest();

        // disable retries and test again
        createRequestMock.mockClear();
        routingService.disableRetries();
        __getRoutingLatencyTest();
      });

      test('should prioritize user-given headers', () => {
        // parameters
        const userAccept = 'fake/accept';
        const userContentType = 'fake/contentType';
        const getRoutingLatencyParams = {
          headers: {
            Accept: userAccept,
            'Content-Type': userContentType,
          },
        };

        routingService.getRoutingLatency(getRoutingLatencyParams);
        checkMediaHeaders(createRequestMock, userAccept, userContentType);
      });

      test('should not have any problems when no parameters are passed in', () => {
        // invoke the method with no parameters
        routingService.getRoutingLatency({});
        checkForSuccessfulExecution(createRequestMock);
      });
    });
  });

  describe('getRoutingLatencyColos', () => {
    describe('positive tests', () => {
      function __getRoutingLatencyColosTest() {
        // Construct the params object for operation getRoutingLatencyColos
        const getRoutingLatencyColosParams = {};

        const getRoutingLatencyColosResult = routingService.getRoutingLatencyColos(getRoutingLatencyColosParams);

        // all methods should return a Promise
        expectToBePromise(getRoutingLatencyColosResult);

        // assert that create request was called
        expect(createRequestMock).toHaveBeenCalledTimes(1);

        const mockRequestOptions = getOptions(createRequestMock);

        checkUrlAndMethod(mockRequestOptions, '/v1/{crn}/zones/{zone_identifier}/routing/latency/colos', 'GET');
        const expectedAccept = 'application/json';
        const expectedContentType = undefined;
        checkMediaHeaders(createRequestMock, expectedAccept, expectedContentType);
        expect(mockRequestOptions.path.crn).toEqual(routingServiceOptions.crn);
        expect(mockRequestOptions.path.zone_identifier).toEqual(routingServiceOptions.zoneIdentifier);
      }

      test('should pass the right params to createRequest with enable and disable retries', () => {
        // baseline test
        __getRoutingLatencyColosTest();

        // enable retries and test again
        createRequestMock.mockClear();
        routingService.enableRetries();
        __getRoutingLatencyColosTest();

        // disable retries and test again
        createRequestMock.mockClear();
        routingService.disableRetries();
        __getRoutingLatencyColosTest();
      });

      test('should prioritize user-given headers', () => {
        // parameters
        const userAccept = 'fake/accept';
        const userContentType = 'fake/contentType';
        const getRoutingLatencyColosParams = {
          headers: {
            Accept: userAccept,
            'Content-Type': userContentType,
          },
        };

        routingService.getRoutingLatencyColos(getRoutingLatencyColosParams);
        checkMediaHeaders(createRequestMock, userAccept, userContentType);
      });

      test('should not have any problems when no parameters are passed in', () => {
        // invoke the method with no parameters
        routingService.getRoutingLatencyColos({});
        checkForSuccessfulExecution(createRequestMock);
      });
    });
  });
});
