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

const HealthcheckVsiV1 = require('../../../dist/cis/healthcheck-vsi/v1');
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

describe('HealthcheckVsiV1', () => {
  jest.setTimeout(timeout);

  // Initialize the service client.
  const options = {
    authenticator: new IamAuthenticator({
      apikey: config.CIS_SERVICES_APIKEY,
      url: config.CIS_SERVICES_AUTH_URL,
    }),
    serviceUrl: config.CIS_SERVICES_URL,
  };

  let healthcheckVsiV1;
  let vsiDocId;
  let originDocId;

  test('should successfully complete initialization', done => {
    // Initialize the service client.
    healthcheckVsiV1 = HealthcheckVsiV1.newInstance(options);
    expect(healthcheckVsiV1).not.toBeNull();
    done();
  });

  describe('Edit Healthcheck VSI', () => {
    test('should successfully edit healthcheck VSI', async done => {
      try {
        // Set test VSI document ID
        vsiDocId = 'test-vsi-doc-id';

        const params = {
          vsiDocId: vsiDocId,
          vsiId: 'test-vsi-instance-id',
          state: 'UP',
          managementAddress: '10.0.0.1',
          managementSubnet: 'test-subnet-id',
          name: 'test-healthcheck-vsi',
          loginCredentials: 'test-credentials',
          region: 'us-south',
          az: 'us-south-1',
          customerNetworks: [
            {
              vpc: 'crn:v1:bluemix:public:is:us-south:a/account-id::vpc:vpc-id',
              id: 'subnet-id',
              ipv4_cidr_block: '10.240.0.0/24',
              ipv4_address: '10.240.0.5',
            },
          ],
          performanceProfile: 'bx2-2x8',
          xCorrelationId: 'test-correlation-id',
        };

        const response = await healthcheckVsiV1.editHealtcheckVsi(params);
        expect(response).toBeDefined();
        expect(response.status).toEqual(200);

        const { result } = response || {};
        expect(result).toBeDefined();
        expect(result.result).toBeDefined();

        if (result && result.result) {
          expect(result.result.id).toBeDefined();
          expect(result.result.vsi_id).toBeDefined();
          expect(result.result.state).toBeDefined();
        }
        done();
      } catch (err) {
        done(err);
      }
    });
  });

  describe('Update Origin Status', () => {
    test('should successfully update origin healthcheck status', async done => {
      try {
        // Set test document IDs
        vsiDocId = 'test-vsi-doc-id';
        originDocId = 'test-origin-doc-id';

        const params = {
          vsiDocId: vsiDocId,
          originDocId: originDocId,
          status: 'UP',
          healthFailureReason: 'SUCCESS',
          xCorrelationId: 'test-correlation-id',
        };

        const response = await healthcheckVsiV1.updateOriginStatus(params);
        expect(response).toBeDefined();
        expect(response.status).toEqual(200);

        const { result } = response || {};
        expect(result).toBeDefined();
        expect(result.result).toBeDefined();

        if (result && result.result) {
          expect(result.result.status).toBeDefined();
          expect(result.result.health_failure_reason).toBeDefined();
        }
        done();
      } catch (err) {
        done(err);
      }
    });
  });

  describe('Update Application Status', () => {
    test('should successfully update application status', async done => {
      try {
        // Set test VSI document ID
        vsiDocId = 'test-vsi-doc-id';

        const params = {
          vsiDocId: vsiDocId,
          application: 'custom-resolver',
          health: true,
          subnetCrn: 'crn:v1:bluemix:public:is:us-south:a/account-id::subnet:subnet-id',
          xCorrelationId: 'test-correlation-id',
        };

        const response = await healthcheckVsiV1.updateAppStatus(params);
        expect(response).toBeDefined();
        expect(response.status).toEqual(200);

        const { result } = response || {};
        expect(result).toBeDefined();
        expect(result.result).toBeDefined();

        if (result && result.result) {
          expect(result.result.application).toBeDefined();
          expect(result.result.health).toBeDefined();
          expect(result.result.subnet_crn).toBeDefined();
        }
        done();
      } catch (err) {
        done(err);
      }
    });
  });
});
