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
 * Routing
 *
 * API Version: 1.0.1
 */

class RoutingV1 extends BaseService {
  static DEFAULT_SERVICE_URL: string = 'https://api.cis.cloud.ibm.com';

  static DEFAULT_SERVICE_NAME: string = 'routing';

  /*************************
   * Factory method
   ************************/

  /**
   * Constructs an instance of RoutingV1 with passed in options and external configuration.
   *
   * @param {UserOptions} [options] - The parameters to send to the service.
   * @param {string} [options.serviceName] - The name of the service to configure
   * @param {Authenticator} [options.authenticator] - The Authenticator object used to authenticate requests to the service
   * @param {string} [options.serviceUrl] - The base URL for the service
   * @returns {RoutingV1}
   */

  public static newInstance(options: UserOptions): RoutingV1 {
    options = options || {};

    if (!options.serviceName) {
      options.serviceName = this.DEFAULT_SERVICE_NAME;
    }
    if (!options.authenticator) {
      options.authenticator = getAuthenticatorFromEnvironment(options.serviceName);
    }
    const service = new RoutingV1(options);
    service.configureService(options.serviceName);
    if (options.serviceUrl) {
      service.setServiceUrl(options.serviceUrl);
    }
    return service;
  }

  /** Full url-encoded cloud resource name (CRN) of resource instance. */
  crn: string;

  /** Zone identifier. */
  zoneIdentifier: string;

  /**
   * Construct a RoutingV1 object.
   *
   * @param {Object} options - Options for the service.
   * @param {string} options.crn - Full url-encoded cloud resource name (CRN) of resource instance.
   * @param {string} options.zoneIdentifier - Zone identifier.
   * @param {string} [options.serviceUrl] - The base URL for the service
   * @param {OutgoingHttpHeaders} [options.headers] - Default headers that shall be included with every request to the service.
   * @param {Authenticator} options.authenticator - The Authenticator object used to authenticate requests to the service
   * @constructor
   * @returns {RoutingV1}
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
      this.setServiceUrl(RoutingV1.DEFAULT_SERVICE_URL);
    }
    this.crn = options.crn;
    this.zoneIdentifier = options.zoneIdentifier;
  }

  /*************************
   * routing
   ************************/

