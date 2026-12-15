import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace escalateCaseFile {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    attorneyProvenance: {
      displayName: 'AttorneyProvenance';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    docketStatus: {
      displayName: 'DocketStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
      nullable: false;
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
    intakeDate: {
      displayName: 'IntakeDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    isEscalated: {
      displayName: 'IsEscalated';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    matterNumber: {
      displayName: 'MatterNumber';
      multiplicity: false;
      nullable: false;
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
   * Flag a case file for human-in-the-loop review when the governor detects a hard invariant violation or escalation threshold.
   */
  export interface Params {
    readonly attorneyProvenance?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly docketStatus: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly intakeDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly isEscalated?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly matterNumber: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Flag a case file for human-in-the-loop review when the governor detects a hard invariant violation or escalation threshold.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: escalateCaseFile.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<escalateCaseFile.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Flag a case file for human-in-the-loop review when the governor detects a hard invariant violation or escalation threshold.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [attorneyProvenance]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} docketStatus
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} intakeDate
 * @param {ActionParam.PrimitiveType<"boolean">} [isEscalated]
 * @param {ActionParam.PrimitiveType<"string">} matterNumber
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface escalateCaseFile extends ActionDefinition<escalateCaseFile.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'escalateCaseFile';
    description: 'Flag a case file for human-in-the-loop review when the governor detects a hard invariant violation or escalation threshold.';
    displayName: 'Escalate Case File';
    modifiedEntities: {
      CaseFile: {
        created: true;
        modified: false;
      };
    };
    parameters: escalateCaseFile.ParamsDefinition;
    rid: 'ri.action.escalate-case-file';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'escalate-case-file';

    signatures: escalateCaseFile.Signatures;
  };
  apiName: 'escalateCaseFile';
  type: 'action';
  unsanitizedApiName: 'escalate-case-file';
  osdkMetadata: typeof $osdkMetadata;
}

export const escalateCaseFile: escalateCaseFile = {
  apiName: 'escalateCaseFile',
  type: 'action',
  unsanitizedApiName: 'escalate-case-file',
  osdkMetadata: $osdkMetadata,
};
