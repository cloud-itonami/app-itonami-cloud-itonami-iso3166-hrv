import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace submitForeignInvestmentApproval {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    approvalId: {
      displayName: 'ApprovalId';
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
    decisionDate: {
      displayName: 'DecisionDate';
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
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: true;
      type: 'string';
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
    reviewingMinistry: {
      displayName: 'ReviewingMinistry';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    securityScreeningRequired: {
      displayName: 'SecurityScreeningRequired';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    status: {
      displayName: 'Status';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    submissionDate: {
      displayName: 'SubmissionDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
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
   * Submit a foreign investment approval application under NN 136/2025 for an operator entity.
   */
  export interface Params {
    readonly approvalId: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly decisionDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId?: ActionParam.PrimitiveType<'string'> | null;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly reviewingMinistry?: ActionParam.PrimitiveType<'string'> | null;

    readonly securityScreeningRequired?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly status: ActionParam.PrimitiveType<'string'>;

    readonly submissionDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Submit a foreign investment approval application under NN 136/2025 for an operator entity.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: submitForeignInvestmentApproval.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<submitForeignInvestmentApproval.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Submit a foreign investment approval application under NN 136/2025 for an operator entity.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} approvalId
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"timestamp">} decisionDate
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} [entityId]
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [reviewingMinistry]
 * @param {ActionParam.PrimitiveType<"boolean">} [securityScreeningRequired]
 * @param {ActionParam.PrimitiveType<"string">} status
 * @param {ActionParam.PrimitiveType<"timestamp">} submissionDate
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface submitForeignInvestmentApproval extends ActionDefinition<submitForeignInvestmentApproval.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'submitForeignInvestmentApproval';
    description: 'Submit a foreign investment approval application under NN 136/2025 for an operator entity.';
    displayName: 'Submit Foreign Investment Approval';
    modifiedEntities: {
      ForeignInvestmentApproval: {
        created: true;
        modified: false;
      };
    };
    parameters: submitForeignInvestmentApproval.ParamsDefinition;
    rid: 'ri.action.submit-foreign-investment-approval';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'submit-foreign-investment-approval';

    signatures: submitForeignInvestmentApproval.Signatures;
  };
  apiName: 'submitForeignInvestmentApproval';
  type: 'action';
  unsanitizedApiName: 'submit-foreign-investment-approval';
  osdkMetadata: typeof $osdkMetadata;
}

export const submitForeignInvestmentApproval: submitForeignInvestmentApproval = {
  apiName: 'submitForeignInvestmentApproval',
  type: 'action',
  unsanitizedApiName: 'submit-foreign-investment-approval',
  osdkMetadata: $osdkMetadata,
};