  /**
   * Get Routing feature smart routing setting.
   *
   * Get Routing feature smart routing setting for a zone.
   *
   * @param {Object} [params] - The parameters to send to the service.
   * @param {OutgoingHttpHeaders} [params.headers] - Custom request headers
   * @returns {Promise<RoutingV1.Response<RoutingV1.SmartRoutingResp>>}
   */
  public getSmartRouting(
    params?: RoutingV1.GetSmartRoutingParams
  ): Promise<RoutingV1.Response<RoutingV1.SmartRoutingResp>> {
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

    const sdkHeaders = getSdkHeaders(RoutingV1.DEFAULT_SERVICE_NAME, 'v1', 'getSmartRouting');

    const parameters = {
      options: {
        url: '/v1/{crn}/zones/{zone_identifier}/routing/smart_routing',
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
   * Update Routing feature smart route setting.
   *
   * Update Routing feature smart route setting for a zone.
   *
   * @param {Object} [params] - The parameters to send to the service.
   * @param {string} [params.value] - Value.
   * @param {OutgoingHttpHeaders} [params.headers] - Custom request headers
   * @returns {Promise<RoutingV1.Response<RoutingV1.SmartRoutingResp>>}
   */
  public updateSmartRouting(
    params?: RoutingV1.UpdateSmartRoutingParams
  ): Promise<RoutingV1.Response<RoutingV1.SmartRoutingResp>> {
    const _params = { ...params };
    const _requiredParams = [];
    const _validParams = ['value', 'signal', 'headers'];
    const _validationErrors = validateParams(_params, _requiredParams, _validParams);
    if (_validationErrors) {
      return Promise.reject(_validationErrors);
    }

    const body = {
      'value': _params.value,
    };

    const path = {
      'crn': this.crn,
      'zone_identifier': this.zoneIdentifier,
    };

    const sdkHeaders = getSdkHeaders(RoutingV1.DEFAULT_SERVICE_NAME, 'v1', 'updateSmartRouting');

    const parameters = {
      options: {
        url: '/v1/{crn}/zones/{zone_identifier}/routing/smart_routing',
        method: 'PATCH',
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

  /**
   * Get routing tiered cache setting.
   *
   * Get routing tiered cache setting for a zone.
   *
   * @param {Object} [params] - The parameters to send to the service.
   * @param {OutgoingHttpHeaders} [params.headers] - Custom request headers
   * @returns {Promise<RoutingV1.Response<RoutingV1.RoutingTieredCachingResp>>}
   */
  public getRoutingTieredCaching(
    params?: RoutingV1.GetRoutingTieredCachingParams
  ): Promise<RoutingV1.Response<RoutingV1.RoutingTieredCachingResp>> {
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

    const sdkHeaders = getSdkHeaders(RoutingV1.DEFAULT_SERVICE_NAME, 'v1', 'getRoutingTieredCaching');

    const parameters = {
      options: {
        url: '/v1/{crn}/zones/{zone_identifier}/routing/tiered_caching',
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
   * Update routing tiered cache setting.
   *
   * Update routing tiered cache setting for a zone.
   *
   * @param {Object} [params] - The parameters to send to the service.
   * @param {string} [params.value] - Value.
   * @param {OutgoingHttpHeaders} [params.headers] - Custom request headers
   * @returns {Promise<RoutingV1.Response<RoutingV1.RoutingTieredCachingResp>>}
   */
  public updateRoutingTieredCaching(
    params?: RoutingV1.UpdateRoutingTieredCachingParams
  ): Promise<RoutingV1.Response<RoutingV1.RoutingTieredCachingResp>> {
    const _params = { ...params };
    const _requiredParams = [];
    const _validParams = ['value', 'signal', 'headers'];
    const _validationErrors = validateParams(_params, _requiredParams, _validParams);
    if (_validationErrors) {
      return Promise.reject(_validationErrors);
    }

    const body = {
      'value': _params.value,
    };

    const path = {
      'crn': this.crn,
      'zone_identifier': this.zoneIdentifier,
    };

    const sdkHeaders = getSdkHeaders(RoutingV1.DEFAULT_SERVICE_NAME, 'v1', 'updateRoutingTieredCaching');

    const parameters = {
      options: {
        url: '/v1/{crn}/zones/{zone_identifier}/routing/tiered_caching',
        method: 'PATCH',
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

  /**
   * Get Routing Latency Analytics.
   *
   * Get Routing Latency Analytics for a given zone.
   *
   * @param {Object} [params] - The parameters to send to the service.
   * @param {number} [params.bins] - the number of bins.
   * @param {OutgoingHttpHeaders} [params.headers] - Custom request headers
   * @returns {Promise<RoutingV1.Response<RoutingV1.RoutingLatencyResp>>}
   */
  public getRoutingLatency(
    params?: RoutingV1.GetRoutingLatencyParams
  ): Promise<RoutingV1.Response<RoutingV1.RoutingLatencyResp>> {
    const _params = { ...params };
    const _requiredParams = [];
    const _validParams = ['bins', 'signal', 'headers'];
    const _validationErrors = validateParams(_params, _requiredParams, _validParams);
    if (_validationErrors) {
      return Promise.reject(_validationErrors);
    }

    const query = {
      'bins': _params.bins,
    };

    const path = {
      'crn': this.crn,
      'zone_identifier': this.zoneIdentifier,
    };

    const sdkHeaders = getSdkHeaders(RoutingV1.DEFAULT_SERVICE_NAME, 'v1', 'getRoutingLatency');

    const parameters = {
      options: {
        url: '/v1/{crn}/zones/{zone_identifier}/routing/latency',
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

  /**
   * Get Routing Latency Colos Analytics.
   *
   * Get Routing Latency Colos Analytics for a given zone.
   *
   * @param {Object} [params] - The parameters to send to the service.
   * @param {OutgoingHttpHeaders} [params.headers] - Custom request headers
   * @returns {Promise<RoutingV1.Response<RoutingV1.RoutingLatencyColosResp>>}
   */
  public getRoutingLatencyColos(
    params?: RoutingV1.GetRoutingLatencyColosParams
  ): Promise<RoutingV1.Response<RoutingV1.RoutingLatencyColosResp>> {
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

    const sdkHeaders = getSdkHeaders(RoutingV1.DEFAULT_SERVICE_NAME, 'v1', 'getRoutingLatencyColos');

    const parameters = {
      options: {
        url: '/v1/{crn}/zones/{zone_identifier}/routing/latency/colos',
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
}

/*************************
 * interfaces
 ************************/

namespace RoutingV1 {
  /** Options for the `RoutingV1` constructor. */
  export interface Options extends UserOptions {
    /** Full url-encoded cloud resource name (CRN) of resource instance. */
    crn: string;
    /** Zone identifier. */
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

  /** Parameters for the `getSmartRouting` operation. */
  export interface GetSmartRoutingParams extends DefaultParams {
  }

  /** Parameters for the `updateSmartRouting` operation. */
  export interface UpdateSmartRoutingParams extends DefaultParams {
    /** Value. */
    value?: UpdateSmartRoutingConstants.Value | string;
  }

  /** Constants for the `updateSmartRouting` operation. */
  export namespace UpdateSmartRoutingConstants {
    /** Value. */
    export enum Value {
      ON = 'on',
      OFF = 'off',
    }
  }

  /** Parameters for the `getRoutingTieredCaching` operation. */
  export interface GetRoutingTieredCachingParams extends DefaultParams {
  }

  /** Parameters for the `updateRoutingTieredCaching` operation. */
  export interface UpdateRoutingTieredCachingParams extends DefaultParams {
    /** Value. */
    value?: UpdateRoutingTieredCachingConstants.Value | string;
  }

  /** Constants for the `updateRoutingTieredCaching` operation. */
  export namespace UpdateRoutingTieredCachingConstants {
    /** Value. */
    export enum Value {
      ON = 'on',
      OFF = 'off',
    }
  }

  /** Parameters for the `getRoutingLatency` operation. */
  export interface GetRoutingLatencyParams extends DefaultParams {
    /** the number of bins. */
    bins?: number;
  }

  /** Parameters for the `getRoutingLatencyColos` operation. */
  export interface GetRoutingLatencyColosParams extends DefaultParams {
  }

  /*************************
   * model interfaces
   ************************/

  /**
   * Container for response information.
   */
  export interface RoutingLatencyColosRespResult {
    /** type. */
    type: string;
    /** features. */
    features: RoutingLatencyColosRespResultFeaturesItem[];
  }

  /**
   * RoutingLatencyColosRespResultFeaturesItem.
   */
  export interface RoutingLatencyColosRespResultFeaturesItem {
    /** code. */
    code?: string;
    /** routing request count. */
    smart_routing_req_count?: number;
    /** pct avg change. */
    pct_avg_change?: number;
    /** no smart routing avg. */
    no_smart_routing_avg?: number;
    /** no smart routing avg. */
    smart_routing_avg?: number;
    /** geometry. */
    geometry?: RoutingLatencyColosRespResultFeaturesItemGeometry;
  }

  /**
   * geometry.
   */
  export interface RoutingLatencyColosRespResultFeaturesItemGeometry {
    /** coordinates. */
    coordinates?: number[];
    /** type. */
    type?: string;
  }

  /**
   * Container for response information.
   */
  export interface RoutingLatencyRespResult {
    /** percent smart routed. */
    percent_smart_routed: number;
    /** the number of bin. */
    bins: number;
    /** range. */
    range: RoutingLatencyRespResultRange;
    /** time range. */
    time_range: RoutingLatencyRespResultTimeRange;
    /** date. */
    data: RoutingLatencyRespResultData;
  }

  /**
   * date.
   */
  export interface RoutingLatencyRespResultData {
    /** lable. */
    lable?: string[];
    /** counts. */
    counts?: number[];
    /** averages. */
    averages?: number[];
  }

  /**
   * range.
   */
  export interface RoutingLatencyRespResultRange {
    /** min time. */
    min?: number;
    /** max time. */
    max?: number;
  }

  /**
   * time range.
   */
  export interface RoutingLatencyRespResultTimeRange {
    /** min time. */
    min?: string;
    /** max time. */
    max?: string;
  }

  /**
   * Container for response information.
   */
  export interface RoutingTieredCachingRespResult {
    /** ID. */
    id: string;
    /** Value. */
    value: string;
    /** Editable. */
    editable: boolean;
    /** Modified date. */
    modified_on: string;
  }

  /**
   * Container for response information.
   */
  export interface SmartRoutingRespResult {
    /** ID. */
    id: string;
    /** Value. */
    value: string;
    /** Editable. */
    editable: boolean;
    /** Modified date. */
    modified_on: string;
  }

  /**
   * routing latency colos response.
   */
  export interface RoutingLatencyColosResp {
    /** Container for response information. */
    result: RoutingLatencyColosRespResult;
    /** Was the get successful. */
    success: boolean;
    /** Array of errors encountered. */
    errors: string[][];
    /** Array of messages returned. */
    messages: string[][];
  }

  /**
   * routing latency response.
   */
  export interface RoutingLatencyResp {
    /** Container for response information. */
    result: RoutingLatencyRespResult;
    /** Was the get successful. */
    success: boolean;
    /** Array of errors encountered. */
    errors: string[][];
    /** Array of messages returned. */
    messages: string[][];
  }

  /**
   * tiered routing cache response.
   */
  export interface RoutingTieredCachingResp {
    /** Container for response information. */
    result: RoutingTieredCachingRespResult;
    /** Was the get successful. */
    success: boolean;
    /** Array of errors encountered. */
    errors: string[][];
    /** Array of messages returned. */
    messages: string[][];
  }

  /**
   * smart routing response.
   */
  export interface SmartRoutingResp {
    /** Container for response information. */
    result: SmartRoutingRespResult;
    /** Was the get successful. */
    success: boolean;
    /** Array of errors encountered. */
    errors: string[][];
    /** Array of messages returned. */
    messages: string[][];
  }
}

export = RoutingV1;
