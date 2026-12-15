import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace monitorRegulatoryChange {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    affectedObligations: {
      displayName: 'AffectedObligations';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    changeDescription: {
      displayName: 'ChangeDescription';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    changeId: {
      displayName: 'ChangeId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    effectiveDate: {
      displayName: 'EffectiveDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isMonitored: {
      displayName: 'IsMonitored';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    sourcePublication: {
      displayName: 'SourcePublication';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Register and activate monitoring for a new regulatory change affecting compliance obligations.
   */
  export interface Params {
    readonly affectedObligations: ActionParam.PrimitiveType<'integer'>;

    readonly changeDescription: ActionParam.PrimitiveType<'string'>;

    readonly changeId: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly effectiveDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isMonitored?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly sourcePublication?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Register and activate monitoring for a new regulatory change affecting compliance obligations.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: monitorRegulatoryChange.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<monitorRegulatoryChange.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Register and activate monitoring for a new regulatory change affecting compliance obligations.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"integer">} affectedObligations
 * @param {ActionParam.PrimitiveType<"string">} changeDescription
 * @param {ActionParam.PrimitiveType<"string">} changeId
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"timestamp">} effectiveDate
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isMonitored]
 * @param {ActionParam.PrimitiveType<"string">} [sourcePublication]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface monitorRegulatoryChange extends ActionDefinition<monitorRegulatoryChange.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'monitorRegulatoryChange';
    description: 'Register and activate monitoring for a new regulatory change affecting compliance obligations.';
    displayName: 'Monitor Regulatory Change';
    modifiedEntities: {
      RegulatoryChange: {
        created: true;
        modified: false;
      };
    };
    parameters: monitorRegulatoryChange.ParamsDefinition;
    rid: 'ri.action.monitor-regulatory-change';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'monitor-regulatory-change';

    signatures: monitorRegulatoryChange.Signatures;
  };
  apiName: 'monitorRegulatoryChange';
  type: 'action';
  unsanitizedApiName: 'monitor-regulatory-change';
  osdkMetadata: typeof $osdkMetadata;
}

export const monitorRegulatoryChange: monitorRegulatoryChange = {
  apiName: 'monitorRegulatoryChange',
  type: 'action',
  unsanitizedApiName: 'monitor-regulatory-change',
  osdkMetadata: $osdkMetadata,
};
