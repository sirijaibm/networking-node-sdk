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
 * GLB Health Event API for Healthcheck VSI
 *
 * API Version: 1.0.0
 */

class HealthcheckVsiV1 extends BaseService {
  static DEFAULT_SERVICE_URL: string = 'https://admin.dns-svcs.cloud.ibm.com/internal/v1';

  static DEFAULT_SERVICE_NAME: string = 'healthcheck_vsi';

  /*************************
   * Factory method
   ************************/

  /**
   * Constructs an instance of HealthcheckVsiV1 with passed in options and external configuration.
   *
   * @param {UserOptions} [options] - The parameters to send to the service.
   * @param {string} [options.serviceName] - The name of the service to configure
   * @param {Authenticator} [options.authenticator] - The Authenticator object used to authenticate requests to the service
   * @param {string} [options.serviceUrl] - The base URL for the service
   * @returns {HealthcheckVsiV1}
   */

  public static newInstance(options: UserOptions): HealthcheckVsiV1 {
    options = options || {};

    if (!options.serviceName) {
      options.serviceName = this.DEFAULT_SERVICE_NAME;
    }
    if (!options.authenticator) {
      options.authenticator = getAuthenticatorFromEnvironment(options.serviceName);
    }
    const service = new HealthcheckVsiV1(options);
    service.configureService(options.serviceName);
    if (options.serviceUrl) {
      service.setServiceUrl(options.serviceUrl);
    }
    return service;
  }

  /**
   * Construct a HealthcheckVsiV1 object.
   *
   * @param {Object} options - Options for the service.
   * @param {string} [options.serviceUrl] - The base URL for the service
   * @param {OutgoingHttpHeaders} [options.headers] - Default headers that shall be included with every request to the service.
   * @param {Authenticator} options.authenticator - The Authenticator object used to authenticate requests to the service
   * @constructor
   * @returns {HealthcheckVsiV1}
   */
  constructor(options: UserOptions) {
    options = options || {};

    super(options);
    if (options.serviceUrl) {
      this.setServiceUrl(options.serviceUrl);
    } else {
      this.setServiceUrl(HealthcheckVsiV1.DEFAULT_SERVICE_URL);
    }
  }

  /*************************
   * healthcheckVSI
   ************************/

