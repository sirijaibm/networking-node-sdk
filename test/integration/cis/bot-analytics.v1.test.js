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

const BotAnalyticsV1 = require('../../../dist/cis/bot-analytics/v1');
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

describe('BotAnalyticsV1', () => {
  jest.setTimeout(timeout);

  // Initialize the service client.
  const options = {
    authenticator: new IamAuthenticator({
      apikey: config.CIS_SERVICES_APIKEY,
      url: config.CIS_SERVICES_AUTH_URL,
    }),
    crn: config.CIS_SERVICES_CRN,
    serviceUrl: config.CIS_SERVICES_URL,
    zoneIdentifier: config.CIS_SERVICES_ZONE_ID,
  };

  let botAnalyticsV1;

  test('should successfully complete initialization', done => {
    // Initialize the service client.
    botAnalyticsV1 = BotAnalyticsV1.newInstance(options);
    expect(botAnalyticsV1).not.toBeNull();
    done();
  });

  describe('Get Bot Analytics score source', () => {
    test('should successfully get bot score source', async done => {
      try {
        const params = {
          since: new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString(),
          until: new Date().toISOString(),
        };

        const response = await botAnalyticsV1.getBotScore(params);
        expect(response).toBeDefined();
        expect(response.status).toEqual(200);

        const { result } = response || {};

        expect(result).toBeDefined();
        expect(result.success).toBeDefined();
        expect(result.errors).toBeDefined();
        expect(result.messages).toBeDefined();
        expect(result.result).toBeDefined();

        done();
      } catch (err) {
        done(err);
      }
    });
  });

  describe('Get Bot Analytics timeseries', () => {
    test('should successfully get bot timeseries', async done => {
      try {
        const params = {
          since: new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString(),
          until: new Date().toISOString(),
        };

        const response = await botAnalyticsV1.getBotTimeseries(params);
        expect(response).toBeDefined();
        expect(response.status).toEqual(200);

        const { result } = response || {};

        expect(result).toBeDefined();
        expect(result.success).toBeDefined();
        expect(result.errors).toBeDefined();
        expect(result.messages).toBeDefined();
        expect(result.result).toBeDefined();

        done();
      } catch (err) {
        done(err);
      }
    });
  });

  describe('Get Bot Analytics top attributes', () => {
    test('should successfully get bot top attributes', async done => {
      try {
        const params = {
          since: new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString(),
          until: new Date().toISOString(),
        };

        const response = await botAnalyticsV1.getBotTopns(params);
        expect(response).toBeDefined();
        expect(response.status).toEqual(200);

        const { result } = response || {};

        expect(result).toBeDefined();
        expect(result.success).toBeDefined();
        expect(result.errors).toBeDefined();
        expect(result.messages).toBeDefined();
        expect(result.result).toBeDefined();

        done();
      } catch (err) {
        done(err);
      }
    });
  });
});
