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

/**
 * IBM OpenAPI SDK Code Generator Version: 3.114.0-a902401e-20260427-192904
 */

import * as extend from 'extend';
import { IncomingHttpHeaders, OutgoingHttpHeaders } from 'http';
import {
  AbortSignal,
  Authenticator,
  BaseService,
  UserOptions,
  getAuthenticatorFromEnvironment,
  validateParams,
} from 'ibm-cloud-sdk-core';
import { getSdkHeaders } from '../../lib/common';

/**
 * Bot Analytics
 *
 * API Version: 1.0.1
 */

class BotAnalyticsV1 extends BaseService {
  static DEFAULT_SERVICE_URL: string = 'https://api.cis.cloud.ibm.com';

  static DEFAULT_SERVICE_NAME: string = 'bot_analytics';

  /*************************
   * Factory method
   ************************/

  /**
   * Constructs an instance of BotAnalyticsV1 with passed in options and external configuration.
   *
   * @param {UserOptions} [options] - The parameters to send to the service.
   * @param {string} [options.serviceName] - The name of the service to configure
   * @param {Authenticator} [options.authenticator] - The Authenticator object used to authenticate requests to the service
   * @param {string} [options.serviceUrl] - The base URL for the service
   * @returns {BotAnalyticsV1}
   */

  public static newInstance(options: UserOptions): BotAnalyticsV1 {
    options = options || {};

    if (!options.serviceName) {
      options.serviceName = this.DEFAULT_SERVICE_NAME;
    }
    if (!options.authenticator) {
      options.authenticator = getAuthenticatorFromEnvironment(options.serviceName);
    }
    const service = new BotAnalyticsV1(options);
    service.configureService(options.serviceName);
    if (options.serviceUrl) {
      service.setServiceUrl(options.serviceUrl);
    }
    return service;
  }

  /** Full url-encoded CRN of the service instance. */
  crn: string;

  /** Zone identifier to identifiy the zone. */
  zoneIdentifier: string;

  /**
   * Construct a BotAnalyticsV1 object.
   *
   * @param {Object} options - Options for the service.
   * @param {string} options.crn - Full url-encoded CRN of the service instance.
   * @param {string} options.zoneIdentifier - Zone identifier to identifiy the zone.
   * @param {string} [options.serviceUrl] - The base URL for the service
   * @param {OutgoingHttpHeaders} [options.headers] - Default headers that shall be included with every request to the service.
   * @param {Authenticator} options.authenticator - The Authenticator object used to authenticate requests to the service
   * @constructor
   * @returns {BotAnalyticsV1}
   */
  constructor(options: UserOptions) {
    options = options || {};

    const _requiredParams = ['crn','zoneIdentifier'];
    const _validationErrors = validateParams(options, _requiredParams, null);
    if (_validationErrors) {
      throw _validationErrors;
    }
    super(options);
    if (options.serviceUrl) {
      this.setServiceUrl(options.serviceUrl);
    } else {
      this.setServiceUrl(BotAnalyticsV1.DEFAULT_SERVICE_URL);
    }
    this.crn = options.crn;
    this.zoneIdentifier = options.zoneIdentifier;
  }

  /*************************
   * botAnalyticsScoreSource
   ************************/

  /**
   * Get Bot Analytics score source.
   *
   * Get Bot Analytics score source for a given zone. Use this to identify the most common detection engines used to
   * score your traffic.
   *
   * @param {Object} params - The parameters to send to the service.
   * @param {string} params.since - UTC datetime for start of query.
   * @param {string} params.until - UTC datetime for end of query.
   * @param {OutgoingHttpHeaders} [params.headers] - Custom request headers
   * @returns {Promise<BotAnalyticsV1.Response<BotAnalyticsV1.BotScoreResp>>}
   */
  public getBotScore(
    params: BotAnalyticsV1.GetBotScoreParams
  ): Promise<BotAnalyticsV1.Response<BotAnalyticsV1.BotScoreResp>> {
    const _params = { ...params };
    const _requiredParams = ['since', 'until'];
    const _validParams = ['since', 'until', 'signal', 'headers'];
    const _validationErrors = validateParams(_params, _requiredParams, _validParams);
    if (_validationErrors) {
      return Promise.reject(_validationErrors);
    }

    const query = {
      'since': _params.since,
      'until': _params.until,
    };

    const path = {
      'crn': this.crn,
      'zone_identifier': this.zoneIdentifier,
    };

    const sdkHeaders = getSdkHeaders(BotAnalyticsV1.DEFAULT_SERVICE_NAME, 'v1', 'getBotScore');

    const parameters = {
      options: {
        url: '/v1/{crn}/zones/{zone_identifier}/bot_analytics/score_source',
        method: 'GET',
        qs: query,
        path,
      },
      defaultOptions: extend(true, {}, this.baseOptions, {
        headers: extend(
          true,
          sdkHeaders,
          this.baseOptions.headers,
          {
            'Accept': 'application/json',
          },
          _params.headers
        ),
        axiosOptions: {
          signal: _params.signal,
        },
      }),
    };

    return this.createRequest(parameters);
  }
  /*************************
   * botAnalyticsTimeseries
   ************************/

