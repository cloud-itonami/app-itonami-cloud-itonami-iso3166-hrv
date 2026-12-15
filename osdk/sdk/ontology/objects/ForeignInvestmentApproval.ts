import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { OperatorEntity } from './OperatorEntity.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace ForeignInvestmentApproval {
  export type PropertyKeys =
    | 'approvalId'
    | 'createdAt'
    | 'decisionDate'
    | 'egressPermitted'
    | 'entityId'
    | 'executionMode'
    | 'governanceStatus'
    | 'reviewingMinistry'
    | 'securityScreeningRequired'
    | 'status'
    | 'submissionDate'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly applicantOperator: $SingleLinkAccessor<OperatorEntity>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'ApprovalId'
     */
    readonly approvalId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DecisionDate'
     */
    readonly decisionDate: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EntityId'
     */
    readonly entityId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ReviewingMinistry'
     */
    readonly reviewingMinistry: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SecurityScreeningRequired'
     */
    readonly securityScreeningRequired: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Status'
     */
    readonly status: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SubmissionDate'
     */
    readonly submissionDate: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<ForeignInvestmentApproval, ForeignInvestmentApproval.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ForeignInvestmentApproval.Props = keyof ForeignInvestmentApproval.Props,
  > = $Osdk.Instance<ForeignInvestmentApproval, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ForeignInvestmentApproval.Props = keyof ForeignInvestmentApproval.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface ForeignInvestmentApproval extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'ForeignInvestmentApproval';
  primaryKeyApiName: 'approvalId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: ForeignInvestmentApproval.ObjectSet;
    props: ForeignInvestmentApproval.Props;
    linksType: ForeignInvestmentApproval.Links;
    strictProps: ForeignInvestmentApproval.StrictProps;
    requiredProps: 'approvalId';
    apiName: 'ForeignInvestmentApproval';
    description: 'An approval record under Zakon o provjeri stranih ulaganja (NN 136/2025) implementing EU Regulation 2019/452.';
    displayName: 'Foreign Investment Approval';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      applicantOperator: $ObjectMetadata.Link<OperatorEntity, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'approvalId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'ApprovalId'
       */
      approvalId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DecisionDate'
       */
      decisionDate: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EntityId'
       */
      entityId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ReviewingMinistry'
       */
      reviewingMinistry: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SecurityScreeningRequired'
       */
      securityScreeningRequired: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Status'
       */
      status: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SubmissionDate'
       */
      submissionDate: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.ForeignInvestmentApproval';
    status: 'ACTIVE';
    titleProperty: 'approvalId';
    type: 'object';
    visibility: undefined;
  };
}

export const ForeignInvestmentApproval = {
  type: 'object',
  apiName: 'ForeignInvestmentApproval',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'approvalId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.ForeignInvestmentApproval',
  },
} satisfies ForeignInvestmentApproval & { internalDoNotUseMetadata: { rid: string } } as ForeignInvestmentApproval;
