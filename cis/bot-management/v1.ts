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
 * Bot Management
 *
 * API Version: 1.0.1
 */

class BotManagementV1 extends BaseService {
  static DEFAULT_SERVICE_URL: string = 'https://api.cis.cloud.ibm.com';

  static DEFAULT_SERVICE_NAME: string = 'bot_management';

  /*************************
   * Factory method
   ************************/

  /**
   * Constructs an instance of BotManagementV1 with passed in options and external configuration.
   *
   * @param {UserOptions} [options] - The parameters to send to the service.
   * @param {string} [options.serviceName] - The name of the service to configure
   * @param {Authenticator} [options.authenticator] - The Authenticator object used to authenticate requests to the service
   * @param {string} [options.serviceUrl] - The base URL for the service
   * @returns {BotManagementV1}
   */

  public static newInstance(options: UserOptions): BotManagementV1 {
    options = options || {};

    if (!options.serviceName) {
      options.serviceName = this.DEFAULT_SERVICE_NAME;
    }
    if (!options.authenticator) {
      options.authenticator = getAuthenticatorFromEnvironment(options.serviceName);
    }
    const service = new BotManagementV1(options);
    service.configureService(options.serviceName);
    if (options.serviceUrl) {
      service.setServiceUrl(options.serviceUrl);
    }
    return service;
  }

  /** Full url-encoded CRN of the service instance. */
  crn: string;

  /** Identifier of zone. */
  zoneIdentifier: string;

  /**
   * Construct a BotManagementV1 object.
   *
   * @param {Object} options - Options for the service.
   * @param {string} options.crn - Full url-encoded CRN of the service instance.
   * @param {string} options.zoneIdentifier - Identifier of zone.
   * @param {string} [options.serviceUrl] - The base URL for the service
   * @param {OutgoingHttpHeaders} [options.headers] - Default headers that shall be included with every request to the service.
   * @param {Authenticator} options.authenticator - The Authenticator object used to authenticate requests to the service
   * @constructor
   * @returns {BotManagementV1}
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
      this.setServiceUrl(BotManagementV1.DEFAULT_SERVICE_URL);
    }
    this.crn = options.crn;
    this.zoneIdentifier = options.zoneIdentifier;
  }

  /*************************
   * botManagementSettings
   ************************/

  /**
   * Get Bot management setting.
   *
   * Get Bot management setting for a given zone.
   *
   * @param {Object} [params] - The parameters to send to the service.
   * @param {OutgoingHttpHeaders} [params.headers] - Custom request headers
   * @returns {Promise<BotManagementV1.Response<BotManagementV1.BotMgtResp>>}
   */
  public getBotManagement(
    params?: BotManagementV1.GetBotManagementParams
  ): Promise<BotManagementV1.Response<BotManagementV1.BotMgtResp>> {
    const _params = { ...params };
    const _requiredParams = [];
    const _validParams = ['signal', 'headers'];
    const _validationErrors = validateParams(_params, _requiredParams, _validParams);
    if (_validationErrors) {
      return Promise.reject(_validationErrors);
    }

    const path = {
      'crn': this.crn,
      'zone_identifier': this.zoneIdentifier,
    };

    const sdkHeaders = getSdkHeaders(BotManagementV1.DEFAULT_SERVICE_NAME, 'v1', 'getBotManagement');

    const parameters = {
      options: {
        url: '/v1/{crn}/zones/{zone_identifier}/bot_management',
        method: 'GET',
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

  /**
   * Update Bot management setting.
   *
   * Update Bot management setting for given zone.
   *
   * @param {Object} [params] - The parameters to send to the service.
   * @param {boolean} [params.fightMode] -
   * @param {boolean} [params.sessionScore] -
   * @param {boolean} [params.enableJs] -
   * @param {boolean} [params.authIdLogging] -
   * @param {boolean} [params.useLatestModel] -
   * @param {OutgoingHttpHeaders} [params.headers] - Custom request headers
   * @returns {Promise<BotManagementV1.Response<BotManagementV1.BotMgtResp>>}
   */
  public updateBotManagement(
    params?: BotManagementV1.UpdateBotManagementParams
  ): Promise<BotManagementV1.Response<BotManagementV1.BotMgtResp>> {
    const _params = { ...params };
    const _requiredParams = [];
    const _validParams = ['fightMode', 'sessionScore', 'enableJs', 'authIdLogging', 'useLatestModel', 'signal', 'headers'];
    const _validationErrors = validateParams(_params, _requiredParams, _validParams);
    if (_validationErrors) {
      return Promise.reject(_validationErrors);
    }

    const body = {
      'fight_mode': _params.fightMode,
      'session_score': _params.sessionScore,
      'enable_js': _params.enableJs,
      'auth_id_logging': _params.authIdLogging,
      'use_latest_model': _params.useLatestModel,
    };

    const path = {
      'crn': this.crn,
      'zone_identifier': this.zoneIdentifier,
    };

    const sdkHeaders = getSdkHeaders(BotManagementV1.DEFAULT_SERVICE_NAME, 'v1', 'updateBotManagement');

    const parameters = {
      options: {
        url: '/v1/{crn}/zones/{zone_identifier}/bot_management',
        method: 'PUT',
        body,
        path,
      },
      defaultOptions: extend(true, {}, this.baseOptions, {
        headers: extend(
          true,
          sdkHeaders,
          this.baseOptions.headers,
          {
            'Accept': 'application/json',
            'Content-Type': 'application/json',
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

namespace BotManagementV1 {
  /** Options for the `BotManagementV1` constructor. */
  export interface Options extends UserOptions {
    /** Full url-encoded CRN of the service instance. */
    crn: string;
    /** Identifier of zone. */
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

  /** Parameters for the `getBotManagement` operation. */
  export interface GetBotManagementParams extends DefaultParams {
  }

  /** Parameters for the `updateBotManagement` operation. */
  export interface UpdateBotManagementParams extends DefaultParams {
    fightMode?: boolean;
    sessionScore?: boolean;
    enableJs?: boolean;
    authIdLogging?: boolean;
    useLatestModel?: boolean;
  }

  /*************************
   * model interfaces
   ************************/

  /**
   * Container for response information.
   */
  export interface BotMgtRespResult {
    fight_mode?: boolean;
    session_score?: boolean;
    enable_js?: boolean;
    auth_id_logging?: boolean;
    use_latest_model?: boolean;
  }

  /**
   * Bot Management Response.
   */
  export interface BotMgtResp {
    /** Was operation successful. */
    success: boolean;
    /** Array of errors encountered. */
    errors: string[][];
    /** Array of messages returned. */
    messages: string[][];
    /** Container for response information. */
    result: BotMgtRespResult;
  }
}

export = BotManagementV1;
