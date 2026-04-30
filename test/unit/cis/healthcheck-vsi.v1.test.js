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
const HealthcheckVsiV1 = require('../../dist/healthcheck-vsi/v1');

const {
  getOptions,
  checkUrlAndMethod,
  checkMediaHeaders,
  expectToBePromise,
  checkUserHeader,
} = require('@ibm-cloud/sdk-test-utilities');

const healthcheckVsiServiceOptions = {
  authenticator: new NoAuthAuthenticator(),
  url: 'https://admin.dns-svcs.cloud.ibm.com/internal/v1',
};

const healthcheckVsiService = new HealthcheckVsiV1(healthcheckVsiServiceOptions);

let createRequestMock = null;
function mock_createRequest() {
  if (!createRequestMock) {
    createRequestMock = jest.spyOn(healthcheckVsiService, 'createRequest');
    createRequestMock.mockImplementation(() => Promise.resolve());
  }
}

// dont actually construct an authenticator
const getAuthenticatorMock = jest.spyOn(sdkCorePackage, 'getAuthenticatorFromEnvironment');
getAuthenticatorMock.mockImplementation(() => new NoAuthAuthenticator());

describe('HealthcheckVsiV1', () => {
  beforeEach(() => {
    mock_createRequest();
  });

  afterEach(() => {
    if (createRequestMock) {
      createRequestMock.mockClear();
    }
    getAuthenticatorMock.mockClear();
  });

  describe('the newInstance method', () => {
    test('should use defaults when options not provided', () => {
      const testInstance = HealthcheckVsiV1.newInstance();

      expect(getAuthenticatorMock).toHaveBeenCalled();
      expect(testInstance.baseOptions.authenticator).toBeInstanceOf(NoAuthAuthenticator);
      expect(testInstance.baseOptions.serviceName).toBe(HealthcheckVsiV1.DEFAULT_SERVICE_NAME);
      expect(testInstance.baseOptions.serviceUrl).toBe(HealthcheckVsiV1.DEFAULT_SERVICE_URL);
      expect(testInstance).toBeInstanceOf(HealthcheckVsiV1);
    });

    test('should set serviceName, serviceUrl, and authenticator when provided', () => {
      const options = {
        authenticator: new NoAuthAuthenticator(),
        serviceUrl: 'custom.com',
        serviceName: 'my-service',
      };

      const testInstance = HealthcheckVsiV1.newInstance(options);

      expect(getAuthenticatorMock).not.toHaveBeenCalled();
      expect(testInstance.baseOptions.authenticator).toBeInstanceOf(NoAuthAuthenticator);
      expect(testInstance.baseOptions.serviceUrl).toBe('custom.com');
      expect(testInstance.baseOptions.serviceName).toBe('my-service');
      expect(testInstance).toBeInstanceOf(HealthcheckVsiV1);
    });
  });

  describe('the constructor', () => {
    test('use user-given service url', () => {
      const options = {
        authenticator: new NoAuthAuthenticator(),
        serviceUrl: 'custom.com',
      };

      const testInstance = new HealthcheckVsiV1(options);

      expect(testInstance.baseOptions.serviceUrl).toBe('custom.com');
    });

    test('use default service url', () => {
      const options = {
        authenticator: new NoAuthAuthenticator(),
      };

      const testInstance = new HealthcheckVsiV1(options);

      expect(testInstance.baseOptions.serviceUrl).toBe(HealthcheckVsiV1.DEFAULT_SERVICE_URL);
    });
  });

  describe('editHealtcheckVsi', () => {
    describe('positive tests', () => {
      // Request models needed by this operation.

      // CustomNetwork
      const customNetworkModel = {
        vpc: 'crn:v1:bluemix:public:is:us-south:a/bcf1865e99742d38d2d5fc3fb80a5496::vpc:r0006-6e6cc326-04d1-4c99-a289-efb3ae4193d6',
        id: '6e6cc326-04d1-4c99-a289-efb3ae4193d6',
        ipv4_cidr_block: '10.10.1.1/24',
        ipv4_address: '10.10.1.1',
      };

      function __editHealtcheckVsiTest() {
        // Construct the params object for operation editHealtcheckVsi
        const vsiDocId = 'testString';
        const vsiId = '1407a753-a93f-4bb0-9784-bcfc269ee1b3';
        const state = 'PROVISIONING';
        const managementAddress = '10.10.1.1';
        const managementSubnet = '1407a753-a93f-4bb0-9784-bcfc269ee1b3';
        const name = 'healthcheck-vsi-us-south-0001';
        const loginCredentials = 'credential';
        const region = 'us-south';
        const az = 'us-south-1';
        const customerNetworks = [customNetworkModel];
        const performanceProfile = 'bx2-2x8';
        const xCorrelationId = 'testString';
        const editHealtcheckVsiParams = {
          vsiDocId,
          vsiId,
          state,
          managementAddress,
          managementSubnet,
          name,
          loginCredentials,
          region,
          az,
          customerNetworks,
          performanceProfile,
          xCorrelationId,
        };

        const editHealtcheckVsiResult = healthcheckVsiService.editHealtcheckVsi(editHealtcheckVsiParams);

        // all methods should return a Promise
        expectToBePromise(editHealtcheckVsiResult);

        // assert that create request was called
        expect(createRequestMock).toHaveBeenCalledTimes(1);

        const mockRequestOptions = getOptions(createRequestMock);

        checkUrlAndMethod(mockRequestOptions, '/healthcheck/vsi/{vsi_doc_id}', 'PATCH');
        const expectedAccept = 'application/json';
        const expectedContentType = 'application/json';
        checkMediaHeaders(createRequestMock, expectedAccept, expectedContentType);
        checkUserHeader(createRequestMock, 'X-Correlation-ID', xCorrelationId);
        expect(mockRequestOptions.body.vsi_id).toEqual(vsiId);
        expect(mockRequestOptions.body.state).toEqual(state);
        expect(mockRequestOptions.body.management_address).toEqual(managementAddress);
        expect(mockRequestOptions.body.management_subnet).toEqual(managementSubnet);
        expect(mockRequestOptions.body.name).toEqual(name);
        expect(mockRequestOptions.body.login_credentials).toEqual(loginCredentials);
        expect(mockRequestOptions.body.region).toEqual(region);
        expect(mockRequestOptions.body.az).toEqual(az);
        expect(mockRequestOptions.body.customer_networks).toEqual(customerNetworks);
        expect(mockRequestOptions.body.performance_profile).toEqual(performanceProfile);
        expect(mockRequestOptions.path.vsi_doc_id).toEqual(vsiDocId);
      }

      test('should pass the right params to createRequest with enable and disable retries', () => {
        // baseline test
        __editHealtcheckVsiTest();

        // enable retries and test again
        createRequestMock.mockClear();
        healthcheckVsiService.enableRetries();
        __editHealtcheckVsiTest();

        // disable retries and test again
        createRequestMock.mockClear();
        healthcheckVsiService.disableRetries();
        __editHealtcheckVsiTest();
      });

      test('should prioritize user-given headers', () => {
        // parameters
        const vsiDocId = 'testString';
        const userAccept = 'fake/accept';
        const userContentType = 'fake/contentType';
        const editHealtcheckVsiParams = {
          vsiDocId,
          headers: {
            Accept: userAccept,
            'Content-Type': userContentType,
          },
        };

        healthcheckVsiService.editHealtcheckVsi(editHealtcheckVsiParams);
        checkMediaHeaders(createRequestMock, userAccept, userContentType);
      });
    });

    describe('negative tests', () => {
      test('should enforce required parameters', async () => {
        let err;
        try {
          await healthcheckVsiService.editHealtcheckVsi({});
        } catch (e) {
          err = e;
        }

        expect(err.message).toMatch(/Missing required parameters/);
      });

      test('should reject promise when required params are not given', async () => {
        let err;
        try {
          await healthcheckVsiService.editHealtcheckVsi();
        } catch (e) {
          err = e;
        }

        expect(err.message).toMatch(/Missing required parameters/);
      });
    });
  });

  describe('updateOriginStatus', () => {
    describe('positive tests', () => {
      function __updateOriginStatusTest() {
        // Construct the params object for operation updateOriginStatus
        const vsiDocId = 'testString';
        const originDocId = 'testString';
        const status = 'UP';
        const healthFailureReason = 'SUCCESS';
        const xCorrelationId = 'testString';
        const updateOriginStatusParams = {
          vsiDocId,
          originDocId,
          status,
          healthFailureReason,
          xCorrelationId,
        };

        const updateOriginStatusResult = healthcheckVsiService.updateOriginStatus(updateOriginStatusParams);

        // all methods should return a Promise
        expectToBePromise(updateOriginStatusResult);

        // assert that create request was called
        expect(createRequestMock).toHaveBeenCalledTimes(1);

        const mockRequestOptions = getOptions(createRequestMock);

        checkUrlAndMethod(mockRequestOptions, '/healthcheck/vsi/{vsi_doc_id}/origins/{origin_doc_id}', 'PATCH');
        const expectedAccept = 'application/json';
        const expectedContentType = 'application/json';
        checkMediaHeaders(createRequestMock, expectedAccept, expectedContentType);
        checkUserHeader(createRequestMock, 'X-Correlation-ID', xCorrelationId);
        expect(mockRequestOptions.body.status).toEqual(status);
        expect(mockRequestOptions.body.health_failure_reason).toEqual(healthFailureReason);
        expect(mockRequestOptions.path.vsi_doc_id).toEqual(vsiDocId);
        expect(mockRequestOptions.path.origin_doc_id).toEqual(originDocId);
      }

      test('should pass the right params to createRequest with enable and disable retries', () => {
        // baseline test
        __updateOriginStatusTest();

        // enable retries and test again
        createRequestMock.mockClear();
        healthcheckVsiService.enableRetries();
        __updateOriginStatusTest();

        // disable retries and test again
        createRequestMock.mockClear();
        healthcheckVsiService.disableRetries();
        __updateOriginStatusTest();
      });

      test('should prioritize user-given headers', () => {
        // parameters
        const vsiDocId = 'testString';
        const originDocId = 'testString';
        const userAccept = 'fake/accept';
        const userContentType = 'fake/contentType';
        const updateOriginStatusParams = {
          vsiDocId,
          originDocId,
          headers: {
            Accept: userAccept,
            'Content-Type': userContentType,
          },
        };

        healthcheckVsiService.updateOriginStatus(updateOriginStatusParams);
        checkMediaHeaders(createRequestMock, userAccept, userContentType);
      });
    });

    describe('negative tests', () => {
      test('should enforce required parameters', async () => {
        let err;
        try {
          await healthcheckVsiService.updateOriginStatus({});
        } catch (e) {
          err = e;
        }

        expect(err.message).toMatch(/Missing required parameters/);
      });

      test('should reject promise when required params are not given', async () => {
        let err;
        try {
          await healthcheckVsiService.updateOriginStatus();
        } catch (e) {
          err = e;
        }

        expect(err.message).toMatch(/Missing required parameters/);
      });
    });
  });

  describe('updateAppStatus', () => {
    describe('positive tests', () => {
      function __updateAppStatusTest() {
        // Construct the params object for operation updateAppStatus
        const vsiDocId = 'testString';
        const application = 'custom-resolver';
        const health = true;
        const subnetCrn = 'crn:v1:staging:public:is:us-south-3:a/bcf1865e99742d38d2d5fc3fb80a5496::subnet:0736-a700f01d-179d-4cfe-be26-56b4ff64f0f5';
        const xCorrelationId = 'testString';
        const updateAppStatusParams = {
          vsiDocId,
          application,
          health,
          subnetCrn,
          xCorrelationId,
        };

        const updateAppStatusResult = healthcheckVsiService.updateAppStatus(updateAppStatusParams);

        // all methods should return a Promise
        expectToBePromise(updateAppStatusResult);

        // assert that create request was called
        expect(createRequestMock).toHaveBeenCalledTimes(1);

        const mockRequestOptions = getOptions(createRequestMock);

        checkUrlAndMethod(mockRequestOptions, '/healthcheck/vsi/{vsi_doc_id}/application', 'PATCH');
        const expectedAccept = 'application/json';
        const expectedContentType = 'application/json';
        checkMediaHeaders(createRequestMock, expectedAccept, expectedContentType);
        checkUserHeader(createRequestMock, 'X-Correlation-ID', xCorrelationId);
        expect(mockRequestOptions.body.application).toEqual(application);
        expect(mockRequestOptions.body.health).toEqual(health);
        expect(mockRequestOptions.body.subnet_crn).toEqual(subnetCrn);
        expect(mockRequestOptions.path.vsi_doc_id).toEqual(vsiDocId);
      }

      test('should pass the right params to createRequest with enable and disable retries', () => {
        // baseline test
        __updateAppStatusTest();

        // enable retries and test again
        createRequestMock.mockClear();
        healthcheckVsiService.enableRetries();
        __updateAppStatusTest();

        // disable retries and test again
        createRequestMock.mockClear();
        healthcheckVsiService.disableRetries();
        __updateAppStatusTest();
      });

      test('should prioritize user-given headers', () => {
        // parameters
        const vsiDocId = 'testString';
        const userAccept = 'fake/accept';
        const userContentType = 'fake/contentType';
        const updateAppStatusParams = {
          vsiDocId,
          headers: {
            Accept: userAccept,
            'Content-Type': userContentType,
          },
        };

        healthcheckVsiService.updateAppStatus(updateAppStatusParams);
        checkMediaHeaders(createRequestMock, userAccept, userContentType);
      });
    });

    describe('negative tests', () => {
      test('should enforce required parameters', async () => {
        let err;
        try {
          await healthcheckVsiService.updateAppStatus({});
        } catch (e) {
          err = e;
        }

        expect(err.message).toMatch(/Missing required parameters/);
      });

      test('should reject promise when required params are not given', async () => {
        let err;
        try {
          await healthcheckVsiService.updateAppStatus();
        } catch (e) {
          err = e;
        }

        expect(err.message).toMatch(/Missing required parameters/);
      });
    });
  });
});