  /**
   * Get Bot Analytics timeseries.
   *
   * Get Bot Analytics timeseries for a given zone.
   *
   * @param {Object} params - The parameters to send to the service.
   * @param {string} params.since - UTC datetime for start of query.
   * @param {string} params.until - UTC datetime for end of query.
   * @param {OutgoingHttpHeaders} [params.headers] - Custom request headers
   * @returns {Promise<BotAnalyticsV1.Response<BotAnalyticsV1.BotTimeseriesResp>>}
   */
  public getBotTimeseries(
    params: BotAnalyticsV1.GetBotTimeseriesParams
  ): Promise<BotAnalyticsV1.Response<BotAnalyticsV1.BotTimeseriesResp>> {
    const _params = { ...params };
    const _requiredParams = ['since', 'until'];
    const _validParams = ['since', 'until', 'signal', 'headers'];
    const _validationErrors = validateParams(_params, _requiredParams, _validParams);
    if (_validationErrors) {
      return Promise.reject(_validationErrors);
    }

    const query = {
      'since': _params.since,
      'until': _params.until,
    };

    const path = {
      'crn': this.crn,
      'zone_identifier': this.zoneIdentifier,
    };

    const sdkHeaders = getSdkHeaders(BotAnalyticsV1.DEFAULT_SERVICE_NAME, 'v1', 'getBotTimeseries');

    const parameters = {
      options: {
        url: '/v1/{crn}/zones/{zone_identifier}/bot_analytics/timeseries',
        method: 'GET',
        qs: query,
        path,
      },
      defaultOptions: extend(true, {}, this.baseOptions, {
        headers: extend(
          true,
          sdkHeaders,
          this.baseOptions.headers,
          {
            'Accept': 'application/json',
          },
          _params.headers
        ),
        axiosOptions: {
          signal: _params.signal,
        },
      }),
    };

    return this.createRequest(parameters);
  }
  /*************************
   * botAnalyticsTopNs
   ************************/

  /**
   * Get Bot Analytics top attributes.
   *
   * Get Bot Analytics top attributes for a given zone. Use this to view more detailed information on specific IP
   * addresses and other characteristics.
   *
   * @param {Object} params - The parameters to send to the service.
   * @param {string} params.since - UTC datetime for start of query.
   * @param {string} params.until - UTC datetime for end of query.
   * @param {OutgoingHttpHeaders} [params.headers] - Custom request headers
   * @returns {Promise<BotAnalyticsV1.Response<BotAnalyticsV1.BotTopnsResp>>}
   */
  public getBotTopns(
    params: BotAnalyticsV1.GetBotTopnsParams
  ): Promise<BotAnalyticsV1.Response<BotAnalyticsV1.BotTopnsResp>> {
    const _params = { ...params };
    const _requiredParams = ['since', 'until'];
    const _validParams = ['since', 'until', 'signal', 'headers'];
    const _validationErrors = validateParams(_params, _requiredParams, _validParams);
    if (_validationErrors) {
      return Promise.reject(_validationErrors);
    }

    const query = {
      'since': _params.since,
      'until': _params.until,
    };

    const path = {
      'crn': this.crn,
      'zone_identifier': this.zoneIdentifier,
    };

    const sdkHeaders = getSdkHeaders(BotAnalyticsV1.DEFAULT_SERVICE_NAME, 'v1', 'getBotTopns');

    const parameters = {
      options: {
        url: '/v1/{crn}/zones/{zone_identifier}/bot_analytics/top_ns',
        method: 'GET',
        qs: query,
        path,
      },
      defaultOptions: extend(true, {}, this.baseOptions, {
        headers: extend(
          true,
          sdkHeaders,
          this.baseOptions.headers,
          {
            'Accept': 'application/json',
          },
          _params.headers
        ),
        axiosOptions: {
          signal: _params.signal,
        },
      }),
    };

    return this.createRequest(parameters);
  }
}