  /**
   * Edit Healthcheck VSI.
   *
   * Edit healthcheck VSI document in cloudant.
   *
   * @param {Object} params - The parameters to send to the service.
   * @param {string} params.vsiDocId - The healthcheck VSI document ID.
   * @param {string} [params.vsiId] - RIAS VSI instance ID.
   * @param {string} [params.state] - State of the Healthcheck VSI.
   * @param {string} [params.managementAddress] - Management address of the healthcheck VSI.
   * @param {string} [params.managementSubnet] - RIAS subnet ID for the management address.
   * @param {string} [params.name] - RIAS VSI name.
   * @param {string} [params.loginCredentials] - Login credential.
   * @param {string} [params.region] - VPC region.
   * @param {string} [params.az] - VPC availability zone.
   * @param {CustomNetwork[]} [params.customerNetworks] - List of customer networks attached to the Healthcheck VSI.
   * @param {string} [params.performanceProfile] - The performance profile name of VSI.
   * @param {string} [params.xCorrelationId] - Uniquely identifying a request.
   * @param {OutgoingHttpHeaders} [params.headers] - Custom request headers
   * @returns {Promise<HealthcheckVsiV1.Response<HealthcheckVsiV1.HealthcheckVsi>>}
   */
  public editHealtcheckVsi(
    params: HealthcheckVsiV1.EditHealtcheckVsiParams
  ): Promise<HealthcheckVsiV1.Response<HealthcheckVsiV1.HealthcheckVsi>> {
    const _params = { ...params };
    const _requiredParams = ['vsiDocId'];
    const _validParams = ['vsiDocId', 'vsiId', 'state', 'managementAddress', 'managementSubnet', 'name', 'loginCredentials', 'region', 'az', 'customerNetworks', 'performanceProfile', 'xCorrelationId', 'signal', 'headers'];
    const _validationErrors = validateParams(_params, _requiredParams, _validParams);
    if (_validationErrors) {
      return Promise.reject(_validationErrors);
    }

    const body = {
      'vsi_id': _params.vsiId,
      'state': _params.state,
      'management_address': _params.managementAddress,
      'management_subnet': _params.managementSubnet,
      'name': _params.name,
      'login_credentials': _params.loginCredentials,
      'region': _params.region,
      'az': _params.az,
      'customer_networks': _params.customerNetworks,
      'performance_profile': _params.performanceProfile,
    };

    const path = {
      'vsi_doc_id': _params.vsiDocId,
    };

    const sdkHeaders = getSdkHeaders(HealthcheckVsiV1.DEFAULT_SERVICE_NAME, 'v1', 'editHealtcheckVsi');

    const parameters = {
      options: {
        url: '/healthcheck/vsi/{vsi_doc_id}',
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
            'X-Correlation-ID': _params.xCorrelationId,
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
   * originHealthcheckStatus
   ************************/

  /**
   * Update healthcheck status of an origin.
   *
   * Update healthcheck status of an origin.
   *
   * @param {Object} params - The parameters to send to the service.
   * @param {string} params.vsiDocId - The healthcheck VSI document ID.
   * @param {string} params.originDocId - Origin document ID.
   * @param {string} [params.status] - healthcheck status.
   * @param {string} [params.healthFailureReason] - healthcheck failure reason code (TODO - may add other codes in
   * future), 'SUCCESS' is the only reason code applicable to status 'UP'.
   * @param {string} [params.xCorrelationId] - Uniquely identifying a request.
   * @param {OutgoingHttpHeaders} [params.headers] - Custom request headers
   * @returns {Promise<HealthcheckVsiV1.Response<HealthcheckVsiV1.HealthcheckOrigin>>}
   */
  public updateOriginStatus(
    params: HealthcheckVsiV1.UpdateOriginStatusParams
  ): Promise<HealthcheckVsiV1.Response<HealthcheckVsiV1.HealthcheckOrigin>> {
    const _params = { ...params };
    const _requiredParams = ['vsiDocId', 'originDocId'];
    const _validParams = ['vsiDocId', 'originDocId', 'status', 'healthFailureReason', 'xCorrelationId', 'signal', 'headers'];
    const _validationErrors = validateParams(_params, _requiredParams, _validParams);
    if (_validationErrors) {
      return Promise.reject(_validationErrors);
    }

    const body = {
      'status': _params.status,
      'health_failure_reason': _params.healthFailureReason,
    };

    const path = {
      'vsi_doc_id': _params.vsiDocId,
      'origin_doc_id': _params.originDocId,
    };

    const sdkHeaders = getSdkHeaders(HealthcheckVsiV1.DEFAULT_SERVICE_NAME, 'v1', 'updateOriginStatus');

    const parameters = {
      options: {
        url: '/healthcheck/vsi/{vsi_doc_id}/origins/{origin_doc_id}',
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
            'X-Correlation-ID': _params.xCorrelationId,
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
   * applicationStatus
   ************************/

  /**
   * Update status of an application.
   *
   * Update status of an application.
   *
   * @param {Object} params - The parameters to send to the service.
   * @param {string} params.vsiDocId - The healthcheck VSI document ID.
   * @param {string} [params.application] - The type of the application.
   * @param {boolean} [params.health] - Whether the application is healthy.
   * @param {string} [params.subnetCrn] - The customer subnet CRN of the VSI that the application resides in.
   * @param {string} [params.xCorrelationId] - Uniquely identifying a request.
   * @param {OutgoingHttpHeaders} [params.headers] - Custom request headers
   * @returns {Promise<HealthcheckVsiV1.Response<HealthcheckVsiV1.AppStatus>>}
   */
  public updateAppStatus(
    params: HealthcheckVsiV1.UpdateAppStatusParams
  ): Promise<HealthcheckVsiV1.Response<HealthcheckVsiV1.AppStatus>> {
    const _params = { ...params };
    const _requiredParams = ['vsiDocId'];
    const _validParams = ['vsiDocId', 'application', 'health', 'subnetCrn', 'xCorrelationId', 'signal', 'headers'];
    const _validationErrors = validateParams(_params, _requiredParams, _validParams);
    if (_validationErrors) {
      return Promise.reject(_validationErrors);
    }

    const body = {
      'application': _params.application,
      'health': _params.health,
      'subnet_crn': _params.subnetCrn,
    };

    const path = {
      'vsi_doc_id': _params.vsiDocId,
    };

    const sdkHeaders = getSdkHeaders(HealthcheckVsiV1.DEFAULT_SERVICE_NAME, 'v1', 'updateAppStatus');

    const parameters = {
      options: {
        url: '/healthcheck/vsi/{vsi_doc_id}/application',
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
            'X-Correlation-ID': _params.xCorrelationId,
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

namespace HealthcheckVsiV1 {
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

  /** Parameters for the `editHealtcheckVsi` operation. */
  export interface EditHealtcheckVsiParams extends DefaultParams {
    /** The healthcheck VSI document ID. */
    vsiDocId: string;
    /** RIAS VSI instance ID. */
    vsiId?: string;
    /** State of the Healthcheck VSI. */
    state?: EditHealtcheckVsiConstants.State | string;
    /** Management address of the healthcheck VSI. */
    managementAddress?: string;
    /** RIAS subnet ID for the management address. */
    managementSubnet?: string;
    /** RIAS VSI name. */
    name?: string;
    /** Login credential. */
    loginCredentials?: string;
    /** VPC region. */
    region?: string;
    /** VPC availability zone. */
    az?: string;
    /** List of customer networks attached to the Healthcheck VSI. */
    customerNetworks?: CustomNetwork[];
    /** The performance profile name of VSI. */
    performanceProfile?: EditHealtcheckVsiConstants.PerformanceProfile | string;
    /** Uniquely identifying a request. */
    xCorrelationId?: string;
  }

  /** Constants for the `editHealtcheckVsi` operation. */
  export namespace EditHealtcheckVsiConstants {
    /** State of the Healthcheck VSI. */
    export enum State {
      UP = 'UP',
      DOWN = 'DOWN',
      PROVISIONING = 'PROVISIONING',
      DEPROVISIONING = 'DEPROVISIONING',
      INIT = 'INIT',
      DELETED = 'DELETED',
    }
    /** The performance profile name of VSI. */
    export enum PerformanceProfile {
      BX2_2X8 = 'bx2-2x8',
      BX2_8X32 = 'bx2-8x32',
      BX2_16X64 = 'bx2-16x64',
    }
  }

  /** Parameters for the `updateOriginStatus` operation. */
  export interface UpdateOriginStatusParams extends DefaultParams {
    /** The healthcheck VSI document ID. */
    vsiDocId: string;
    /** Origin document ID. */
    originDocId: string;
    /** healthcheck status. */
    status?: UpdateOriginStatusConstants.Status | string;
    /** healthcheck failure reason code (TODO - may add other codes in future), 'SUCCESS' is the only reason code
     *  applicable to status 'UP'.
     */
    healthFailureReason?: UpdateOriginStatusConstants.HealthFailureReason | string;
    /** Uniquely identifying a request. */
    xCorrelationId?: string;
  }

  /** Constants for the `updateOriginStatus` operation. */
  export namespace UpdateOriginStatusConstants {
    /** healthcheck status. */
    export enum Status {
      UP = 'UP',
      DOWN = 'DOWN',
    }
    /** healthcheck failure reason code (TODO - may add other codes in future), 'SUCCESS' is the only reason code applicable to status 'UP'. */
    export enum HealthFailureReason {
      SUCCESS = 'SUCCESS',
      L3_UNREACHABLE = 'L3_UNREACHABLE',
      TCP_CONNECTION_TIMEOUT = 'TCP_CONNECTION_TIMEOUT',
      TCP_CONNECTION_RESET = 'TCP_CONNECTION_RESET',
      HTTP_RESPONSE_CODE_MISMATCH = 'HTTP_RESPONSE_CODE_MISMATCH',
      HTTP_RESPONSE_BODY_UNEXPECTED = 'HTTP_RESPONSE_BODY_UNEXPECTED',
      HTTP_REDIRECTION_FAILURE = 'HTTP_REDIRECTION_FAILURE',
      HTTP_REQUEST_TIMEOUT = 'HTTP_REQUEST_TIMEOUT',
      HTTPS_INSECURE_SSL = 'HTTPS_INSECURE_SSL',
    }
  }

  /** Parameters for the `updateAppStatus` operation. */
  export interface UpdateAppStatusParams extends DefaultParams {
    /** The healthcheck VSI document ID. */
    vsiDocId: string;
    /** The type of the application. */
    application?: UpdateAppStatusConstants.Application | string;
    /** Whether the application is healthy. */
    health?: boolean;
    /** The customer subnet CRN of the VSI that the application resides in. */
    subnetCrn?: string;
    /** Uniquely identifying a request. */
    xCorrelationId?: string;
  }

  /** Constants for the `updateAppStatus` operation. */
  export namespace UpdateAppStatusConstants {
    /** The type of the application. */
    export enum Application {
      CUSTOM_RESOLVER = 'custom-resolver',
    }
  }

  /*************************
   * model interfaces
   ************************/

  /**
   * Application status.
   */
  export interface AppStatus {
    /** The type of the application. */
    application: AppStatus.Constants.Application | string;
    /** Whether the application is healthy. */
    health: boolean;
    /** The customer subnet CRN of the VSI that the application resides in. */
    subnet_crn: string;
  }
  export namespace AppStatus {
    export namespace Constants {
      /** The type of the application. */
      export enum Application {
        CUSTOM_RESOLVER = 'custom-resolver',
      }
    }
  }

  /**
   * Customer network attached to a a healthcheck VSI.
   */
  export interface CustomNetwork {
    /** The VPC CRN that the customer network resides in. */
    vpc?: string;
    /** RIAS subnet ID of the customer network. */
    id?: string;
    /** IPv4 CIDR block allocated to the customer network. */
    ipv4_cidr_block?: string;
    /** The interface address attached to healthcheck VSI in the customer network. */
    ipv4_address?: string;
  }

  /**
   * Origin healthy status.
   */
  export interface HealthcheckOrigin {
    /** healthcheck status. */
    status: HealthcheckOrigin.Constants.Status | string;
    /** healthcheck failure reason code (TODO - may add other codes in future), 'SUCCESS' is the only reason code
     *  applicable to status 'UP'.
     */
    health_failure_reason: HealthcheckOrigin.Constants.HealthFailureReason | string;
  }
  export namespace HealthcheckOrigin {
    export namespace Constants {
      /** healthcheck status. */
      export enum Status {
        UP = 'UP',
        DOWN = 'DOWN',
      }
      /** healthcheck failure reason code (TODO - may add other codes in future), 'SUCCESS' is the only reason code applicable to status 'UP'. */
      export enum HealthFailureReason {
        SUCCESS = 'SUCCESS',
        L3_UNREACHABLE = 'L3_UNREACHABLE',
        TCP_CONNECTION_TIMEOUT = 'TCP_CONNECTION_TIMEOUT',
        TCP_CONNECTION_RESET = 'TCP_CONNECTION_RESET',
        HTTP_RESPONSE_CODE_MISMATCH = 'HTTP_RESPONSE_CODE_MISMATCH',
        HTTP_RESPONSE_BODY_UNEXPECTED = 'HTTP_RESPONSE_BODY_UNEXPECTED',
        HTTP_REDIRECTION_FAILURE = 'HTTP_REDIRECTION_FAILURE',
        HTTP_REQUEST_TIMEOUT = 'HTTP_REQUEST_TIMEOUT',
        HTTPS_INSECURE_SSL = 'HTTPS_INSECURE_SSL',
      }
    }
  }

  /**
   * Healthcheck VSI details.
   */
  export interface HealthcheckVsi {
    /** Unique identifier of a healthcheck VSI document in cloudant. */
    id?: string;
    /** the time when a DNS zone is created. */
    created_on?: string;
    /** the recent time when a DNS zone is modified. */
    modified_on?: string;
    /** RIAS VSI instance ID. */
    vsi_id?: string;
    /** State of the Healthcheck VSI. */
    state?: HealthcheckVsi.Constants.State | string;
    /** Management address of the healthcheck VSI. */
    management_address?: string;
    /** RIAS subnet ID for the management address. */
    management_subnet?: string;
    /** RIAS VSI name. */
    name?: string;
    /** Login credential. */
    login_credentials?: string;
    /** VPC region. */
    region?: string;
    /** VPC availability zone. */
    az?: string;
    /** List of customer networks attached to the Healthcheck VSI. */
    customer_networks?: CustomNetwork[];
    /** The performance profile name of VSI. */
    performance_profile?: HealthcheckVsi.Constants.PerformanceProfile | string;
  }
  export namespace HealthcheckVsi {
    export namespace Constants {
      /** State of the Healthcheck VSI. */
      export enum State {
        UP = 'UP',
        DOWN = 'DOWN',
        PROVISIONING = 'PROVISIONING',
        DEPROVISIONING = 'DEPROVISIONING',
        INIT = 'INIT',
        DELETED = 'DELETED',
      }
      /** The performance profile name of VSI. */
      export enum PerformanceProfile {
        BX2_2X8 = 'bx2-2x8',
        BX2_8X32 = 'bx2-8x32',
        BX2_16X64 = 'bx2-16x64',
      }
    }
  }
}

export = HealthcheckVsiV1;