/*************************
 * interfaces
 ************************/

namespace BotAnalyticsV1 {
  /** Options for the `BotAnalyticsV1` constructor. */
  export interface Options extends UserOptions {
    /** Full url-encoded CRN of the service instance. */
    crn: string;
    /** Zone identifier to identifiy the zone. */
    zoneIdentifier: string;
  }

  /** An operation response. */
  export interface Response<T = any> {
    result: T;
    status: number;
    statusText: string;
    headers: IncomingHttpHeaders;
  }

  /** The callback for a service request. */
  export type Callback<T> = (error: any, response?: Response<T>) => void;

  /** The body of a service request that returns no response data. */
  export interface EmptyObject {}

  /** A standard JS object, defined to avoid the limitations of `Object` and `object` */
  export interface JsonObject {
    [key: string]: any;
  }

  /*************************
   * request interfaces
   ************************/

   interface DefaultParams {
     headers?: OutgoingHttpHeaders;
     signal?: AbortSignal;
   }

  /** Parameters for the `getBotScore` operation. */
  export interface GetBotScoreParams extends DefaultParams {
    /** UTC datetime for start of query. */
    since: string;
    /** UTC datetime for end of query. */
    until: string;
  }

  /** Parameters for the `getBotTimeseries` operation. */
  export interface GetBotTimeseriesParams extends DefaultParams {
    /** UTC datetime for start of query. */
    since: string;
    /** UTC datetime for end of query. */
    until: string;
  }

  /** Parameters for the `getBotTopns` operation. */
  export interface GetBotTopnsParams extends DefaultParams {
    /** UTC datetime for start of query. */
    since: string;
    /** UTC datetime for end of query. */
    until: string;
  }

  /*************************
   * model interfaces
   ************************/

  /**
   * BotScoreRespResultItem.
   */
  export interface BotScoreRespResultItem {
    botScore?: BotScoreRespResultItemBotScoreItem[];
  }

  /**
   * BotScoreRespResultItemBotScoreItem.
   */
  export interface BotScoreRespResultItemBotScoreItem {
    avg?: BotScoreRespResultItemBotScoreItemAvg;
    count?: number;
    dimensions?: BotScoreRespResultItemBotScoreItemDimensions;
  }

  /**
   * BotScoreRespResultItemBotScoreItemAvg.
   */
  export interface BotScoreRespResultItemBotScoreItemAvg {
    sampleInterval?: number;
  }

  /**
   * BotScoreRespResultItemBotScoreItemDimensions.
   */
  export interface BotScoreRespResultItemBotScoreItemDimensions {
    botScoreSrcName?: string;
  }

  /**
   * BotTimeseriesRespResultItem.
   */
  export interface BotTimeseriesRespResultItem {
    botScore?: JsonObject[];
  }

  /**
   * Bot Score Source Response.
   */
  export interface BotScoreResp {
    /** Was operation successful. */
    success: boolean;
    /** Array of errors encountered. */
    errors: string[][];
    /** Array of messages returned. */
    messages: string[][];
    /** Container for response information. */
    result: BotScoreRespResultItem[];
  }

  /**
   * Bot Timeseries Response.
   */
  export interface BotTimeseriesResp {
    /** Was operation successful. */
    success: boolean;
    /** Array of errors encountered. */
    errors: string[][];
    /** Array of messages returned. */
    messages: string[][];
    /** Container for response information. */
    result: BotTimeseriesRespResultItem[];
  }

  /**
   * Bot top attributes response.
   */
  export interface BotTopnsResp {
    /** Was operation successful. */
    success: boolean;
    /** Array of errors encountered. */
    errors: string[][];
    /** Array of messages returned. */
    messages: string[][];
    /** Container for response information. */
    result: JsonObject[];
  }
}

export = BotAnalyticsV1;
