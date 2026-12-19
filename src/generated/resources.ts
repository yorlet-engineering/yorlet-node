// Generated from the OpenAPI spec. Do not edit: changes are overwritten when the SDK is regenerated.
import type { Core, RequestOptions } from '../core/http';
import type { PagePromise } from '../core/pagination';
import { APIResource } from '../core/resource';
import { operations } from './operations';
import type * as T from './types';

export class AccountCollectionSubscriptionsResource extends APIResource {
  /**
   * Cancel an account collection subscription
   *
   * Cancels an account collection subscription.
   */
  cancel(params: T.AccountCollectionSubscriptionsCancelParams, options?: RequestOptions): Promise<T.AccountCollectionSubscriptionsCancelResponse> {
    return this.core.call(operations.account_collection_subscriptions_cancel, params, options);
  }

  /**
   * Create an account collection subscription
   *
   * Creates a new account collection subscription.
   */
  create(params: T.AccountCollectionSubscriptionsCreateParams, options?: RequestOptions): Promise<T.AccountCollectionSubscriptionsCreateResponse> {
    return this.core.call(operations.account_collection_subscriptions_create, params, options);
  }

  /**
   * List all account collection subscriptions
   *
   * Returns a list of account collection subscriptions. The account collection subscriptions are returned sorted by creation date, with the most recent appearing first.
   */
  list(params: T.AccountCollectionSubscriptionsListParams = {}, options?: RequestOptions): PagePromise<T.AccountCollectionSubscriptionsListResponse> {
    return this.core.paginate(operations.account_collection_subscriptions_list, params, options);
  }

  /**
   * Retrieve an account collection subscription
   *
   * Retrieves the account collection subscription with the given ID.
   */
  retrieve(params: T.AccountCollectionSubscriptionsRetrieveParams, options?: RequestOptions): Promise<T.AccountCollectionSubscriptionsRetrieveResponse> {
    return this.core.call(operations.account_collection_subscriptions_retrieve, params, options);
  }
}

export class AccountCollectionsResource extends APIResource {
  /**
   * Approve an account collection
   *
   * Approves a pending account collection.
   */
  approve(params: T.AccountCollectionsApproveParams, options?: RequestOptions): Promise<T.AccountCollectionsApproveResponse> {
    return this.core.call(operations.account_collections_approve, params, options);
  }

  /**
   * Cancel an account collection
   *
   * Cancels a pending account collection.
   */
  cancel(params: T.AccountCollectionsCancelParams, options?: RequestOptions): Promise<T.AccountCollectionsCancelResponse> {
    return this.core.call(operations.account_collections_cancel, params, options);
  }

  /**
   * Create an account collection
   *
   * Creates a new account collection.
   */
  create(params: T.AccountCollectionsCreateParams, options?: RequestOptions): Promise<T.AccountCollectionsCreateResponse> {
    return this.core.call(operations.account_collections_create, params, options);
  }

  /**
   * List all account collections
   *
   * Returns a list of account collections. The account collections are returned sorted by creation date, with the most recent account collections appearing first.
   */
  list(params: T.AccountCollectionsListParams = {}, options?: RequestOptions): PagePromise<T.AccountCollectionsListResponse> {
    return this.core.paginate(operations.account_collections_list, params, options);
  }

  /**
   * Retrieve an account collection
   *
   * Retrieves the account collection with the given ID.
   */
  retrieve(params: T.AccountCollectionsRetrieveParams, options?: RequestOptions): Promise<T.AccountCollectionsRetrieveResponse> {
    return this.core.call(operations.account_collections_retrieve, params, options);
  }
}

export class ApplicationConfigurationsResource extends APIResource {
  /**
   * Create an application configuration
   *
   * Create an application configuration
   */
  create(params: T.ApplicationConfigurationsCreateParams, options?: RequestOptions): Promise<T.ApplicationConfigurationsCreateResponse> {
    return this.core.call(operations.application_configurations_create, params, options);
  }

  /**
   * List all application configurations
   *
   * List all application configurations
   */
  list(params: T.ApplicationConfigurationsListParams = {}, options?: RequestOptions): PagePromise<T.ApplicationConfigurationsListResponse> {
    return this.core.paginate(operations.application_configurations_list, params, options);
  }

  /**
   * Retrieve an application configuration
   *
   * Retrieve an application configuration
   */
  retrieve(params: T.ApplicationConfigurationsRetrieveParams, options?: RequestOptions): Promise<T.ApplicationConfigurationsRetrieveResponse> {
    return this.core.call(operations.application_configurations_retrieve, params, options);
  }

  /**
   * Update an application configuration
   *
   * Update an application configuration
   */
  update(params: T.ApplicationConfigurationsUpdateParams, options?: RequestOptions): Promise<T.ApplicationConfigurationsUpdateResponse> {
    return this.core.call(operations.application_configurations_update, params, options);
  }
}

export class ApplicationSessionsResource extends APIResource {
  /**
   * Create an application session
   *
   * Creates a new application session for the specified application.
   */
  create(params: T.ApplicationSessionsCreateParams, options?: RequestOptions): Promise<T.ApplicationSessionsCreateResponse> {
    return this.core.call(operations.application_sessions_create, params, options);
  }
}

export class ApplicationsResource extends APIResource {
  readonly events: ApplicationsEventsResource;

  constructor(core: Core) {
    super(core);
    this.events = new ApplicationsEventsResource(core);
  }

  /** Accept an application */
  accept(params: T.ApplicationsAcceptParams, options?: RequestOptions): Promise<T.ApplicationsAcceptResponse> {
    return this.core.call(operations.applications_accept, params, options);
  }

  /** Cancel an application */
  cancel(params: T.ApplicationsCancelParams, options?: RequestOptions): Promise<T.ApplicationsCancelResponse> {
    return this.core.call(operations.applications_cancel, params, options);
  }

  /** Complete an application */
  complete(params: T.ApplicationsCompleteParams, options?: RequestOptions): Promise<T.ApplicationsCompleteResponse> {
    return this.core.call(operations.applications_complete, params, options);
  }

  /** Create an application */
  create(params: T.ApplicationsCreateParams, options?: RequestOptions): Promise<T.ApplicationsCreateResponse> {
    return this.core.call(operations.applications_create, params, options);
  }

  /**
   * List all applications
   *
   * Returns a list of applications. Supports filtering by assignee, building, customer, status, type, unit, and current step. Pass `unassigned` as the assignee to return applications with no assignee.
   */
  list(params: T.ApplicationsListParams = {}, options?: RequestOptions): PagePromise<T.ApplicationsListResponse> {
    return this.core.paginate(operations.applications_list, params, options);
  }

  /** List all applicants for an application */
  listApplicants(params: T.ApplicationsListApplicantsParams, options?: RequestOptions): PagePromise<T.ApplicationsListApplicantsResponse> {
    return this.core.paginate(operations.applications_list_applicants, params, options);
  }

  /** Mark an applicant as paid */
  markApplicantPaid(params: T.ApplicationsMarkApplicantPaidParams, options?: RequestOptions): Promise<T.ApplicationsMarkApplicantPaidResponse> {
    return this.core.call(operations.applications_mark_applicant_paid, params, options);
  }

  /**
   * Progress an application
   *
   * Advance the application to the next step. Used to progress past waitpoints in configuration mode.
   */
  progress(params: T.ApplicationsProgressParams, options?: RequestOptions): Promise<T.ApplicationsProgressResponse> {
    return this.core.call(operations.applications_progress, params, options);
  }

  /** Retrieve an application */
  retrieve(params: T.ApplicationsRetrieveParams, options?: RequestOptions): Promise<T.ApplicationsRetrieveResponse> {
    return this.core.call(operations.applications_retrieve, params, options);
  }

  /** Retrieve an applicant */
  retrieveApplicant(params: T.ApplicationsRetrieveApplicantParams, options?: RequestOptions): Promise<T.ApplicationsRetrieveApplicantResponse> {
    return this.core.call(operations.applications_retrieve_applicant, params, options);
  }

  /**
   * Revert a step
   *
   * Roll back a skipped step, or a complete money step whose requirements are no longer met, so the application re-enters it. Configuration mode only.
   */
  revertStep(params: T.ApplicationsRevertStepParams, options?: RequestOptions): Promise<T.ApplicationsRevertStepResponse> {
    return this.core.call(operations.applications_revert_step, params, options);
  }

  /**
   * Skip an applicant's checkout
   *
   * Skips the applicant's checkout for a `checkout_session` configuration step. A skipped applicant counts as done, and any open checkout session for them is canceled.
   */
  skipApplicantCheckout(params: T.ApplicationsSkipApplicantCheckoutParams, options?: RequestOptions): Promise<T.ApplicationsSkipApplicantCheckoutResponse> {
    return this.core.call(operations.applications_skip_applicant_checkout, params, options);
  }

  /** Update an application */
  update(params: T.ApplicationsUpdateParams, options?: RequestOptions): Promise<T.ApplicationsUpdateResponse> {
    return this.core.call(operations.applications_update, params, options);
  }

  /** Update an applicant */
  updateApplicant(params: T.ApplicationsUpdateApplicantParams, options?: RequestOptions): Promise<T.ApplicationsUpdateApplicantResponse> {
    return this.core.call(operations.applications_update_applicant, params, options);
  }
}

export class ApplicationsEventsResource extends APIResource {
  /** Create an application event */
  create(params: T.ApplicationsEventsCreateParams, options?: RequestOptions): Promise<T.ApplicationsEventsCreateResponse> {
    return this.core.call(operations.applications_events_create, params, options);
  }

  /** List all application events */
  list(params: T.ApplicationsEventsListParams, options?: RequestOptions): PagePromise<T.ApplicationsEventsListResponse> {
    return this.core.paginate(operations.applications_events_list, params, options);
  }
}

export class BalanceResource extends APIResource {
  /**
   * Retrieve balance
   *
   * Retrieves the current account balance, based on the authentication that was used to make the request.
   */
  retrieve(params: T.BalanceRetrieveParams = {}, options?: RequestOptions): Promise<T.BalanceRetrieveResponse> {
    return this.core.call(operations.balance_retrieve, params, options);
  }

  /**
   * Retrieve owner balance
   *
   * Retrieves the current owner balance for an owner on the account.
   */
  retrieveOwners(params: T.BalanceRetrieveOwnersParams = {}, options?: RequestOptions): Promise<T.BalanceRetrieveOwnersResponse> {
    return this.core.call(operations.balance_retrieve_owners, params, options);
  }
}

export class BalanceTransactionsResource extends APIResource {
  /**
   * List all balance transactions
   *
   * Returns a list of balance transactions. They are returned sorted by creation date, with the most recent transactions appearing first.
   */
  list(params: T.BalanceTransactionsListParams = {}, options?: RequestOptions): PagePromise<T.BalanceTransactionsListResponse> {
    return this.core.paginate(operations.balance_transactions_list, params, options);
  }
}

export class BuildingsResource extends APIResource {
  /**
   * Create a building viewing booking link
   *
   * Returns the public viewing booking URL for the building, minting a stable token the first time it is requested.
   */
  bookingLink(params: T.BuildingsBookingLinkParams, options?: RequestOptions): Promise<T.BuildingsBookingLinkResponse> {
    return this.core.call(operations.buildings_booking_link, params, options);
  }

  /** Create a building */
  create(params: T.BuildingsCreateParams, options?: RequestOptions): Promise<T.BuildingsCreateResponse> {
    return this.core.call(operations.buildings_create, params, options);
  }

  /** Delete a building */
  delete(params: T.BuildingsDeleteParams, options?: RequestOptions): Promise<T.BuildingsDeleteResponse> {
    return this.core.call(operations.buildings_delete, params, options);
  }

  /** List all buildings */
  list(params: T.BuildingsListParams = {}, options?: RequestOptions): PagePromise<T.BuildingsListResponse> {
    return this.core.paginate(operations.buildings_list, params, options);
  }

  /** Retrieve a building */
  retrieve(params: T.BuildingsRetrieveParams, options?: RequestOptions): Promise<T.BuildingsRetrieveResponse> {
    return this.core.call(operations.buildings_retrieve, params, options);
  }

  /** Update a building */
  update(params: T.BuildingsUpdateParams, options?: RequestOptions): Promise<T.BuildingsUpdateResponse> {
    return this.core.call(operations.buildings_update, params, options);
  }
}

export class CheckoutSessionsResource extends APIResource {
  /**
   * Cancel a checkout session
   *
   * Cancels a checkout session.
   */
  cancel(params: T.CheckoutSessionsCancelParams, options?: RequestOptions): Promise<T.CheckoutSessionsCancelResponse> {
    return this.core.call(operations.checkout_sessions_cancel, params, options);
  }

  /**
   * Create a checkout session
   *
   * Creates a new checkout session.
   */
  create(params: T.CheckoutSessionsCreateParams, options?: RequestOptions): Promise<T.CheckoutSessionsCreateResponse> {
    return this.core.call(operations.checkout_sessions_create, params, options);
  }

  /**
   * List all checkout sessions
   *
   * Returns a list of checkout sessions. The checkout sessions are returned sorted by creation date, with the most recent checkout sessions appearing first.
   */
  list(params: T.CheckoutSessionsListParams = {}, options?: RequestOptions): PagePromise<T.CheckoutSessionsListResponse> {
    return this.core.paginate(operations.checkout_sessions_list, params, options);
  }

  /**
   * Retrieve a checkout session
   *
   * Retrieves the checkout session with the given ID.
   */
  retrieve(params: T.CheckoutSessionsRetrieveParams, options?: RequestOptions): Promise<T.CheckoutSessionsRetrieveResponse> {
    return this.core.call(operations.checkout_sessions_retrieve, params, options);
  }

  /**
   * Update a checkout session
   *
   * Updates a checkout session.
   */
  update(params: T.CheckoutSessionsUpdateParams, options?: RequestOptions): Promise<T.CheckoutSessionsUpdateResponse> {
    return this.core.call(operations.checkout_sessions_update, params, options);
  }
}

export class CouponsResource extends APIResource {
  /**
   * Create a coupon
   *
   * Create a coupon
   */
  create(params: T.CouponsCreateParams, options?: RequestOptions): Promise<T.CouponsCreateResponse> {
    return this.core.call(operations.coupons_create, params, options);
  }

  /**
   * Delete a coupon
   *
   * Delete a coupon
   */
  delete(params: T.CouponsDeleteParams, options?: RequestOptions): Promise<T.CouponsDeleteResponse> {
    return this.core.call(operations.coupons_delete, params, options);
  }

  /**
   * List all coupons
   *
   * List all coupons
   */
  list(params: T.CouponsListParams = {}, options?: RequestOptions): PagePromise<T.CouponsListResponse> {
    return this.core.paginate(operations.coupons_list, params, options);
  }

  /**
   * Retrieve a coupon
   *
   * Retrieve a coupon
   */
  retrieve(params: T.CouponsRetrieveParams, options?: RequestOptions): Promise<T.CouponsRetrieveResponse> {
    return this.core.call(operations.coupons_retrieve, params, options);
  }

  /**
   * Update a coupon
   *
   * Update a coupon
   */
  update(params: T.CouponsUpdateParams, options?: RequestOptions): Promise<T.CouponsUpdateResponse> {
    return this.core.call(operations.coupons_update, params, options);
  }
}

export class CreditGrantsResource extends APIResource {
  /**
   * Create a credit grant
   *
   * Create a credit grant
   */
  create(params: T.CreditGrantsCreateParams, options?: RequestOptions): Promise<T.CreditGrantsCreateResponse> {
    return this.core.call(operations.credit_grants_create, params, options);
  }

  /**
   * List all credit grants
   *
   * List all credit grants
   */
  list(params: T.CreditGrantsListParams = {}, options?: RequestOptions): PagePromise<T.CreditGrantsListResponse> {
    return this.core.paginate(operations.credit_grants_list, params, options);
  }

  /**
   * Retrieve a credit grant
   *
   * Retrieve a credit grant
   */
  retrieve(params: T.CreditGrantsRetrieveParams, options?: RequestOptions): Promise<T.CreditGrantsRetrieveResponse> {
    return this.core.call(operations.credit_grants_retrieve, params, options);
  }

  /**
   * Update a credit grant
   *
   * Update a credit grant
   */
  update(params: T.CreditGrantsUpdateParams, options?: RequestOptions): Promise<T.CreditGrantsUpdateResponse> {
    return this.core.call(operations.credit_grants_update, params, options);
  }

  /**
   * Void a credit grant
   *
   * Void a credit grant
   */
  void(params: T.CreditGrantsVoidParams, options?: RequestOptions): Promise<T.CreditGrantsVoidResponse> {
    return this.core.call(operations.credit_grants_void, params, options);
  }
}

export class CreditNotesResource extends APIResource {
  /** Create a credit note */
  create(params: T.CreditNotesCreateParams, options?: RequestOptions): Promise<T.CreditNotesCreateResponse> {
    return this.core.call(operations.credit_notes_create, params, options);
  }

  /** Retrieve a credit note's line items */
  lines(params: T.CreditNotesLinesParams, options?: RequestOptions): PagePromise<T.CreditNotesLinesResponse> {
    return this.core.paginate(operations.credit_notes_lines, params, options);
  }

  /** List all credit notes */
  list(params: T.CreditNotesListParams = {}, options?: RequestOptions): PagePromise<T.CreditNotesListResponse> {
    return this.core.paginate(operations.credit_notes_list, params, options);
  }

  /** Preview a credit note */
  preview(params: T.CreditNotesPreviewParams, options?: RequestOptions): Promise<T.CreditNotesPreviewResponse> {
    return this.core.call(operations.credit_notes_preview, params, options);
  }

  /** Retrieve a credit note */
  retrieve(params: T.CreditNotesRetrieveParams, options?: RequestOptions): Promise<T.CreditNotesRetrieveResponse> {
    return this.core.call(operations.credit_notes_retrieve, params, options);
  }

  /** Update a credit note */
  update(params: T.CreditNotesUpdateParams, options?: RequestOptions): Promise<T.CreditNotesUpdateResponse> {
    return this.core.call(operations.credit_notes_update, params, options);
  }

  /** Void a credit note */
  void(params: T.CreditNotesVoidParams, options?: RequestOptions): Promise<T.CreditNotesVoidResponse> {
    return this.core.call(operations.credit_notes_void, params, options);
  }
}

export class CustomerBalanceTransactionsResource extends APIResource {
  /**
   * Create a customer balance transaction
   *
   * Create a customer balance transaction
   */
  create(params: T.CustomerBalanceTransactionsCreateParams, options?: RequestOptions): Promise<T.CustomerBalanceTransactionsCreateResponse> {
    return this.core.call(operations.customer_balance_transactions_create, params, options);
  }

  /**
   * List all customer balance transactions
   *
   * List all customer balance transactions
   */
  list(params: T.CustomerBalanceTransactionsListParams = {}, options?: RequestOptions): PagePromise<T.CustomerBalanceTransactionsListResponse> {
    return this.core.paginate(operations.customer_balance_transactions_list, params, options);
  }

  /**
   * Update a customer balance transaction
   *
   * Re-scope a customer balance transaction to an application, or remove the scope.
   */
  update(params: T.CustomerBalanceTransactionsUpdateParams, options?: RequestOptions): Promise<T.CustomerBalanceTransactionsUpdateResponse> {
    return this.core.call(operations.customer_balance_transactions_update, params, options);
  }
}

export class CustomersResource extends APIResource {
  /** Create a customer */
  create(params: T.CustomersCreateParams, options?: RequestOptions): Promise<T.CustomersCreateResponse> {
    return this.core.call(operations.customers_create, params, options);
  }

  /**
   * Delete a customer
   *
   * Delete a customer. Customers that are being redacted or have already been redacted cannot be deleted. To wipe personal information while keeping records, create a redaction instead.
   */
  delete(params: T.CustomersDeleteParams, options?: RequestOptions): Promise<T.CustomersDeleteResponse> {
    return this.core.call(operations.customers_delete, params, options);
  }

  /** List all customers */
  list(params: T.CustomersListParams = {}, options?: RequestOptions): PagePromise<T.CustomersListResponse> {
    return this.core.paginate(operations.customers_list, params, options);
  }

  /** Retrieve a customer */
  retrieve(params: T.CustomersRetrieveParams, options?: RequestOptions): Promise<T.CustomersRetrieveResponse> {
    return this.core.call(operations.customers_retrieve, params, options);
  }

  /**
   * Update a customer
   *
   * Update a customer. Customers that are being redacted or have already been redacted cannot be updated.
   */
  update(params: T.CustomersUpdateParams, options?: RequestOptions): Promise<T.CustomersUpdateResponse> {
    return this.core.call(operations.customers_update, params, options);
  }
}

export class DepositsResource extends APIResource {
  readonly charges: DepositsChargesResource;

  constructor(core: Core) {
    super(core);
    this.charges = new DepositsChargesResource(core);
  }

  /**
   * Activate a deposit
   *
   * Activate a deposit.
   */
  activate(params: T.DepositsActivateParams, options?: RequestOptions): Promise<T.DepositsActivateResponse> {
    return this.core.call(operations.deposits_activate, params, options);
  }

  /**
   * Create a deposit
   *
   * Creates a new deposit.
   */
  create(params: T.DepositsCreateParams, options?: RequestOptions): Promise<T.DepositsCreateResponse> {
    return this.core.call(operations.deposits_create, params, options);
  }

  /**
   * Delete a deposit
   *
   * Deletes the deposit with the given ID.
   */
  delete(params: T.DepositsDeleteParams, options?: RequestOptions): Promise<T.DepositsDeleteResponse> {
    return this.core.call(operations.deposits_delete, params, options);
  }

  /**
   * List all deposits
   *
   * A list of deposits. The deposits are returned sorted by creation date, with the most recent deposits appearing first.
   */
  list(params: T.DepositsListParams = {}, options?: RequestOptions): PagePromise<T.DepositsListResponse> {
    return this.core.paginate(operations.deposits_list, params, options);
  }

  /**
   * Mark a deposit as returned
   *
   * Marking a deposit as returned is the final step in returning a deposit.
   */
  markReturned(params: T.DepositsMarkReturnedParams, options?: RequestOptions): Promise<T.DepositsMarkReturnedResponse> {
    return this.core.call(operations.deposits_mark_returned, params, options);
  }

  /**
   * Retrieve a deposit
   *
   * Retrieves the deposit with the given ID.
   */
  retrieve(params: T.DepositsRetrieveParams, options?: RequestOptions): Promise<T.DepositsRetrieveResponse> {
    return this.core.call(operations.deposits_retrieve, params, options);
  }

  /**
   * Return a deposit
   *
   * Return a deposit.
   */
  return(params: T.DepositsReturnParams, options?: RequestOptions): Promise<T.DepositsReturnResponse> {
    return this.core.call(operations.deposits_return, params, options);
  }

  /**
   * Mark a deposit as transferred
   *
   * Marking a deposit as transferred is the final step in activating certain deposits.
   */
  transfer(params: T.DepositsTransferParams, options?: RequestOptions): Promise<T.DepositsTransferResponse> {
    return this.core.call(operations.deposits_transfer, params, options);
  }

  /**
   * Update a deposit
   *
   * Updates the deposit with the given ID.
   */
  update(params: T.DepositsUpdateParams, options?: RequestOptions): Promise<T.DepositsUpdateResponse> {
    return this.core.call(operations.deposits_update, params, options);
  }
}

export class DepositsChargesResource extends APIResource {
  /**
   * Accept a deposit charge
   *
   * Accept the deposit charge with the given ID.
   */
  accept(params: T.DepositsChargesAcceptParams, options?: RequestOptions): Promise<T.DepositsChargesAcceptResponse> {
    return this.core.call(operations.deposits_charges_accept, params, options);
  }

  /**
   * Cancel a deposit charge
   *
   * Cancel the deposit charge with the given ID.
   */
  cancel(params: T.DepositsChargesCancelParams, options?: RequestOptions): Promise<T.DepositsChargesCancelResponse> {
    return this.core.call(operations.deposits_charges_cancel, params, options);
  }

  /**
   * Create a deposit charge
   *
   * Creates a new deposit charge.
   */
  create(params: T.DepositsChargesCreateParams, options?: RequestOptions): Promise<T.DepositsChargesCreateResponse> {
    return this.core.call(operations.deposits_charges_create, params, options);
  }

  /**
   * Delete a deposit charge
   *
   * Deletes the deposit charge with the given ID.
   */
  delete(params: T.DepositsChargesDeleteParams, options?: RequestOptions): Promise<T.DepositsChargesDeleteResponse> {
    return this.core.call(operations.deposits_charges_delete, params, options);
  }

  /**
   * Dispute a deposit charge
   *
   * Dispute the deposit charge with the given ID.
   */
  dispute(params: T.DepositsChargesDisputeParams, options?: RequestOptions): Promise<T.DepositsChargesDisputeResponse> {
    return this.core.call(operations.deposits_charges_dispute, params, options);
  }

  /**
   * List all deposit charges
   *
   * A list of deposit charges. The deposit charges are returned sorted by creation date, with the most recent deposit charges appearing first.
   */
  list(params: T.DepositsChargesListParams, options?: RequestOptions): PagePromise<T.DepositsChargesListResponse> {
    return this.core.paginate(operations.deposits_charges_list, params, options);
  }

  /**
   * Retrieve a deposit charge
   *
   * Retrieves the deposit charge with the given ID.
   */
  retrieve(params: T.DepositsChargesRetrieveParams, options?: RequestOptions): Promise<T.DepositsChargesRetrieveResponse> {
    return this.core.call(operations.deposits_charges_retrieve, params, options);
  }

  /**
   * Update a deposit charge
   *
   * Updates the deposit charge with the given ID.
   */
  update(params: T.DepositsChargesUpdateParams, options?: RequestOptions): Promise<T.DepositsChargesUpdateResponse> {
    return this.core.call(operations.deposits_charges_update, params, options);
  }
}

export class DisputesResource extends APIResource {
  /**
   * List all disputes
   *
   * List all disputes
   */
  list(params: T.DisputesListParams = {}, options?: RequestOptions): PagePromise<T.DisputesListResponse> {
    return this.core.paginate(operations.disputes_list, params, options);
  }

  /**
   * Mark a dispute as resolved
   *
   * Marks the dispute as resolved.
   */
  markResolved(params: T.DisputesMarkResolvedParams, options?: RequestOptions): Promise<T.DisputesMarkResolvedResponse> {
    return this.core.call(operations.disputes_mark_resolved, params, options);
  }

  /**
   * Retrieve a dispute
   *
   * Retrieve a dispute
   */
  retrieve(params: T.DisputesRetrieveParams, options?: RequestOptions): Promise<T.DisputesRetrieveResponse> {
    return this.core.call(operations.disputes_retrieve, params, options);
  }

  /**
   * Submit dispute evidence
   *
   * Uploads the collected evidence and submits it to the bank for review. Set `submit` to `false` to stage evidence without final submission.
   */
  submitEvidence(params: T.DisputesSubmitEvidenceParams, options?: RequestOptions): Promise<T.DisputesSubmitEvidenceResponse> {
    return this.core.call(operations.disputes_submit_evidence, params, options);
  }

  /**
   * Update a dispute
   *
   * Update a dispute
   */
  update(params: T.DisputesUpdateParams, options?: RequestOptions): Promise<T.DisputesUpdateResponse> {
    return this.core.call(operations.disputes_update, params, options);
  }
}

export class DocumentsResource extends APIResource {
  /** Create a document */
  create(params: T.DocumentsCreateParams, options?: RequestOptions): Promise<T.DocumentsCreateResponse> {
    return this.core.call(operations.documents_create, params, options);
  }

  /** Delete a document */
  delete(params: T.DocumentsDeleteParams, options?: RequestOptions): Promise<T.DocumentsDeleteResponse> {
    return this.core.call(operations.documents_delete, params, options);
  }

  /** List all documents */
  list(params: T.DocumentsListParams = {}, options?: RequestOptions): PagePromise<T.DocumentsListResponse> {
    return this.core.paginate(operations.documents_list, params, options);
  }

  /** Retrieve a document */
  retrieve(params: T.DocumentsRetrieveParams, options?: RequestOptions): Promise<T.DocumentsRetrieveResponse> {
    return this.core.call(operations.documents_retrieve, params, options);
  }

  /** Update a document */
  update(params: T.DocumentsUpdateParams, options?: RequestOptions): Promise<T.DocumentsUpdateResponse> {
    return this.core.call(operations.documents_update, params, options);
  }
}

export class EmailAddressesResource extends APIResource {
  /**
   * Check address availability
   *
   * Check whether a local-part is available on a domain.
   */
  availability(params: T.EmailAddressesAvailabilityParams, options?: RequestOptions): Promise<T.EmailAddressesAvailabilityResponse> {
    return this.core.call(operations.email_addresses_availability, params, options);
  }

  /**
   * Create an email address
   *
   * Provision a vanity address such as vita@yorlet.email.
   */
  create(params: T.EmailAddressesCreateParams, options?: RequestOptions): Promise<T.EmailAddressesCreateResponse> {
    return this.core.call(operations.email_addresses_create, params, options);
  }

  /** Delete an email address */
  delete(params: T.EmailAddressesDeleteParams, options?: RequestOptions): Promise<T.EmailAddressesDeleteResponse> {
    return this.core.call(operations.email_addresses_delete, params, options);
  }

  /** List email addresses */
  list(params: T.EmailAddressesListParams = {}, options?: RequestOptions): PagePromise<T.EmailAddressesListResponse> {
    return this.core.paginate(operations.email_addresses_list, params, options);
  }

  /**
   * Update an email address
   *
   * Update the display name, matching priority, or set the address as the agent identity.
   */
  update(params: T.EmailAddressesUpdateParams, options?: RequestOptions): Promise<T.EmailAddressesUpdateResponse> {
    return this.core.call(operations.email_addresses_update, params, options);
  }
}

export class EmailDomainsResource extends APIResource {
  /**
   * Add a custom domain
   *
   * Create a custom domain and return the DNS records required to verify it.
   */
  create(params: T.EmailDomainsCreateParams, options?: RequestOptions): Promise<T.EmailDomainsCreateResponse> {
    return this.core.call(operations.email_domains_create, params, options);
  }

  /** Delete a custom domain */
  delete(params: T.EmailDomainsDeleteParams, options?: RequestOptions): Promise<T.EmailDomainsDeleteResponse> {
    return this.core.call(operations.email_domains_delete, params, options);
  }

  /** List custom domains */
  list(params: T.EmailDomainsListParams = {}, options?: RequestOptions): PagePromise<T.EmailDomainsListResponse> {
    return this.core.paginate(operations.email_domains_list, params, options);
  }

  /**
   * Verify a custom domain
   *
   * Re-check the domain’s DNS records.
   */
  verify(params: T.EmailDomainsVerifyParams, options?: RequestOptions): Promise<T.EmailDomainsVerifyResponse> {
    return this.core.call(operations.email_domains_verify, params, options);
  }
}

export class EmailsResource extends APIResource {
  /**
   * Send an email
   *
   * Send an email from a provisioned address to a customer, owner, or raw email address.
   */
  create(params: T.EmailsCreateParams, options?: RequestOptions): Promise<T.EmailsCreateResponse> {
    return this.core.call(operations.emails_create, params, options);
  }

  /** List emails */
  list(params: T.EmailsListParams = {}, options?: RequestOptions): PagePromise<T.EmailsListResponse> {
    return this.core.paginate(operations.emails_list, params, options);
  }

  /** Retrieve an email */
  retrieve(params: T.EmailsRetrieveParams, options?: RequestOptions): Promise<T.EmailsRetrieveResponse> {
    return this.core.call(operations.emails_retrieve, params, options);
  }
}

export class ExternalAccountsResource extends APIResource {
  /**
   * Acknowledge the confirmation of payee
   *
   * Acknowledge the confirmation of payee for the external account.
   */
  acknowledgeConfirmationOfPayee(params: T.ExternalAccountsAcknowledgeConfirmationOfPayeeParams, options?: RequestOptions): Promise<T.ExternalAccountsAcknowledgeConfirmationOfPayeeResponse> {
    return this.core.call(operations.external_accounts_acknowledge_confirmation_of_payee, params, options);
  }

  /**
   * Create an external account
   *
   * Create a new external account.
   */
  create(params: T.ExternalAccountsCreateParams, options?: RequestOptions): Promise<T.ExternalAccountsCreateResponse> {
    return this.core.call(operations.external_accounts_create, params, options);
  }

  /**
   * Delete an external account
   *
   * Deletes the external account.
   */
  delete(params: T.ExternalAccountsDeleteParams, options?: RequestOptions): Promise<T.ExternalAccountsDeleteResponse> {
    return this.core.call(operations.external_accounts_delete, params, options);
  }

  /**
   * List all external accounts
   *
   * Returns a list of external accounts. The external accounts are returned sorted by creation date, with the most recently created external accounts appearing first.
   */
  list(params: T.ExternalAccountsListParams = {}, options?: RequestOptions): PagePromise<T.ExternalAccountsListResponse> {
    return this.core.paginate(operations.external_accounts_list, params, options);
  }

  /**
   * Retrieve an external account
   *
   * Retrieve the details about a specific external account.
   */
  retrieve(params: T.ExternalAccountsRetrieveParams, options?: RequestOptions): Promise<T.ExternalAccountsRetrieveResponse> {
    return this.core.call(operations.external_accounts_retrieve, params, options);
  }
}

export class GuarantorsResource extends APIResource {
  /** Create a guarantor */
  create(params: T.GuarantorsCreateParams, options?: RequestOptions): Promise<T.GuarantorsCreateResponse> {
    return this.core.call(operations.guarantors_create, params, options);
  }

  /** Detach a guarantor */
  detach(params: T.GuarantorsDetachParams, options?: RequestOptions): Promise<T.GuarantorsDetachResponse> {
    return this.core.call(operations.guarantors_detach, params, options);
  }

  /** Retrieve a guarantor */
  retrieve(params: T.GuarantorsRetrieveParams, options?: RequestOptions): Promise<T.GuarantorsRetrieveResponse> {
    return this.core.call(operations.guarantors_retrieve, params, options);
  }
}

export class InvoiceItemsResource extends APIResource {
  /**
   * Create a invoice item
   *
   * Create a invoice item
   */
  create(params: T.InvoiceItemsCreateParams, options?: RequestOptions): Promise<T.InvoiceItemsCreateResponse> {
    return this.core.call(operations.invoice_items_create, params, options);
  }

  /**
   * Delete a invoice item
   *
   * Delete a invoice item
   */
  delete(params: T.InvoiceItemsDeleteParams, options?: RequestOptions): Promise<T.InvoiceItemsDeleteResponse> {
    return this.core.call(operations.invoice_items_delete, params, options);
  }

  /**
   * List all invoice items
   *
   * List all invoice items
   */
  list(params: T.InvoiceItemsListParams = {}, options?: RequestOptions): PagePromise<T.InvoiceItemsListResponse> {
    return this.core.paginate(operations.invoice_items_list, params, options);
  }

  /**
   * Retrieve a invoice item
   *
   * Retrieve a invoice item
   */
  retrieve(params: T.InvoiceItemsRetrieveParams, options?: RequestOptions): Promise<T.InvoiceItemsRetrieveResponse> {
    return this.core.call(operations.invoice_items_retrieve, params, options);
  }

  /**
   * Update a invoice item
   *
   * Update a invoice item
   */
  update(params: T.InvoiceItemsUpdateParams, options?: RequestOptions): Promise<T.InvoiceItemsUpdateResponse> {
    return this.core.call(operations.invoice_items_update, params, options);
  }
}

export class InvoicesResource extends APIResource {
  /**
   * Attach a payment to an invoice
   *
   * Attach a payment to an invoice
   */
  attachPayment(params: T.InvoicesAttachPaymentParams, options?: RequestOptions): Promise<T.InvoicesAttachPaymentResponse> {
    return this.core.call(operations.invoices_attach_payment, params, options);
  }

  /**
   * Create an invoice
   *
   * Create an invoice
   */
  create(params: T.InvoicesCreateParams, options?: RequestOptions): Promise<T.InvoicesCreateResponse> {
    return this.core.call(operations.invoices_create, params, options);
  }

  /**
   * Delete an invoice
   *
   * Delete an invoice
   */
  delete(params: T.InvoicesDeleteParams, options?: RequestOptions): Promise<T.InvoicesDeleteResponse> {
    return this.core.call(operations.invoices_delete, params, options);
  }

  /**
   * Finalize an invoice
   *
   * Finalize an invoice
   */
  finalize(params: T.InvoicesFinalizeParams, options?: RequestOptions): Promise<T.InvoicesFinalizeResponse> {
    return this.core.call(operations.invoices_finalize, params, options);
  }

  /**
   * List invoices
   *
   * List invoices
   */
  list(params: T.InvoicesListParams = {}, options?: RequestOptions): PagePromise<T.InvoicesListResponse> {
    return this.core.paginate(operations.invoices_list, params, options);
  }

  /**
   * Mark an invoice as paid
   *
   * Mark an invoice as paid
   */
  markPaid(params: T.InvoicesMarkPaidParams, options?: RequestOptions): Promise<T.InvoicesMarkPaidResponse> {
    return this.core.call(operations.invoices_mark_paid, params, options);
  }

  /**
   * Mark an invoice as uncollectible
   *
   * Mark an invoice as uncollectible
   */
  markUncollectible(params: T.InvoicesMarkUncollectibleParams, options?: RequestOptions): Promise<T.InvoicesMarkUncollectibleResponse> {
    return this.core.call(operations.invoices_mark_uncollectible, params, options);
  }

  /**
   * Void an invoice
   *
   * Void an invoice
   */
  markVoid(params: T.InvoicesMarkVoidParams, options?: RequestOptions): Promise<T.InvoicesMarkVoidResponse> {
    return this.core.call(operations.invoices_mark_void, params, options);
  }

  /**
   * Retrieve an invoice
   *
   * Retrieve an invoice
   */
  retrieve(params: T.InvoicesRetrieveParams, options?: RequestOptions): Promise<T.InvoicesRetrieveResponse> {
    return this.core.call(operations.invoices_retrieve, params, options);
  }

  /**
   * Retrieve an upcoming invoice
   *
   * Retrieve an upcoming invoice
   */
  retrieveUpcoming(params: T.InvoicesRetrieveUpcomingParams, options?: RequestOptions): Promise<T.InvoicesRetrieveUpcomingResponse> {
    return this.core.call(operations.invoices_retrieve_upcoming, params, options);
  }

  /**
   * Retry failed invoice transfers
   *
   * Retry failed or stuck (processing) owner transfers. Successfully completed and unpaid pending slices are left untouched.
   */
  retryTransfers(params: T.InvoicesRetryTransfersParams, options?: RequestOptions): Promise<T.InvoicesRetryTransfersResponse> {
    return this.core.call(operations.invoices_retry_transfers, params, options);
  }

  /**
   * Send an invoice
   *
   * Send an invoice
   */
  send(params: T.InvoicesSendParams, options?: RequestOptions): Promise<T.InvoicesSendResponse> {
    return this.core.call(operations.invoices_send, params, options);
  }

  /**
   * Update an invoice
   *
   * Update an invoice
   */
  update(params: T.InvoicesUpdateParams, options?: RequestOptions): Promise<T.InvoicesUpdateResponse> {
    return this.core.call(operations.invoices_update, params, options);
  }
}

export class LeadsResource extends APIResource {
  readonly enquiries: LeadsEnquiriesResource;
  readonly qualificationConfigurations: LeadsQualificationConfigurationsResource;
  readonly qualificationRoutes: LeadsQualificationRoutesResource;
  readonly viewings: LeadsViewingsResource;

  constructor(core: Core) {
    super(core);
    this.enquiries = new LeadsEnquiriesResource(core);
    this.qualificationConfigurations = new LeadsQualificationConfigurationsResource(core);
    this.qualificationRoutes = new LeadsQualificationRoutesResource(core);
    this.viewings = new LeadsViewingsResource(core);
  }
}

export class LeadsEnquiriesResource extends APIResource {
  /**
   * Attach a qualification configuration to an enquiry
   *
   * Attach a qualification configuration to a leads enquiry. Optionally emails the hosted qualification form to the lead.
   */
  attach(params: T.LeadsEnquiriesAttachParams, options?: RequestOptions): Promise<T.LeadsEnquiriesAttachResponse> {
    return this.core.call(operations.leads_enquiries_attach, params, options);
  }

  /**
   * Create a viewing booking link for an enquiry
   *
   * Returns the self-serve viewing booking link for the enquiry, creating it if one does not exist yet. Optionally emails the link to the lead.
   */
  bookingLink(params: T.LeadsEnquiriesBookingLinkParams, options?: RequestOptions): Promise<T.LeadsEnquiriesBookingLinkResponse> {
    return this.core.call(operations.leads_enquiries_booking_link, params, options);
  }

  /**
   * Create an enquiry
   *
   * Create a new enquiry. Can be created independently or via a qualification form.
   */
  create(params: T.LeadsEnquiriesCreateParams = {}, options?: RequestOptions): Promise<T.LeadsEnquiriesCreateResponse> {
    return this.core.call(operations.leads_enquiries_create, params, options);
  }

  /**
   * List all enquiries
   *
   * Returns a list of enquiries. The enquiries are returned sorted by creation date.
   */
  list(params: T.LeadsEnquiriesListParams = {}, options?: RequestOptions): PagePromise<T.LeadsEnquiriesListResponse> {
    return this.core.paginate(operations.leads_enquiries_list, params, options);
  }

  /**
   * Create a qualification form link for an enquiry
   *
   * Returns the hosted qualification form link for the enquiry, creating it if one does not exist yet. Optionally emails the link to the lead.
   */
  qualificationLink(params: T.LeadsEnquiriesQualificationLinkParams, options?: RequestOptions): Promise<T.LeadsEnquiriesQualificationLinkResponse> {
    return this.core.call(operations.leads_enquiries_qualification_link, params, options);
  }

  /**
   * Submit qualification answers for an enquiry
   *
   * Records qualification answers against an existing enquiry from the hosted qualification form.
   */
  qualify(params: T.LeadsEnquiriesQualifyParams, options?: RequestOptions): Promise<T.LeadsEnquiriesQualifyResponse> {
    return this.core.call(operations.leads_enquiries_qualify, params, options);
  }

  /**
   * Retrieve an enquiry
   *
   * Retrieves the details of an existing enquiry.
   */
  retrieve(params: T.LeadsEnquiriesRetrieveParams, options?: RequestOptions): Promise<T.LeadsEnquiriesRetrieveResponse> {
    return this.core.call(operations.leads_enquiries_retrieve, params, options);
  }

  /**
   * Transition an enquiry status
   *
   * Moves an enquiry through the lead pipeline. Records review metadata for qualified/disqualified.
   */
  status(params: T.LeadsEnquiriesStatusParams, options?: RequestOptions): Promise<T.LeadsEnquiriesStatusResponse> {
    return this.core.call(operations.leads_enquiries_status, params, options);
  }

  /**
   * Update an enquiry
   *
   * Updates the specified enquiry. Can be used to apply a qualification configuration and add answers.
   */
  update(params: T.LeadsEnquiriesUpdateParams, options?: RequestOptions): Promise<T.LeadsEnquiriesUpdateResponse> {
    return this.core.call(operations.leads_enquiries_update, params, options);
  }
}

export class LeadsQualificationConfigurationsResource extends APIResource {
  /** Create a leads qualification configuration */
  create(params: T.LeadsQualificationConfigurationsCreateParams, options?: RequestOptions): Promise<T.LeadsQualificationConfigurationsCreateResponse> {
    return this.core.call(operations.leads_qualification_configurations_create, params, options);
  }

  /** List all leads qualification configurations */
  list(params: T.LeadsQualificationConfigurationsListParams = {}, options?: RequestOptions): PagePromise<T.LeadsQualificationConfigurationsListResponse> {
    return this.core.paginate(operations.leads_qualification_configurations_list, params, options);
  }

  /** Retrieve a leads qualification configuration */
  retrieve(params: T.LeadsQualificationConfigurationsRetrieveParams, options?: RequestOptions): Promise<T.LeadsQualificationConfigurationsRetrieveResponse> {
    return this.core.call(operations.leads_qualification_configurations_retrieve, params, options);
  }

  /**
   * Roll a leads qualification configuration form token
   *
   * Issues a new hosted form token and immediately invalidates the previous one.
   */
  rollToken(params: T.LeadsQualificationConfigurationsRollTokenParams, options?: RequestOptions): Promise<T.LeadsQualificationConfigurationsRollTokenResponse> {
    return this.core.call(operations.leads_qualification_configurations_roll_token, params, options);
  }

  /** Update a leads qualification configuration */
  update(params: T.LeadsQualificationConfigurationsUpdateParams, options?: RequestOptions): Promise<T.LeadsQualificationConfigurationsUpdateResponse> {
    return this.core.call(operations.leads_qualification_configurations_update, params, options);
  }
}

export class LeadsQualificationRoutesResource extends APIResource {
  /**
   * Create a qualification route
   *
   * Create a route that attaches a qualification configuration to matching inbound enquiries.
   */
  create(params: T.LeadsQualificationRoutesCreateParams, options?: RequestOptions): Promise<T.LeadsQualificationRoutesCreateResponse> {
    return this.core.call(operations.leads_qualification_routes_create, params, options);
  }

  /**
   * List all qualification routes
   *
   * Returns a list of qualification routes, sorted by priority.
   */
  list(params: T.LeadsQualificationRoutesListParams = {}, options?: RequestOptions): PagePromise<T.LeadsQualificationRoutesListResponse> {
    return this.core.paginate(operations.leads_qualification_routes_list, params, options);
  }

  /**
   * Retrieve a qualification route
   *
   * Retrieves the details of an existing qualification route.
   */
  retrieve(params: T.LeadsQualificationRoutesRetrieveParams, options?: RequestOptions): Promise<T.LeadsQualificationRoutesRetrieveResponse> {
    return this.core.call(operations.leads_qualification_routes_retrieve, params, options);
  }

  /**
   * Update a qualification route
   *
   * Updates the specified qualification route.
   */
  update(params: T.LeadsQualificationRoutesUpdateParams, options?: RequestOptions): Promise<T.LeadsQualificationRoutesUpdateResponse> {
    return this.core.call(operations.leads_qualification_routes_update, params, options);
  }
}

export class LeadsViewingsResource extends APIResource {
  /**
   * Book a viewing
   *
   * Books a viewing against an enquiry, or from a building booking link. Bookings made with a booking link must fall on an available slot.
   */
  create(params: T.LeadsViewingsCreateParams, options?: RequestOptions): Promise<T.LeadsViewingsCreateResponse> {
    return this.core.call(operations.leads_viewings_create, params, options);
  }

  /**
   * List all viewings
   *
   * Returns a list of viewings. The viewings are returned sorted by start time.
   */
  list(params: T.LeadsViewingsListParams = {}, options?: RequestOptions): PagePromise<T.LeadsViewingsListResponse> {
    return this.core.paginate(operations.leads_viewings_list, params, options);
  }

  /**
   * Retrieve a viewing
   *
   * Retrieves the details of an existing viewing.
   */
  retrieve(params: T.LeadsViewingsRetrieveParams, options?: RequestOptions): Promise<T.LeadsViewingsRetrieveResponse> {
    return this.core.call(operations.leads_viewings_retrieve, params, options);
  }

  /**
   * List bookable viewing slots
   *
   * Returns the slots a lead can book, derived from the building's weekly viewing availability (or the account default) minus anything already booked at that building.
   */
  slots(params: T.LeadsViewingsSlotsParams = {}, options?: RequestOptions): Promise<T.LeadsViewingsSlotsResponse> {
    return this.core.call(operations.leads_viewings_slots, params, options);
  }

  /**
   * Transition a viewing status
   *
   * Records the outcome of a viewing. A viewing booking link may only be used to cancel the viewing it belongs to.
   */
  status(params: T.LeadsViewingsStatusParams, options?: RequestOptions): Promise<T.LeadsViewingsStatusResponse> {
    return this.core.call(operations.leads_viewings_status, params, options);
  }

  /**
   * Update a viewing
   *
   * Updates the specified viewing. Used to reschedule, reassign or annotate a viewing.
   */
  update(params: T.LeadsViewingsUpdateParams, options?: RequestOptions): Promise<T.LeadsViewingsUpdateResponse> {
    return this.core.call(operations.leads_viewings_update, params, options);
  }
}

export class LetterTemplatesResource extends APIResource {
  /**
   * Create a letter template
   *
   * Create a reusable letter template with text, headings, and signatures.
   */
  create(params: T.LetterTemplatesCreateParams, options?: RequestOptions): Promise<T.LetterTemplatesCreateResponse> {
    return this.core.call(operations.letter_templates_create, params, options);
  }

  /** Delete a letter template */
  delete(params: T.LetterTemplatesDeleteParams, options?: RequestOptions): Promise<T.LetterTemplatesDeleteResponse> {
    return this.core.call(operations.letter_templates_delete, params, options);
  }

  /** List all letter templates */
  list(params: T.LetterTemplatesListParams = {}, options?: RequestOptions): PagePromise<T.LetterTemplatesListResponse> {
    return this.core.paginate(operations.letter_templates_list, params, options);
  }

  /** Retrieve a letter template */
  retrieve(params: T.LetterTemplatesRetrieveParams, options?: RequestOptions): Promise<T.LetterTemplatesRetrieveResponse> {
    return this.core.call(operations.letter_templates_retrieve, params, options);
  }

  /** Update a letter template */
  update(params: T.LetterTemplatesUpdateParams, options?: RequestOptions): Promise<T.LetterTemplatesUpdateResponse> {
    return this.core.call(operations.letter_templates_update, params, options);
  }
}

export class LettersResource extends APIResource {
  /**
   * Cancel a letter
   *
   * Cancel a letter before Pingen prints it.
   */
  cancel(params: T.LettersCancelParams, options?: RequestOptions): Promise<T.LettersCancelResponse> {
    return this.core.call(operations.letters_cancel, params, options);
  }

  /**
   * Create a letter
   *
   * Create a letter from a template or content blocks. Set `auto_send` to print and post immediately.
   */
  create(params: T.LettersCreateParams, options?: RequestOptions): Promise<T.LettersCreateResponse> {
    return this.core.call(operations.letters_create, params, options);
  }

  /**
   * Delete a letter
   *
   * Permanently delete a draft letter.
   */
  delete(params: T.LettersDeleteParams, options?: RequestOptions): Promise<T.LettersDeleteResponse> {
    return this.core.call(operations.letters_delete, params, options);
  }

  /** List all letters */
  list(params: T.LettersListParams = {}, options?: RequestOptions): PagePromise<T.LettersListResponse> {
    return this.core.paginate(operations.letters_list, params, options);
  }

  /** Retrieve a letter */
  retrieve(params: T.LettersRetrieveParams, options?: RequestOptions): Promise<T.LettersRetrieveResponse> {
    return this.core.call(operations.letters_retrieve, params, options);
  }

  /**
   * Send a letter
   *
   * Render the letter and submit it to Pingen for printing and postage.
   */
  send(params: T.LettersSendParams, options?: RequestOptions): Promise<T.LettersSendResponse> {
    return this.core.call(operations.letters_send, params, options);
  }

  /**
   * Update a letter
   *
   * Update a draft letter.
   */
  update(params: T.LettersUpdateParams, options?: RequestOptions): Promise<T.LettersUpdateResponse> {
    return this.core.call(operations.letters_update, params, options);
  }
}

export class LoyaltyResource extends APIResource {
  readonly messages: LoyaltyMessagesResource;
  readonly programEventAdjustments: LoyaltyProgramEventAdjustmentsResource;
  readonly programEvents: LoyaltyProgramEventsResource;
  readonly programs: LoyaltyProgramsResource;
  readonly residents: LoyaltyResidentsResource;
  readonly tiers: LoyaltyTiersResource;

  constructor(core: Core) {
    super(core);
    this.messages = new LoyaltyMessagesResource(core);
    this.programEventAdjustments = new LoyaltyProgramEventAdjustmentsResource(core);
    this.programEvents = new LoyaltyProgramEventsResource(core);
    this.programs = new LoyaltyProgramsResource(core);
    this.residents = new LoyaltyResidentsResource(core);
    this.tiers = new LoyaltyTiersResource(core);
  }
}

export class LoyaltyMessagesResource extends APIResource {
  /**
   * Create a message
   *
   * Create and send a message as a OneMove push notification, an email, or both
   */
  create(params: T.LoyaltyMessagesCreateParams, options?: RequestOptions): Promise<T.LoyaltyMessagesCreateResponse> {
    return this.core.call(operations.loyalty_messages_create, params, options);
  }

  /**
   * List all messages
   *
   * List all messages
   */
  list(params: T.LoyaltyMessagesListParams = {}, options?: RequestOptions): PagePromise<T.LoyaltyMessagesListResponse> {
    return this.core.paginate(operations.loyalty_messages_list, params, options);
  }

  /**
   * Retrieve a message
   *
   * Retrieve a message
   */
  retrieve(params: T.LoyaltyMessagesRetrieveParams, options?: RequestOptions): Promise<T.LoyaltyMessagesRetrieveResponse> {
    return this.core.call(operations.loyalty_messages_retrieve, params, options);
  }
}

export class LoyaltyProgramEventAdjustmentsResource extends APIResource {
  /**
   * Create a loyalty program event adjustment
   *
   * Create a loyalty program event adjustment
   */
  create(params: T.LoyaltyProgramEventAdjustmentsCreateParams, options?: RequestOptions): Promise<T.LoyaltyProgramEventAdjustmentsCreateResponse> {
    return this.core.call(operations.loyalty_program_event_adjustments_create, params, options);
  }
}

export class LoyaltyProgramEventsResource extends APIResource {
  /**
   * Create a loyalty program event
   *
   * Create a loyalty program event
   */
  create(params: T.LoyaltyProgramEventsCreateParams, options?: RequestOptions): Promise<T.LoyaltyProgramEventsCreateResponse> {
    return this.core.call(operations.loyalty_program_events_create, params, options);
  }

  /**
   * List all loyalty program events
   *
   * List all loyalty program events
   */
  list(params: T.LoyaltyProgramEventsListParams = {}, options?: RequestOptions): PagePromise<T.LoyaltyProgramEventsListResponse> {
    return this.core.paginate(operations.loyalty_program_events_list, params, options);
  }
}

export class LoyaltyProgramsResource extends APIResource {
  /**
   * Create a loyalty program
   *
   * Create a loyalty program
   */
  create(params: T.LoyaltyProgramsCreateParams, options?: RequestOptions): Promise<T.LoyaltyProgramsCreateResponse> {
    return this.core.call(operations.loyalty_programs_create, params, options);
  }

  /**
   * List all loyalty programs
   *
   * List all loyalty programs
   */
  list(params: T.LoyaltyProgramsListParams = {}, options?: RequestOptions): PagePromise<T.LoyaltyProgramsListResponse> {
    return this.core.paginate(operations.loyalty_programs_list, params, options);
  }

  /**
   * Retrieve a loyalty program
   *
   * Retrieve a loyalty program
   */
  retrieve(params: T.LoyaltyProgramsRetrieveParams, options?: RequestOptions): Promise<T.LoyaltyProgramsRetrieveResponse> {
    return this.core.call(operations.loyalty_programs_retrieve, params, options);
  }

  /**
   * Update a loyalty program
   *
   * Update a loyalty program
   */
  update(params: T.LoyaltyProgramsUpdateParams, options?: RequestOptions): Promise<T.LoyaltyProgramsUpdateResponse> {
    return this.core.call(operations.loyalty_programs_update, params, options);
  }
}

export class LoyaltyResidentsResource extends APIResource {
  /**
   * Create a resident
   *
   * Create a resident
   */
  create(params: T.LoyaltyResidentsCreateParams, options?: RequestOptions): Promise<T.LoyaltyResidentsCreateResponse> {
    return this.core.call(operations.loyalty_residents_create, params, options);
  }

  /**
   * List all residents
   *
   * List all residents
   */
  list(params: T.LoyaltyResidentsListParams = {}, options?: RequestOptions): PagePromise<T.LoyaltyResidentsListResponse> {
    return this.core.paginate(operations.loyalty_residents_list, params, options);
  }

  /**
   * Retrieve a resident
   *
   * Retrieve a resident
   */
  retrieve(params: T.LoyaltyResidentsRetrieveParams, options?: RequestOptions): Promise<T.LoyaltyResidentsRetrieveResponse> {
    return this.core.call(operations.loyalty_residents_retrieve, params, options);
  }

  /**
   * Update a resident
   *
   * Update a resident
   */
  update(params: T.LoyaltyResidentsUpdateParams, options?: RequestOptions): Promise<T.LoyaltyResidentsUpdateResponse> {
    return this.core.call(operations.loyalty_residents_update, params, options);
  }
}

export class LoyaltyTiersResource extends APIResource {
  /**
   * Create a tier
   *
   * Create a tier
   */
  create(params: T.LoyaltyTiersCreateParams, options?: RequestOptions): Promise<T.LoyaltyTiersCreateResponse> {
    return this.core.call(operations.loyalty_tiers_create, params, options);
  }

  /**
   * List all tiers
   *
   * List all tiers
   */
  list(params: T.LoyaltyTiersListParams = {}, options?: RequestOptions): PagePromise<T.LoyaltyTiersListResponse> {
    return this.core.paginate(operations.loyalty_tiers_list, params, options);
  }

  /**
   * Retrieve a tier
   *
   * Retrieve a tier
   */
  retrieve(params: T.LoyaltyTiersRetrieveParams, options?: RequestOptions): Promise<T.LoyaltyTiersRetrieveResponse> {
    return this.core.call(operations.loyalty_tiers_retrieve, params, options);
  }

  /**
   * Update a tier
   *
   * Update a tier
   */
  update(params: T.LoyaltyTiersUpdateParams, options?: RequestOptions): Promise<T.LoyaltyTiersUpdateResponse> {
    return this.core.call(operations.loyalty_tiers_update, params, options);
  }
}

export class MaintenanceResource extends APIResource {
  readonly issues: MaintenanceIssuesResource;
  readonly jobs: MaintenanceJobsResource;
  readonly messages: MaintenanceMessagesResource;
  readonly quotes: MaintenanceQuotesResource;
  readonly triage: MaintenanceTriageResource;

  constructor(core: Core) {
    super(core);
    this.issues = new MaintenanceIssuesResource(core);
    this.jobs = new MaintenanceJobsResource(core);
    this.messages = new MaintenanceMessagesResource(core);
    this.quotes = new MaintenanceQuotesResource(core);
    this.triage = new MaintenanceTriageResource(core);
  }
}

export class MaintenanceIssuesResource extends APIResource {
  /**
   * List maintenance issue attachments
   *
   * Lists photos, videos and shared documents on a maintenance issue, with short-lived read URLs.
   */
  attachments(params: T.MaintenanceIssuesAttachmentsParams, options?: RequestOptions): Promise<T.MaintenanceIssuesAttachmentsResponse> {
    return this.core.call(operations.maintenance_issues_attachments, params, options);
  }

  /** Create a maintenance issue */
  create(params: T.MaintenanceIssuesCreateParams, options?: RequestOptions): Promise<T.MaintenanceIssuesCreateResponse> {
    return this.core.call(operations.maintenance_issues_create, params, options);
  }

  /** Delete a maintenance issue */
  delete(params: T.MaintenanceIssuesDeleteParams, options?: RequestOptions): Promise<T.MaintenanceIssuesDeleteResponse> {
    return this.core.call(operations.maintenance_issues_delete, params, options);
  }

  /** List all maintenance issues */
  list(params: T.MaintenanceIssuesListParams = {}, options?: RequestOptions): PagePromise<T.MaintenanceIssuesListResponse> {
    return this.core.paginate(operations.maintenance_issues_list, params, options);
  }

  /**
   * Mark maintenance issue chat as read
   *
   * Records that the current team member has read the tenant conversation on this issue.
   */
  read(params: T.MaintenanceIssuesReadParams, options?: RequestOptions): Promise<T.MaintenanceIssuesReadResponse> {
    return this.core.call(operations.maintenance_issues_read, params, options);
  }

  /** Retrieve a maintenance issue */
  retrieve(params: T.MaintenanceIssuesRetrieveParams, options?: RequestOptions): Promise<T.MaintenanceIssuesRetrieveResponse> {
    return this.core.call(operations.maintenance_issues_retrieve, params, options);
  }

  /** Update a maintenance issue */
  update(params: T.MaintenanceIssuesUpdateParams, options?: RequestOptions): Promise<T.MaintenanceIssuesUpdateResponse> {
    return this.core.call(operations.maintenance_issues_update, params, options);
  }
}

export class MaintenanceJobsResource extends APIResource {
  /**
   * Assign a maintenance job
   *
   * Gives the work directly to a supplier or to the team, skipping quoting, and approves the job in the same step.
   */
  assign(params: T.MaintenanceJobsAssignParams, options?: RequestOptions): Promise<T.MaintenanceJobsAssignResponse> {
    return this.core.call(operations.maintenance_jobs_assign, params, options);
  }

  /**
   * List attachments for a maintenance job
   *
   * Lists photos, videos and shared documents on the job’s issue. A supplier only sees them when they have been asked to quote or have been given the work.
   */
  attachments(params: T.MaintenanceJobsAttachmentsParams, options?: RequestOptions): Promise<T.MaintenanceJobsAttachmentsResponse> {
    return this.core.call(operations.maintenance_jobs_attachments, params, options);
  }

  /**
   * Cancel a maintenance job
   *
   * Calls the work off and closes any quote still outstanding on it.
   */
  cancel(params: T.MaintenanceJobsCancelParams, options?: RequestOptions): Promise<T.MaintenanceJobsCancelResponse> {
    return this.core.call(operations.maintenance_jobs_cancel, params, options);
  }

  /**
   * Complete a maintenance job
   *
   * Marks the work done. A final cost higher than the landlord approved, and over the unit threshold, is written back and returns the job still uncompleted with approval pending. Callers must check `status`.
   */
  complete(params: T.MaintenanceJobsCompleteParams, options?: RequestOptions): Promise<T.MaintenanceJobsCompleteResponse> {
    return this.core.call(operations.maintenance_jobs_complete, params, options);
  }

  /** Create a maintenance job */
  create(params: T.MaintenanceJobsCreateParams, options?: RequestOptions): Promise<T.MaintenanceJobsCreateResponse> {
    return this.core.call(operations.maintenance_jobs_create, params, options);
  }

  /** Delete a maintenance job */
  delete(params: T.MaintenanceJobsDeleteParams, options?: RequestOptions): Promise<T.MaintenanceJobsDeleteResponse> {
    return this.core.call(operations.maintenance_jobs_delete, params, options);
  }

  /** List all maintenance jobs */
  list(params: T.MaintenanceJobsListParams = {}, options?: RequestOptions): PagePromise<T.MaintenanceJobsListResponse> {
    return this.core.paginate(operations.maintenance_jobs_list, params, options);
  }

  /**
   * Record a landlord’s decision on a maintenance job
   *
   * Records whether the landlord approved the work, either from the link in their email or from a member of the team recording what they were told.
   */
  recordLandlordApproval(params: T.MaintenanceJobsRecordLandlordApprovalParams, options?: RequestOptions): Promise<T.MaintenanceJobsRecordLandlordApprovalResponse> {
    return this.core.call(operations.maintenance_jobs_record_landlord_approval, params, options);
  }

  /**
   * Request landlord approval for a maintenance job
   *
   * Emails the landlord a link to approve or decline the cost of the job, and holds the job until they answer.
   */
  requestLandlordApproval(params: T.MaintenanceJobsRequestLandlordApprovalParams, options?: RequestOptions): Promise<T.MaintenanceJobsRequestLandlordApprovalResponse> {
    return this.core.call(operations.maintenance_jobs_request_landlord_approval, params, options);
  }

  /** Retrieve a maintenance job */
  retrieve(params: T.MaintenanceJobsRetrieveParams, options?: RequestOptions): Promise<T.MaintenanceJobsRetrieveResponse> {
    return this.core.call(operations.maintenance_jobs_retrieve, params, options);
  }

  /**
   * Schedule a maintenance job
   *
   * Books the visit and tells the tenant when to expect somebody.
   */
  schedule(params: T.MaintenanceJobsScheduleParams, options?: RequestOptions): Promise<T.MaintenanceJobsScheduleResponse> {
    return this.core.call(operations.maintenance_jobs_schedule, params, options);
  }

  /** Update a maintenance job */
  update(params: T.MaintenanceJobsUpdateParams, options?: RequestOptions): Promise<T.MaintenanceJobsUpdateResponse> {
    return this.core.call(operations.maintenance_jobs_update, params, options);
  }

  /**
   * Withdraw a landlord approval request for a maintenance job
   *
   * Takes back a request the team no longer needs answered, for example after the work was rescoped, and invalidates the link the landlord was emailed. A job still over the unit threshold goes back to needing an answer.
   */
  withdrawLandlordApproval(params: T.MaintenanceJobsWithdrawLandlordApprovalParams, options?: RequestOptions): Promise<T.MaintenanceJobsWithdrawLandlordApprovalResponse> {
    return this.core.call(operations.maintenance_jobs_withdraw_landlord_approval, params, options);
  }
}

export class MaintenanceMessagesResource extends APIResource {
  /**
   * Send a maintenance message
   *
   * Sends a message on a maintenance issue. Whether it comes from the team or the tenant follows from the key it was sent with.
   */
  create(params: T.MaintenanceMessagesCreateParams, options?: RequestOptions): Promise<T.MaintenanceMessagesCreateResponse> {
    return this.core.call(operations.maintenance_messages_create, params, options);
  }

  /**
   * List maintenance messages
   *
   * Lists the conversation on one maintenance issue, oldest first. An `issue` is required, and is what a tenant’s access is proven against.
   */
  list(params: T.MaintenanceMessagesListParams = {}, options?: RequestOptions): PagePromise<T.MaintenanceMessagesListResponse> {
    return this.core.paginate(operations.maintenance_messages_list, params, options);
  }

  /** Retrieve a maintenance message */
  retrieve(params: T.MaintenanceMessagesRetrieveParams, options?: RequestOptions): Promise<T.MaintenanceMessagesRetrieveResponse> {
    return this.core.call(operations.maintenance_messages_retrieve, params, options);
  }
}

export class MaintenanceQuotesResource extends APIResource {
  /**
   * Approve a maintenance quote
   *
   * Gives the job to this supplier at this price, rejects every other quote on the job, and works out whether the landlord has to be asked.
   */
  approve(params: T.MaintenanceQuotesApproveParams, options?: RequestOptions): Promise<T.MaintenanceQuotesApproveResponse> {
    return this.core.call(operations.maintenance_quotes_approve, params, options);
  }

  /** Create a maintenance quote */
  create(params: T.MaintenanceQuotesCreateParams, options?: RequestOptions): Promise<T.MaintenanceQuotesCreateResponse> {
    return this.core.call(operations.maintenance_quotes_create, params, options);
  }

  /** Delete a maintenance quote */
  delete(params: T.MaintenanceQuotesDeleteParams, options?: RequestOptions): Promise<T.MaintenanceQuotesDeleteResponse> {
    return this.core.call(operations.maintenance_quotes_delete, params, options);
  }

  /** List all maintenance quotes */
  list(params: T.MaintenanceQuotesListParams = {}, options?: RequestOptions): PagePromise<T.MaintenanceQuotesListResponse> {
    return this.core.paginate(operations.maintenance_quotes_list, params, options);
  }

  /** Reject a maintenance quote */
  reject(params: T.MaintenanceQuotesRejectParams, options?: RequestOptions): Promise<T.MaintenanceQuotesRejectResponse> {
    return this.core.call(operations.maintenance_quotes_reject, params, options);
  }

  /**
   * Request a maintenance quote
   *
   * Emails the supplier asking them to price the work, and chases them if they already have.
   */
  request(params: T.MaintenanceQuotesRequestParams, options?: RequestOptions): Promise<T.MaintenanceQuotesRequestResponse> {
    return this.core.call(operations.maintenance_quotes_request, params, options);
  }

  /** Retrieve a maintenance quote */
  retrieve(params: T.MaintenanceQuotesRetrieveParams, options?: RequestOptions): Promise<T.MaintenanceQuotesRetrieveResponse> {
    return this.core.call(operations.maintenance_quotes_retrieve, params, options);
  }

  /**
   * Update a maintenance quote
   *
   * Setting an amount submits the quote, and setting a new one revises it.
   */
  update(params: T.MaintenanceQuotesUpdateParams, options?: RequestOptions): Promise<T.MaintenanceQuotesUpdateResponse> {
    return this.core.call(operations.maintenance_quotes_update, params, options);
  }
}

export class MaintenanceTriageResource extends APIResource {
  /**
   * Triage a maintenance issue
   *
   * Returns steps the customer could try themselves, along with a suggested name, category and priority for the issue. Nothing is created or changed.
   */
  create(params: T.MaintenanceTriageCreateParams, options?: RequestOptions): Promise<T.MaintenanceTriageCreateResponse> {
    return this.core.call(operations.maintenance_triage_create, params, options);
  }
}

export class OwnerBalanceTransactionsResource extends APIResource {
  /**
   * Create an owner balance transaction
   *
   * Creates a new owner balance transaction (adjustment).
   */
  create(params: T.OwnerBalanceTransactionsCreateParams, options?: RequestOptions): Promise<T.OwnerBalanceTransactionsCreateResponse> {
    return this.core.call(operations.owner_balance_transactions_create, params, options);
  }

  /**
   * List all owner balance transactions
   *
   * Returns a list of owner balance transactions. They are returned sorted by creation date, with the most recent transactions appearing first.
   */
  list(params: T.OwnerBalanceTransactionsListParams = {}, options?: RequestOptions): PagePromise<T.OwnerBalanceTransactionsListResponse> {
    return this.core.paginate(operations.owner_balance_transactions_list, params, options);
  }

  /**
   * Retrieve an owner balance transaction
   *
   * Retrieves the owner balance transaction with the given ID.
   */
  retrieve(params: T.OwnerBalanceTransactionsRetrieveParams, options?: RequestOptions): Promise<T.OwnerBalanceTransactionsRetrieveResponse> {
    return this.core.call(operations.owner_balance_transactions_retrieve, params, options);
  }

  /**
   * Update an owner balance transaction
   *
   * Change whether the owner balance transaction can be seen on statements and payout receipts by owners.
   */
  update(params: T.OwnerBalanceTransactionsUpdateParams, options?: RequestOptions): Promise<T.OwnerBalanceTransactionsUpdateResponse> {
    return this.core.call(operations.owner_balance_transactions_update, params, options);
  }
}

export class OwnerPaymentsResource extends APIResource {
  /**
   * List all owner payments
   *
   * Returns a list of owner payments. The owner payments are returned sorted by creation date, with the most recent owner payments appearing first.
   */
  list(params: T.OwnerPaymentsListParams = {}, options?: RequestOptions): PagePromise<T.OwnerPaymentsListResponse> {
    return this.core.paginate(operations.owner_payments_list, params, options);
  }

  /**
   * Retrieve an owner payment
   *
   * Retrieves the owner payment with the given ID.
   */
  retrieve(params: T.OwnerPaymentsRetrieveParams, options?: RequestOptions): Promise<T.OwnerPaymentsRetrieveResponse> {
    return this.core.call(operations.owner_payments_retrieve, params, options);
  }

  /**
   * Update an owner payment
   *
   * Updates an owner payment.
   */
  update(params: T.OwnerPaymentsUpdateParams, options?: RequestOptions): Promise<T.OwnerPaymentsUpdateResponse> {
    return this.core.call(operations.owner_payments_update, params, options);
  }
}

export class OwnerPayoutsResource extends APIResource {
  /** Approve an owner payout */
  approve(params: T.OwnerPayoutsApproveParams, options?: RequestOptions): Promise<T.OwnerPayoutsApproveResponse> {
    return this.core.call(operations.owner_payouts_approve, params, options);
  }

  /** Cancel an owner payout */
  cancel(params: T.OwnerPayoutsCancelParams, options?: RequestOptions): Promise<T.OwnerPayoutsCancelResponse> {
    return this.core.call(operations.owner_payouts_cancel, params, options);
  }

  /** Create an owner payout */
  create(params: T.OwnerPayoutsCreateParams, options?: RequestOptions): Promise<T.OwnerPayoutsCreateResponse> {
    return this.core.call(operations.owner_payouts_create, params, options);
  }

  /** List all owner payouts */
  list(params: T.OwnerPayoutsListParams = {}, options?: RequestOptions): PagePromise<T.OwnerPayoutsListResponse> {
    return this.core.paginate(operations.owner_payouts_list, params, options);
  }

  /** Mark an owner payout as failed */
  markFailed(params: T.OwnerPayoutsMarkFailedParams, options?: RequestOptions): Promise<T.OwnerPayoutsMarkFailedResponse> {
    return this.core.call(operations.owner_payouts_mark_failed, params, options);
  }

  /** Mark an owner payout as paid */
  markPaid(params: T.OwnerPayoutsMarkPaidParams, options?: RequestOptions): Promise<T.OwnerPayoutsMarkPaidResponse> {
    return this.core.call(operations.owner_payouts_mark_paid, params, options);
  }

  /** Pay an owner payout */
  pay(params: T.OwnerPayoutsPayParams, options?: RequestOptions): Promise<T.OwnerPayoutsPayResponse> {
    return this.core.call(operations.owner_payouts_pay, params, options);
  }

  /** Preview an owner payout */
  preview(params: T.OwnerPayoutsPreviewParams, options?: RequestOptions): Promise<T.OwnerPayoutsPreviewResponse> {
    return this.core.call(operations.owner_payouts_preview, params, options);
  }

  /** Preview an owner payout approval */
  previewApprove(params: T.OwnerPayoutsPreviewApproveParams, options?: RequestOptions): Promise<T.OwnerPayoutsPreviewApproveResponse> {
    return this.core.call(operations.owner_payouts_preview_approve, params, options);
  }

  /** Retrieve an owner payout */
  retrieve(params: T.OwnerPayoutsRetrieveParams, options?: RequestOptions): Promise<T.OwnerPayoutsRetrieveResponse> {
    return this.core.call(operations.owner_payouts_retrieve, params, options);
  }

  /** Send an owner payout receipt */
  sendReceipt(params: T.OwnerPayoutsSendReceiptParams, options?: RequestOptions): Promise<T.OwnerPayoutsSendReceiptResponse> {
    return this.core.call(operations.owner_payouts_send_receipt, params, options);
  }
}

export class OwnersResource extends APIResource {
  readonly onboarding: OwnersOnboardingResource;
  readonly persons: OwnersPersonsResource;

  constructor(core: Core) {
    super(core);
    this.onboarding = new OwnersOnboardingResource(core);
    this.persons = new OwnersPersonsResource(core);
  }

  /** Create an owner */
  create(params: T.OwnersCreateParams = {}, options?: RequestOptions): Promise<T.OwnersCreateResponse> {
    return this.core.call(operations.owners_create, params, options);
  }

  /** Delete an owner */
  delete(params: T.OwnersDeleteParams, options?: RequestOptions): Promise<T.OwnersDeleteResponse> {
    return this.core.call(operations.owners_delete, params, options);
  }

  /**
   * Invite a supplier to the portal
   *
   * Emails a supplier a link to connect their OneMove login to this record, so they can see the jobs they have been given and quote for new work. Sending again replaces any invitation still outstanding.
   */
  invite(params: T.OwnersInviteParams, options?: RequestOptions): Promise<T.OwnersInviteResponse> {
    return this.core.call(operations.owners_invite, params, options);
  }

  /** List all owners */
  list(params: T.OwnersListParams = {}, options?: RequestOptions): PagePromise<T.OwnersListResponse> {
    return this.core.paginate(operations.owners_list, params, options);
  }

  /** Retrieve an owner */
  retrieve(params: T.OwnersRetrieveParams, options?: RequestOptions): Promise<T.OwnersRetrieveResponse> {
    return this.core.call(operations.owners_retrieve, params, options);
  }

  /** Update an owner */
  update(params: T.OwnersUpdateParams, options?: RequestOptions): Promise<T.OwnersUpdateResponse> {
    return this.core.call(operations.owners_update, params, options);
  }
}

export class OwnersOnboardingResource extends APIResource {
  /** Create an onboarding session */
  create(params: T.OwnersOnboardingCreateParams, options?: RequestOptions): Promise<T.OwnersOnboardingCreateResponse> {
    return this.core.call(operations.owners_onboarding_create, params, options);
  }
}

export class OwnersPersonsResource extends APIResource {
  /** Create a person */
  create(params: T.OwnersPersonsCreateParams, options?: RequestOptions): Promise<T.OwnersPersonsCreateResponse> {
    return this.core.call(operations.owners_persons_create, params, options);
  }

  /**
   * Delete a person
   *
   * Deletes an existing person’s relationship to the account’s legal entity.
   */
  delete(params: T.OwnersPersonsDeleteParams, options?: RequestOptions): Promise<T.OwnersPersonsDeleteResponse> {
    return this.core.call(operations.owners_persons_delete, params, options);
  }

  /** List all persons */
  list(params: T.OwnersPersonsListParams, options?: RequestOptions): PagePromise<T.OwnersPersonsListResponse> {
    return this.core.paginate(operations.owners_persons_list, params, options);
  }

  /** Retrieve a person */
  retrieve(params: T.OwnersPersonsRetrieveParams, options?: RequestOptions): Promise<T.OwnersPersonsRetrieveResponse> {
    return this.core.call(operations.owners_persons_retrieve, params, options);
  }

  /** Update a person */
  update(params: T.OwnersPersonsUpdateParams, options?: RequestOptions): Promise<T.OwnersPersonsUpdateResponse> {
    return this.core.call(operations.owners_persons_update, params, options);
  }
}

export class PaymentInitiationsResource extends APIResource {
  /**
   * Create a payment initiation
   *
   * Create a payment initiation request. Yorlet supports two types of payment initiation: <code>type=inbound_payment</code> initiates a payment from an external bank account to a bank account in Yorlet, and <code>type=outbound_payment</code> initiates a payment from your bank account to an external bank account.
   */
  create(params: T.PaymentInitiationsCreateParams, options?: RequestOptions): Promise<T.PaymentInitiationsCreateResponse> {
    return this.core.call(operations.payment_initiations_create, params, options);
  }

  /**
   * List all payment initiations
   *
   * Returns a list of your payment initiations. The payment initiations are returned sorted by creation date, with the most recently created payment initiations appearing first.
   */
  list(params: T.PaymentInitiationsListParams = {}, options?: RequestOptions): PagePromise<T.PaymentInitiationsListResponse> {
    return this.core.paginate(operations.payment_initiations_list, params, options);
  }

  /**
   * Retrieves a payment initiation
   *
   * Retrieves a Payment Initiation.
   */
  retrieve(params: T.PaymentInitiationsRetrieveParams, options?: RequestOptions): Promise<T.PaymentInitiationsRetrieveResponse> {
    return this.core.call(operations.payment_initiations_retrieve, params, options);
  }

  /**
   * Create a payment initiation token
   *
   * Creates a single-use token that can be used to initiate a payment. Yorlet supports Payment Initiation using [Plaid](https://plaid.com/docs/payment-initiation/), you will need to launch the Payment Initiation flow in Plaid Link with the token returned by this endpoint.
   */
  token(params: T.PaymentInitiationsTokenParams, options?: RequestOptions): Promise<T.PaymentInitiationsTokenResponse> {
    return this.core.call(operations.payment_initiations_token, params, options);
  }
}

export class PaymentMethodSessionsResource extends APIResource {
  /**
   * Create a payment method session
   *
   * Create a new payment method session.
   */
  create(params: T.PaymentMethodSessionsCreateParams, options?: RequestOptions): Promise<T.PaymentMethodSessionsCreateResponse> {
    return this.core.call(operations.payment_method_sessions_create, params, options);
  }

  /**
   * Retrieve a payment method session
   *
   * Retrieve the details about a specific payment method session.
   */
  retrieve(params: T.PaymentMethodSessionsRetrieveParams, options?: RequestOptions): Promise<T.PaymentMethodSessionsRetrieveResponse> {
    return this.core.call(operations.payment_method_sessions_retrieve, params, options);
  }
}

export class PaymentMethodsResource extends APIResource {
  /**
   * Create a payment method
   *
   * Creates a new payment method.
   */
  create(params: T.PaymentMethodsCreateParams, options?: RequestOptions): Promise<T.PaymentMethodsCreateResponse> {
    return this.core.call(operations.payment_methods_create, params, options);
  }

  /**
   * Simulate a bank transfer
   *
   * Simulates an external bank transfer and adds funds to the payment method's balance. This method can only be called in test mode.
   */
  fundBankTransfer(params: T.PaymentMethodsFundBankTransferParams, options?: RequestOptions): Promise<T.PaymentMethodsFundBankTransferResponse> {
    return this.core.call(operations.payment_methods_fund_bank_transfer, params, options);
  }

  /**
   * List all payment methods
   *
   * Returns a list of payment methods.
   */
  list(params: T.PaymentMethodsListParams = {}, options?: RequestOptions): PagePromise<T.PaymentMethodsListResponse> {
    return this.core.paginate(operations.payment_methods_list, params, options);
  }

  /**
   * Retrieve a payment method
   *
   * Retrieves a payment method with the given ID.
   */
  retrieve(params: T.PaymentMethodsRetrieveParams, options?: RequestOptions): Promise<T.PaymentMethodsRetrieveResponse> {
    return this.core.call(operations.payment_methods_retrieve, params, options);
  }

  /**
   * Set up a payment method
   *
   * Creates a setup intent for collecting payment method details.
   */
  setup(params: T.PaymentMethodsSetupParams, options?: RequestOptions): Promise<T.PaymentMethodsSetupResponse> {
    return this.core.call(operations.payment_methods_setup, params, options);
  }
}

export class PaymentPlansResource extends APIResource {
  /**
   * Accept a payment plan
   *
   * Accepts a proposed plan and starts collecting installments. Any installment already due is collected immediately.
   */
  accept(params: T.PaymentPlansAcceptParams, options?: RequestOptions): Promise<T.PaymentPlansAcceptResponse> {
    return this.core.call(operations.payment_plans_accept, params, options);
  }

  /**
   * Cancel a payment plan
   *
   * Stops collecting installments and returns the recovery case to open.
   */
  cancel(params: T.PaymentPlansCancelParams, options?: RequestOptions): Promise<T.PaymentPlansCancelResponse> {
    return this.core.call(operations.payment_plans_cancel, params, options);
  }

  /**
   * Create a payment plan
   *
   * Proposes a plan for a recovery case. The plan only starts collecting once it is accepted.
   */
  create(params: T.PaymentPlansCreateParams, options?: RequestOptions): Promise<T.PaymentPlansCreateResponse> {
    return this.core.call(operations.payment_plans_create, params, options);
  }

  /** List all payment plans */
  list(params: T.PaymentPlansListParams = {}, options?: RequestOptions): PagePromise<T.PaymentPlansListResponse> {
    return this.core.paginate(operations.payment_plans_list, params, options);
  }

  /** Retrieve a payment plan */
  retrieve(params: T.PaymentPlansRetrieveParams, options?: RequestOptions): Promise<T.PaymentPlansRetrieveResponse> {
    return this.core.call(operations.payment_plans_retrieve, params, options);
  }
}

export class PaymentRunsResource extends APIResource {
  /** Approve a payment run */
  approve(params: T.PaymentRunsApproveParams, options?: RequestOptions): Promise<T.PaymentRunsApproveResponse> {
    return this.core.call(operations.payment_runs_approve, params, options);
  }

  /** Cancel a payment run */
  cancel(params: T.PaymentRunsCancelParams, options?: RequestOptions): Promise<T.PaymentRunsCancelResponse> {
    return this.core.call(operations.payment_runs_cancel, params, options);
  }

  /** Create a payment run */
  create(params: T.PaymentRunsCreateParams, options?: RequestOptions): Promise<T.PaymentRunsCreateResponse> {
    return this.core.call(operations.payment_runs_create, params, options);
  }

  /** List all payment runs */
  list(params: T.PaymentRunsListParams = {}, options?: RequestOptions): PagePromise<T.PaymentRunsListResponse> {
    return this.core.paginate(operations.payment_runs_list, params, options);
  }

  /** Retrieve a payment run */
  retrieve(params: T.PaymentRunsRetrieveParams, options?: RequestOptions): Promise<T.PaymentRunsRetrieveResponse> {
    return this.core.call(operations.payment_runs_retrieve, params, options);
  }
}

export class PaymentSessionsResource extends APIResource {
  /**
   * Cancel a payment session
   *
   * Cancels the payment session with the given ID.
   */
  cancel(params: T.PaymentSessionsCancelParams, options?: RequestOptions): Promise<T.PaymentSessionsCancelResponse> {
    return this.core.call(operations.payment_sessions_cancel, params, options);
  }

  /**
   * Create a payment session
   *
   * Creates a new payment session.
   */
  create(params: T.PaymentSessionsCreateParams, options?: RequestOptions): Promise<T.PaymentSessionsCreateResponse> {
    return this.core.call(operations.payment_sessions_create, params, options);
  }

  /**
   * List all payment sessions
   *
   * Returns a list of payment sessions. The payment sessions are returned sorted by creation date, with the most recent payment sessions appearing first.
   */
  list(params: T.PaymentSessionsListParams = {}, options?: RequestOptions): PagePromise<T.PaymentSessionsListResponse> {
    return this.core.paginate(operations.payment_sessions_list, params, options);
  }

  /**
   * Retrieve a payment session
   *
   * Retrieves the payment session with the given ID.
   */
  retrieve(params: T.PaymentSessionsRetrieveParams, options?: RequestOptions): Promise<T.PaymentSessionsRetrieveResponse> {
    return this.core.call(operations.payment_sessions_retrieve, params, options);
  }
}

export class PricesResource extends APIResource {
  /**
   * Create a price
   *
   * Create a price
   */
  create(params: T.PricesCreateParams, options?: RequestOptions): Promise<T.PricesCreateResponse> {
    return this.core.call(operations.prices_create, params, options);
  }

  /**
   * List all prices
   *
   * List all prices
   */
  list(params: T.PricesListParams = {}, options?: RequestOptions): PagePromise<T.PricesListResponse> {
    return this.core.paginate(operations.prices_list, params, options);
  }

  /**
   * Retrieve a price
   *
   * Retrieve a price
   */
  retrieve(params: T.PricesRetrieveParams, options?: RequestOptions): Promise<T.PricesRetrieveResponse> {
    return this.core.call(operations.prices_retrieve, params, options);
  }

  /**
   * Update a price
   *
   * Update a price
   */
  update(params: T.PricesUpdateParams, options?: RequestOptions): Promise<T.PricesUpdateResponse> {
    return this.core.call(operations.prices_update, params, options);
  }
}

export class ProductsResource extends APIResource {
  /**
   * Create a product
   *
   * Create a product
   */
  create(params: T.ProductsCreateParams, options?: RequestOptions): Promise<T.ProductsCreateResponse> {
    return this.core.call(operations.products_create, params, options);
  }

  /**
   * List all products
   *
   * List all products
   */
  list(params: T.ProductsListParams = {}, options?: RequestOptions): PagePromise<T.ProductsListResponse> {
    return this.core.paginate(operations.products_list, params, options);
  }

  /**
   * Retrieve a product
   *
   * Retrieve a product
   */
  retrieve(params: T.ProductsRetrieveParams, options?: RequestOptions): Promise<T.ProductsRetrieveResponse> {
    return this.core.call(operations.products_retrieve, params, options);
  }

  /**
   * Update a product
   *
   * Update a product
   */
  update(params: T.ProductsUpdateParams, options?: RequestOptions): Promise<T.ProductsUpdateResponse> {
    return this.core.call(operations.products_update, params, options);
  }
}

export class RecoveryCasesResource extends APIResource {
  /**
   * Cancel a recovery case
   *
   * Stops recovery and releases the enrolled invoices so no further success fee is charged.
   */
  cancel(params: T.RecoveryCasesCancelParams, options?: RequestOptions): Promise<T.RecoveryCasesCancelResponse> {
    return this.core.call(operations.recovery_cases_cancel, params, options);
  }

  /**
   * Create a recovery case
   *
   * Enrol a customer’s past-due invoices in recovery.
   */
  create(params: T.RecoveryCasesCreateParams, options?: RequestOptions): Promise<T.RecoveryCasesCreateResponse> {
    return this.core.call(operations.recovery_cases_create, params, options);
  }

  /** List all recovery cases */
  list(params: T.RecoveryCasesListParams = {}, options?: RequestOptions): PagePromise<T.RecoveryCasesListResponse> {
    return this.core.paginate(operations.recovery_cases_list, params, options);
  }

  /**
   * Pay a recovery case
   *
   * Settles the case in full, charging every enrolled invoice’s remaining balance to the supplied payment method.
   */
  pay(params: T.RecoveryCasesPayParams, options?: RequestOptions): Promise<T.RecoveryCasesPayResponse> {
    return this.core.call(operations.recovery_cases_pay, params, options);
  }

  /** Retrieve a recovery case */
  retrieve(params: T.RecoveryCasesRetrieveParams, options?: RequestOptions): Promise<T.RecoveryCasesRetrieveResponse> {
    return this.core.call(operations.recovery_cases_retrieve, params, options);
  }

  /**
   * Update a recovery case
   *
   * Update metadata or add eligible invoices to an open case.
   */
  update(params: T.RecoveryCasesUpdateParams, options?: RequestOptions): Promise<T.RecoveryCasesUpdateResponse> {
    return this.core.call(operations.recovery_cases_update, params, options);
  }
}

export class RedactionsResource extends APIResource {
  /**
   * Create a redaction
   *
   * Create a redaction for a customer. Personally identifiable fields on the customer and copied PII on invoices, applications, tenancies, payment methods and verification records are wiped asynchronously. IDs, amounts, dates, and relations are retained. The customer cannot be updated or deleted once redaction has started. Creating the same redaction again returns the existing object, or retries it if the previous attempt failed. Session users must be account admins.
   */
  create(params: T.RedactionsCreateParams, options?: RequestOptions): Promise<T.RedactionsCreateResponse> {
    return this.core.call(operations.redactions_create, params, options);
  }

  /**
   * List redactions
   *
   * List redactions for the account. Filter with `customer` and `status`. Session users must be account admins.
   */
  list(params: T.RedactionsListParams = {}, options?: RequestOptions): PagePromise<T.RedactionsListResponse> {
    return this.core.paginate(operations.redactions_list, params, options);
  }

  /**
   * Retrieve a redaction
   *
   * Retrieve a redaction by ID. Session users must be account admins.
   */
  retrieve(params: T.RedactionsRetrieveParams, options?: RequestOptions): Promise<T.RedactionsRetrieveResponse> {
    return this.core.call(operations.redactions_retrieve, params, options);
  }
}

export class ReferencesResource extends APIResource {
  /** Cancel a reference */
  cancel(params: T.ReferencesCancelParams, options?: RequestOptions): Promise<T.ReferencesCancelResponse> {
    return this.core.call(operations.references_cancel, params, options);
  }

  /** Create a reference */
  create(params: T.ReferencesCreateParams, options?: RequestOptions): Promise<T.ReferencesCreateResponse> {
    return this.core.call(operations.references_create, params, options);
  }

  /** List all references */
  list(params: T.ReferencesListParams = {}, options?: RequestOptions): PagePromise<T.ReferencesListResponse> {
    return this.core.paginate(operations.references_list, params, options);
  }

  /** Retrieve a reference */
  retrieve(params: T.ReferencesRetrieveParams, options?: RequestOptions): Promise<T.ReferencesRetrieveResponse> {
    return this.core.call(operations.references_retrieve, params, options);
  }

  /** Update a reference */
  update(params: T.ReferencesUpdateParams, options?: RequestOptions): Promise<T.ReferencesUpdateResponse> {
    return this.core.call(operations.references_update, params, options);
  }
}

export class RefundsResource extends APIResource {
  /**
   * Create a refund
   *
   * Create a refund for a transaction.
   */
  create(params: T.RefundsCreateParams, options?: RequestOptions): Promise<T.RefundsCreateResponse> {
    return this.core.call(operations.refunds_create, params, options);
  }

  /**
   * List all refunds
   *
   * List all refunds.
   */
  list(params: T.RefundsListParams = {}, options?: RequestOptions): PagePromise<T.RefundsListResponse> {
    return this.core.paginate(operations.refunds_list, params, options);
  }

  /**
   * Retrieve a refund
   *
   * Retrieve a refund by ID.
   */
  retrieve(params: T.RefundsRetrieveParams, options?: RequestOptions): Promise<T.RefundsRetrieveResponse> {
    return this.core.call(operations.refunds_retrieve, params, options);
  }
}

export class RenewalIntentsResource extends APIResource {
  /**
   * Cancel a renewal intent
   *
   * Permanently cancel a renewal intent. This cannot be undone.
   */
  cancel(params: T.RenewalIntentsCancelParams, options?: RequestOptions): Promise<T.RenewalIntentsCancelResponse> {
    return this.core.call(operations.renewal_intents_cancel, params, options);
  }

  /**
   * Complete a renewal intent
   *
   * Completes a renewal intent. For no_renewal type, marks as complete. For rent_increase type, marks as effective (requires status to be accepted or tribunal_decided) and, when `update_subscription` is true, writes the new rent onto the tenancy subscriptions. This cannot be undone.
   */
  complete(params: T.RenewalIntentsCompleteParams, options?: RequestOptions): Promise<T.RenewalIntentsCompleteResponse> {
    return this.core.call(operations.renewal_intents_complete, params, options);
  }

  /**
   * Create a renewal intent
   *
   * Creates a new renewal intent. Pass type "rent_increase" to create a rent review intent. Rent review intents include a due_at date indicating the suggested notice serving date. Pass assignee to assign the intent to a user.
   */
  create(params: T.RenewalIntentsCreateParams, options?: RequestOptions): Promise<T.RenewalIntentsCreateResponse> {
    return this.core.call(operations.renewal_intents_create, params, options);
  }

  /**
   * List all renewal intents
   *
   * Returns a list of renewal intents. Supports filtering by status (single via `status` or multiple via `statuses`), excluding statuses via `exclude_statuses`, type, assignee, unit, and building. Renewal intents are returned sorted by creation date, with the most recent first.
   */
  list(params: T.RenewalIntentsListParams = {}, options?: RequestOptions): PagePromise<T.RenewalIntentsListResponse> {
    return this.core.paginate(operations.renewal_intents_list, params, options);
  }

  /**
   * Retrieve a renewal intent
   *
   * Retrieves the renewal intent with the given ID.
   */
  retrieve(params: T.RenewalIntentsRetrieveParams, options?: RequestOptions): Promise<T.RenewalIntentsRetrieveResponse> {
    return this.core.call(operations.renewal_intents_retrieve, params, options);
  }

  /**
   * Reverse an effective rent increase
   *
   * Reverses a rent increase that has already taken effect. This is intended for cases where a tenant referred the increase to a tribunal before the effective date but did not communicate this in time. The intent status is reverted to challenged, the subscription schedule change is undone, and the intent is re-linked to the tenancy. Only applicable to rent_increase intents in effective status.
   */
  reverse(params: T.RenewalIntentsReverseParams, options?: RequestOptions): Promise<T.RenewalIntentsReverseResponse> {
    return this.core.call(operations.renewal_intents_reverse, params, options);
  }

  /**
   * Send the rent increase notice email
   *
   * Sends (or re-sends) the rent increase notice email with the Form 4 attached to the tenants on the source tenancy. Only valid for rent_increase intents that have already had notice served and have a Form 4 attached. Pass `notice_documents` to include documents already attached to the renewal intent.
   */
  sendNoticeEmail(params: T.RenewalIntentsSendNoticeEmailParams, options?: RequestOptions): Promise<T.RenewalIntentsSendNoticeEmailResponse> {
    return this.core.call(operations.renewal_intents_send_notice_email, params, options);
  }

  /**
   * Update a renewal intent
   *
   * Updates the specified renewal intent. For rent_increase type, you can transition the status through the rent increase flow (pending -> notice_served -> accepted/challenged -> effective) and set rent increase fields. Serving notice schedules the new rent on the tenancy subscriptions from the effective date. The notice_served_at date cannot be in the past. By default, notice can only be served on or after the system-suggested due date, and the effective_date must be at least 12 months after the last rent increase or tenancy start. Accounts can enable the renewals "allow_early_notice" setting to waive those timing restrictions and serve notice at any time without enforcing the 12-month cycle. The effective_date must always be at least 2 months after notice_served_at. Pass send_form_4=true alongside a status=notice_served transition to email the tenants the rent increase notice with the Form 4 attached. Pass rent_increase.charges to set the bills or charges included in the rent (Form 4A section 4.7); they are printed on the notice generated when notice is served.
   */
  update(params: T.RenewalIntentsUpdateParams, options?: RequestOptions): Promise<T.RenewalIntentsUpdateResponse> {
    return this.core.call(operations.renewal_intents_update, params, options);
  }
}

export class SubscriptionItemsResource extends APIResource {
  /**
   * Create a subscription item
   *
   * Create a subscription item
   */
  create(params: T.SubscriptionItemsCreateParams, options?: RequestOptions): Promise<T.SubscriptionItemsCreateResponse> {
    return this.core.call(operations.subscription_items_create, params, options);
  }

  /**
   * Delete a subscription item
   *
   * Delete a subscription item
   */
  delete(params: T.SubscriptionItemsDeleteParams, options?: RequestOptions): Promise<T.SubscriptionItemsDeleteResponse> {
    return this.core.call(operations.subscription_items_delete, params, options);
  }

  /**
   * List all subscription items
   *
   * List all subscription items
   */
  list(params: T.SubscriptionItemsListParams = {}, options?: RequestOptions): PagePromise<T.SubscriptionItemsListResponse> {
    return this.core.paginate(operations.subscription_items_list, params, options);
  }

  /**
   * Retrieve a subscription item
   *
   * Retrieve a subscription item
   */
  retrieve(params: T.SubscriptionItemsRetrieveParams, options?: RequestOptions): Promise<T.SubscriptionItemsRetrieveResponse> {
    return this.core.call(operations.subscription_items_retrieve, params, options);
  }

  /**
   * Update a subscription item
   *
   * Update a subscription item
   */
  update(params: T.SubscriptionItemsUpdateParams, options?: RequestOptions): Promise<T.SubscriptionItemsUpdateResponse> {
    return this.core.call(operations.subscription_items_update, params, options);
  }
}

export class SubscriptionsResource extends APIResource {
  /**
   * Cancel a subscription
   *
   * Cancel a subscription
   */
  cancel(params: T.SubscriptionsCancelParams, options?: RequestOptions): Promise<T.SubscriptionsCancelResponse> {
    return this.core.call(operations.subscriptions_cancel, params, options);
  }

  /**
   * Create a subscription
   *
   * Create a subscription
   */
  create(params: T.SubscriptionsCreateParams, options?: RequestOptions): Promise<T.SubscriptionsCreateResponse> {
    return this.core.call(operations.subscriptions_create, params, options);
  }

  /**
   * List all subscriptions
   *
   * A list object with a data property that contains an array of subscriptions.
   */
  list(params: T.SubscriptionsListParams = {}, options?: RequestOptions): PagePromise<T.SubscriptionsListResponse> {
    return this.core.paginate(operations.subscriptions_list, params, options);
  }

  /**
   * Progress a subscription
   *
   * Progress a subscription
   */
  progress(params: T.SubscriptionsProgressParams, options?: RequestOptions): Promise<T.SubscriptionsProgressResponse> {
    return this.core.call(operations.subscriptions_progress, params, options);
  }

  /**
   * Retrieve a subscription
   *
   * Retrieve a subscription
   */
  retrieve(params: T.SubscriptionsRetrieveParams, options?: RequestOptions): Promise<T.SubscriptionsRetrieveResponse> {
    return this.core.call(operations.subscriptions_retrieve, params, options);
  }

  /**
   * Update a subscription
   *
   * Update a subscription
   */
  update(params: T.SubscriptionsUpdateParams, options?: RequestOptions): Promise<T.SubscriptionsUpdateResponse> {
    return this.core.call(operations.subscriptions_update, params, options);
  }
}

export class TasksResource extends APIResource {
  /** Create a task */
  create(params: T.TasksCreateParams, options?: RequestOptions): Promise<T.TasksCreateResponse> {
    return this.core.call(operations.tasks_create, params, options);
  }

  /** Delete a task */
  delete(params: T.TasksDeleteParams, options?: RequestOptions): Promise<T.TasksDeleteResponse> {
    return this.core.call(operations.tasks_delete, params, options);
  }

  /** List all tasks */
  list(params: T.TasksListParams = {}, options?: RequestOptions): PagePromise<T.TasksListResponse> {
    return this.core.paginate(operations.tasks_list, params, options);
  }

  /** Retrieve a task */
  retrieve(params: T.TasksRetrieveParams, options?: RequestOptions): Promise<T.TasksRetrieveResponse> {
    return this.core.call(operations.tasks_retrieve, params, options);
  }

  /** Update a task */
  update(params: T.TasksUpdateParams, options?: RequestOptions): Promise<T.TasksUpdateResponse> {
    return this.core.call(operations.tasks_update, params, options);
  }
}

export class TaxFilingsResource extends APIResource {
  /** Create a tax filing */
  create(params: T.TaxFilingsCreateParams, options?: RequestOptions): Promise<T.TaxFilingsCreateResponse> {
    return this.core.call(operations.tax_filings_create, params, options);
  }

  /** List all tax filings */
  list(params: T.TaxFilingsListParams = {}, options?: RequestOptions): PagePromise<T.TaxFilingsListResponse> {
    return this.core.paginate(operations.tax_filings_list, params, options);
  }

  /** Retrieve a tax filing */
  retrieve(params: T.TaxFilingsRetrieveParams, options?: RequestOptions): Promise<T.TaxFilingsRetrieveResponse> {
    return this.core.call(operations.tax_filings_retrieve, params, options);
  }
}

export class TaxFormsResource extends APIResource {
  /** Create a tax form */
  create(params: T.TaxFormsCreateParams, options?: RequestOptions): Promise<T.TaxFormsCreateResponse> {
    return this.core.call(operations.tax_forms_create, params, options);
  }

  /** Delete a tax form */
  delete(params: T.TaxFormsDeleteParams, options?: RequestOptions): Promise<T.TaxFormsDeleteResponse> {
    return this.core.call(operations.tax_forms_delete, params, options);
  }

  /** List all tax forms */
  list(params: T.TaxFormsListParams = {}, options?: RequestOptions): PagePromise<T.TaxFormsListResponse> {
    return this.core.paginate(operations.tax_forms_list, params, options);
  }

  /** Retrieve a tax form */
  retrieve(params: T.TaxFormsRetrieveParams, options?: RequestOptions): Promise<T.TaxFormsRetrieveResponse> {
    return this.core.call(operations.tax_forms_retrieve, params, options);
  }
}

export class TaxRatesResource extends APIResource {
  /**
   * Create a tax rate
   *
   * Create a tax rate
   */
  create(params: T.TaxRatesCreateParams, options?: RequestOptions): Promise<T.TaxRatesCreateResponse> {
    return this.core.call(operations.tax_rates_create, params, options);
  }

  /**
   * List all tax rates
   *
   * List all tax rates
   */
  list(params: T.TaxRatesListParams = {}, options?: RequestOptions): PagePromise<T.TaxRatesListResponse> {
    return this.core.paginate(operations.tax_rates_list, params, options);
  }

  /**
   * Retrieve a tax rate
   *
   * Retrieve a tax rate
   */
  retrieve(params: T.TaxRatesRetrieveParams, options?: RequestOptions): Promise<T.TaxRatesRetrieveResponse> {
    return this.core.call(operations.tax_rates_retrieve, params, options);
  }

  /**
   * Update a tax rate
   *
   * Update a tax rate
   */
  update(params: T.TaxRatesUpdateParams, options?: RequestOptions): Promise<T.TaxRatesUpdateResponse> {
    return this.core.call(operations.tax_rates_update, params, options);
  }
}

export class TenanciesResource extends APIResource {
  /**
   * Cancel a tenancy
   *
   * Cancels a tenancy, optionally scheduling the cancellation for a future date. By default, associated subscriptions are also canceled and a credit note is generated for any prepaid period.
   */
  cancel(params: T.TenanciesCancelParams, options?: RequestOptions): Promise<T.TenanciesCancelResponse> {
    return this.core.call(operations.tenancies_cancel, params, options);
  }

  /**
   * List all tenancies
   *
   * Returns a list of tenancies. Supports filtering by status, assignee, building, customer, unit, and date range. Tenancies are returned sorted by creation date, with the most recent first.
   */
  list(params: T.TenanciesListParams = {}, options?: RequestOptions): PagePromise<T.TenanciesListResponse> {
    return this.core.paginate(operations.tenancies_list, params, options);
  }

  /**
   * Retrieve a tenancy
   *
   * Retrieves the tenancy with the given ID.
   */
  retrieve(params: T.TenanciesRetrieveParams, options?: RequestOptions): Promise<T.TenanciesRetrieveResponse> {
    return this.core.call(operations.tenancies_retrieve, params, options);
  }

  /**
   * Send compliance documents
   *
   * Emails the unit's current compliance documents (EPC, electric safety, gas safety) to the tenancy's customers.
   */
  sendCompliance(params: T.TenanciesSendComplianceParams, options?: RequestOptions): Promise<T.TenanciesSendComplianceResponse> {
    return this.core.call(operations.tenancies_send_compliance, params, options);
  }

  /**
   * Stop a scheduled tenancy cancellation
   *
   * Stops a pending (future-dated) tenancy cancellation, clearing the scheduled cancellation date and reversing the scheduled cancellation of any still-active associated subscriptions.
   */
  stopCancellation(params: T.TenanciesStopCancellationParams, options?: RequestOptions): Promise<T.TenanciesStopCancellationResponse> {
    return this.core.call(operations.tenancies_stop_cancellation, params, options);
  }

  /**
   * Update a tenancy
   *
   * Updates the assignee or review configuration on a tenancy. Most other fields are managed via the lease changes sub-resource or the application that created the tenancy.
   */
  update(params: T.TenanciesUpdateParams, options?: RequestOptions): Promise<T.TenanciesUpdateResponse> {
    return this.core.call(operations.tenancies_update, params, options);
  }
}

export class TerminalResource extends APIResource {
  readonly locations: TerminalLocationsResource;
  readonly offers: TerminalOffersResource;
  readonly readers: TerminalReadersResource;

  constructor(core: Core) {
    super(core);
    this.locations = new TerminalLocationsResource(core);
    this.offers = new TerminalOffersResource(core);
    this.readers = new TerminalReadersResource(core);
  }
}

export class TerminalLocationsResource extends APIResource {
  /**
   * Create a terminal location
   *
   * Create a terminal location.
   */
  create(params: T.TerminalLocationsCreateParams, options?: RequestOptions): Promise<T.TerminalLocationsCreateResponse> {
    return this.core.call(operations.terminal_locations_create, params, options);
  }

  /**
   * List all terminal locations
   *
   * List all terminal locations.
   */
  list(params: T.TerminalLocationsListParams = {}, options?: RequestOptions): PagePromise<T.TerminalLocationsListResponse> {
    return this.core.paginate(operations.terminal_locations_list, params, options);
  }

  /**
   * Retrieve a terminal location
   *
   * Retrieve a terminal location.
   */
  retrieve(params: T.TerminalLocationsRetrieveParams, options?: RequestOptions): Promise<T.TerminalLocationsRetrieveResponse> {
    return this.core.call(operations.terminal_locations_retrieve, params, options);
  }

  /**
   * Update a terminal location
   *
   * Update a terminal location.
   */
  update(params: T.TerminalLocationsUpdateParams, options?: RequestOptions): Promise<T.TerminalLocationsUpdateResponse> {
    return this.core.call(operations.terminal_locations_update, params, options);
  }
}

export class TerminalOffersResource extends APIResource {
  /**
   * Create a terminal offer
   *
   * Create a terminal offer.
   */
  create(params: T.TerminalOffersCreateParams, options?: RequestOptions): Promise<T.TerminalOffersCreateResponse> {
    return this.core.call(operations.terminal_offers_create, params, options);
  }

  /**
   * List all terminal offers
   *
   * List all terminal offers.
   */
  list(params: T.TerminalOffersListParams = {}, options?: RequestOptions): PagePromise<T.TerminalOffersListResponse> {
    return this.core.paginate(operations.terminal_offers_list, params, options);
  }

  /**
   * Retrieve a terminal offer
   *
   * Retrieve a terminal offer.
   */
  retrieve(params: T.TerminalOffersRetrieveParams, options?: RequestOptions): Promise<T.TerminalOffersRetrieveResponse> {
    return this.core.call(operations.terminal_offers_retrieve, params, options);
  }
}

export class TerminalReadersResource extends APIResource {
  /**
   * Cancel the action of a terminal reader
   *
   * Cancel the action of a terminal reader.
   */
  cancelAction(params: T.TerminalReadersCancelActionParams, options?: RequestOptions): Promise<T.TerminalReadersCancelActionResponse> {
    return this.core.call(operations.terminal_readers_cancel_action, params, options);
  }

  /**
   * Create a terminal reader
   *
   * Create a terminal reader.
   */
  create(params: T.TerminalReadersCreateParams, options?: RequestOptions): Promise<T.TerminalReadersCreateResponse> {
    return this.core.call(operations.terminal_readers_create, params, options);
  }

  /**
   * List all terminal readers
   *
   * List all terminal readers.
   */
  list(params: T.TerminalReadersListParams = {}, options?: RequestOptions): PagePromise<T.TerminalReadersListResponse> {
    return this.core.paginate(operations.terminal_readers_list, params, options);
  }
}

export class TestHelpersResource extends APIResource {
  /**
   * Simulate an inbound email
   *
   * Creates an inbound email as if it were received at a provisioned address. Only available in sandbox. If the recipient is the agent address, the email agent may draft a reply.
   */
  emailSimulateInbound(params: T.TestHelpersEmailSimulateInboundParams, options?: RequestOptions): Promise<T.TestHelpersEmailSimulateInboundResponse> {
    return this.core.call(operations.test_helpers_email_simulate_inbound, params, options);
  }

  /** Simulate the outcome of a reference */
  referenceSimulateOutcome(params: T.TestHelpersReferenceSimulateOutcomeParams, options?: RequestOptions): Promise<T.TestHelpersReferenceSimulateOutcomeResponse> {
    return this.core.call(operations.test_helpers_reference_simulate_outcome, params, options);
  }

  /**
   * Simulate the progression of a subscription
   *
   * Advances a subscription to its next billing period, even if the due date is in the future. Only available in sandbox.
   */
  subscriptionSimulateProgress(params: T.TestHelpersSubscriptionSimulateProgressParams, options?: RequestOptions): Promise<T.TestHelpersSubscriptionSimulateProgressResponse> {
    return this.core.call(operations.test_helpers_subscription_simulate_progress, params, options);
  }
}

export class ThreadsResource extends APIResource {
  /**
   * List threads
   *
   * Returns a list of threads. Supports filtering by `channel`, `status`, `customer`, `owner`, `assignee`, and `unread`. Pass `unassigned` as the assignee to return threads with no assignee. Pass `unread=true` (session auth) to return threads with inbound messages the current user has not seen. Date-range filters apply to `last_message_at`.
   */
  list(params: T.ThreadsListParams = {}, options?: RequestOptions): PagePromise<T.ThreadsListResponse> {
    return this.core.paginate(operations.threads_list, params, options);
  }

  /**
   * List timeline entries
   *
   * Returns paginated thread activity, newest first. Filter by `type` (`message`, `status_change`, `assignee_change`). Pass `expand[]=message` to hydrate the message object.
   */
  listTimelineEntries(params: T.ThreadsListTimelineEntriesParams, options?: RequestOptions): PagePromise<T.ThreadsListTimelineEntriesResponse> {
    return this.core.paginate(operations.threads_list_timeline_entries, params, options);
  }

  /**
   * Retrieve a thread
   *
   * Returns the thread. Pass `include[]=timeline_entries` for the first page of activity, or list `GET /v1/threads/:id/timeline_entries` for paginated history. Expand `assignee` and `actor.user` to hydrate user objects.
   */
  retrieve(params: T.ThreadsRetrieveParams, options?: RequestOptions): Promise<T.ThreadsRetrieveResponse> {
    return this.core.call(operations.threads_retrieve, params, options);
  }

  /**
   * Update a thread
   *
   * Update a thread’s status or assignee. Each change is recorded as a timeline entry.
   */
  update(params: T.ThreadsUpdateParams, options?: RequestOptions): Promise<T.ThreadsUpdateResponse> {
    return this.core.call(operations.threads_update, params, options);
  }
}

export class TransactionsResource extends APIResource {
  /**
   * Cancel a transaction
   *
   * Cancels the transaction.
   */
  cancel(params: T.TransactionsCancelParams, options?: RequestOptions): Promise<T.TransactionsCancelResponse> {
    return this.core.call(operations.transactions_cancel, params, options);
  }

  /**
   * Confirm a transaction
   *
   * Confirms the transaction.
   */
  confirm(params: T.TransactionsConfirmParams, options?: RequestOptions): Promise<T.TransactionsConfirmResponse> {
    return this.core.call(operations.transactions_confirm, params, options);
  }

  /**
   * Create a transaction
   *
   * Create a transaction
   */
  create(params: T.TransactionsCreateParams, options?: RequestOptions): Promise<T.TransactionsCreateResponse> {
    return this.core.call(operations.transactions_create, params, options);
  }

  /**
   * List all transactions
   *
   * List all transactions
   */
  list(params: T.TransactionsListParams = {}, options?: RequestOptions): PagePromise<T.TransactionsListResponse> {
    return this.core.paginate(operations.transactions_list, params, options);
  }

  /**
   * Resend a receipt for a transaction
   *
   * Resend a receipt for a transaction
   */
  resendReceipt(params: T.TransactionsResendReceiptParams, options?: RequestOptions): Promise<T.TransactionsResendReceiptResponse> {
    return this.core.call(operations.transactions_resend_receipt, params, options);
  }

  /**
   * Retrieve a transaction
   *
   * Retrieve a transaction
   */
  retrieve(params: T.TransactionsRetrieveParams, options?: RequestOptions): Promise<T.TransactionsRetrieveResponse> {
    return this.core.call(operations.transactions_retrieve, params, options);
  }

  /**
   * Terminal handoff for a transaction
   *
   * Terminal handoff for a transaction
   */
  terminalHandoff(params: T.TransactionsTerminalHandoffParams, options?: RequestOptions): Promise<T.TransactionsTerminalHandoffResponse> {
    return this.core.call(operations.transactions_terminal_handoff, params, options);
  }

  /**
   * Update a transaction
   *
   * Update a transaction
   */
  update(params: T.TransactionsUpdateParams, options?: RequestOptions): Promise<T.TransactionsUpdateResponse> {
    return this.core.call(operations.transactions_update, params, options);
  }
}

export class TransfersResource extends APIResource {
  readonly reversals: TransfersReversalsResource;

  constructor(core: Core) {
    super(core);
    this.reversals = new TransfersReversalsResource(core);
  }

  /** Create a transfer */
  create(params: T.TransfersCreateParams, options?: RequestOptions): Promise<T.TransfersCreateResponse> {
    return this.core.call(operations.transfers_create, params, options);
  }

  /** List all transfers */
  list(params: T.TransfersListParams = {}, options?: RequestOptions): PagePromise<T.TransfersListResponse> {
    return this.core.paginate(operations.transfers_list, params, options);
  }

  /** Retrieve a transfer */
  retrieve(params: T.TransfersRetrieveParams, options?: RequestOptions): Promise<T.TransfersRetrieveResponse> {
    return this.core.call(operations.transfers_retrieve, params, options);
  }

  /** Update a transfer */
  update(params: T.TransfersUpdateParams, options?: RequestOptions): Promise<T.TransfersUpdateResponse> {
    return this.core.call(operations.transfers_update, params, options);
  }
}

export class TransfersReversalsResource extends APIResource {
  /** Create a transfer reversal */
  create(params: T.TransfersReversalsCreateParams, options?: RequestOptions): Promise<T.TransfersReversalsCreateResponse> {
    return this.core.call(operations.transfers_reversals_create, params, options);
  }

  /** List all transfer reversals */
  list(params: T.TransfersReversalsListParams, options?: RequestOptions): PagePromise<T.TransfersReversalsListResponse> {
    return this.core.paginate(operations.transfers_reversals_list, params, options);
  }

  /** Retrieve a transfer reversal */
  retrieve(params: T.TransfersReversalsRetrieveParams, options?: RequestOptions): Promise<T.TransfersReversalsRetrieveResponse> {
    return this.core.call(operations.transfers_reversals_retrieve, params, options);
  }

  /** Update a transfer reversal */
  update(params: T.TransfersReversalsUpdateParams, options?: RequestOptions): Promise<T.TransfersReversalsUpdateResponse> {
    return this.core.call(operations.transfers_reversals_update, params, options);
  }
}

export class UnitGroupsResource extends APIResource {
  /** Create a unit group */
  create(params: T.UnitGroupsCreateParams, options?: RequestOptions): Promise<T.UnitGroupsCreateResponse> {
    return this.core.call(operations.unit_groups_create, params, options);
  }

  /** Delete a unit group */
  delete(params: T.UnitGroupsDeleteParams, options?: RequestOptions): Promise<T.UnitGroupsDeleteResponse> {
    return this.core.call(operations.unit_groups_delete, params, options);
  }

  /** List all unit groups */
  list(params: T.UnitGroupsListParams = {}, options?: RequestOptions): PagePromise<T.UnitGroupsListResponse> {
    return this.core.paginate(operations.unit_groups_list, params, options);
  }

  /** Retrieve a unit group */
  retrieve(params: T.UnitGroupsRetrieveParams, options?: RequestOptions): Promise<T.UnitGroupsRetrieveResponse> {
    return this.core.call(operations.unit_groups_retrieve, params, options);
  }

  /** Update a unit group */
  update(params: T.UnitGroupsUpdateParams, options?: RequestOptions): Promise<T.UnitGroupsUpdateResponse> {
    return this.core.call(operations.unit_groups_update, params, options);
  }
}

export class UnitOwnersResource extends APIResource {
  /** List all unit owners */
  list(params: T.UnitOwnersListParams = {}, options?: RequestOptions): PagePromise<T.UnitOwnersListResponse> {
    return this.core.paginate(operations.unit_owners_list, params, options);
  }

  /** Update a unit owner */
  update(params: T.UnitOwnersUpdateParams, options?: RequestOptions): Promise<T.UnitOwnersUpdateResponse> {
    return this.core.call(operations.unit_owners_update, params, options);
  }
}

export class UnitsResource extends APIResource {
  /**
   * Apply for a unit
   *
   * Starts a self-serve application for a unit that has been released to the market, using the account default application configuration and contract template. The applicant is emailed a link to complete the application themselves. Requires self-serve applications to be enabled on the account, and the unit to be in the `to_let` availability state.
   */
  apply(params: T.UnitsApplyParams, options?: RequestOptions): Promise<T.UnitsApplyResponse> {
    return this.core.call(operations.units_apply, params, options);
  }

  /**
   * Create a unit
   *
   * Creates a unit.
   */
  create(params: T.UnitsCreateParams, options?: RequestOptions): Promise<T.UnitsCreateResponse> {
    return this.core.call(operations.units_create, params, options);
  }

  /**
   * Delete a unit
   *
   * Permanently deletes a unit. This cannot be undone.
   */
  delete(params: T.UnitsDeleteParams, options?: RequestOptions): Promise<T.UnitsDeleteResponse> {
    return this.core.call(operations.units_delete, params, options);
  }

  /**
   * Hold a unit back from the market
   *
   * Holds a unit back from the market, so it is not offered to leads or applicants while works, an owner instruction, or an eviction is outstanding.
   */
  hold(params: T.UnitsHoldParams, options?: RequestOptions): Promise<T.UnitsHoldResponse> {
    return this.core.call(operations.units_hold, params, options);
  }

  /**
   * List all units
   *
   * Returns a list of units. The units are returned sorted by creation date, with the most recent units appearing first. Pass `compliance=non_compliant` for units with a missing or expired EPC, electrical safety, or gas safety certificate, or `compliance=expiring` for certificates due within 60 days. `timeframe` is a number of days and selects the expiring set instead.
   */
  list(params: T.UnitsListParams = {}, options?: RequestOptions): PagePromise<T.UnitsListResponse> {
    return this.core.paginate(operations.units_list, params, options);
  }

  /**
   * Release a unit to the market
   *
   * Releases a unit to the market so it can be marketed and applied for. A unit that is still occupied can be released once its outgoing tenancy has an end date, which puts it in the `to_let` availability state ahead of the move-out.
   */
  release(params: T.UnitsReleaseParams, options?: RequestOptions): Promise<T.UnitsReleaseResponse> {
    return this.core.call(operations.units_release, params, options);
  }

  /**
   * Retrieve a unit
   *
   * Retrieves the unit with the given ID.
   */
  retrieve(params: T.UnitsRetrieveParams, options?: RequestOptions): Promise<T.UnitsRetrieveResponse> {
    return this.core.call(operations.units_retrieve, params, options);
  }

  /**
   * Update a unit
   *
   * Updates the specified unit by setting the values of the parameters passed. Any parameters not provided will be left unchanged.
   */
  update(params: T.UnitsUpdateParams, options?: RequestOptions): Promise<T.UnitsUpdateResponse> {
    return this.core.call(operations.units_update, params, options);
  }
}

export class VerificationSessionsResource extends APIResource {
  /** Create a verification session */
  create(params: T.VerificationSessionsCreateParams, options?: RequestOptions): Promise<T.VerificationSessionsCreateResponse> {
    return this.core.call(operations.verification_sessions_create, params, options);
  }

  /** List all verification sessions */
  list(params: T.VerificationSessionsListParams = {}, options?: RequestOptions): PagePromise<T.VerificationSessionsListResponse> {
    return this.core.paginate(operations.verification_sessions_list, params, options);
  }

  /** Retrieve a verification session */
  retrieve(params: T.VerificationSessionsRetrieveParams, options?: RequestOptions): Promise<T.VerificationSessionsRetrieveResponse> {
    return this.core.call(operations.verification_sessions_retrieve, params, options);
  }
}

export class WebhookEndpointsResource extends APIResource {
  /**
   * Create a webhook endpoint
   *
   * Creates a webhook endpoint.
   */
  create(params: T.WebhookEndpointsCreateParams, options?: RequestOptions): Promise<T.WebhookEndpointsCreateResponse> {
    return this.core.call(operations.webhook_endpoints_create, params, options);
  }

  /**
   * Delete a webhook endpoint
   *
   * Permanently deletes a webhook endpoint. This cannot be undone.
   */
  delete(params: T.WebhookEndpointsDeleteParams, options?: RequestOptions): Promise<T.WebhookEndpointsDeleteResponse> {
    return this.core.call(operations.webhook_endpoints_delete, params, options);
  }

  /**
   * List all webhook endpoints
   *
   * Returns a list of webhook endpoints. The webhook endpoints are returned sorted by creation date, with the most recent webhook endpoints appearing first.
   */
  list(params: T.WebhookEndpointsListParams = {}, options?: RequestOptions): PagePromise<T.WebhookEndpointsListResponse> {
    return this.core.paginate(operations.webhook_endpoints_list, params, options);
  }

  /**
   * Retrieve a webhook endpoint
   *
   * Retrieves the webhook endpoint with the given ID.
   */
  retrieve(params: T.WebhookEndpointsRetrieveParams, options?: RequestOptions): Promise<T.WebhookEndpointsRetrieveResponse> {
    return this.core.call(operations.webhook_endpoints_retrieve, params, options);
  }

  /**
   * Roll a webhook endpoint signing secret
   *
   * Generates a new signing secret for the webhook endpoint, invalidating the previous one. Use this if the existing secret has been compromised.
   */
  rollSecret(params: T.WebhookEndpointsRollSecretParams, options?: RequestOptions): Promise<T.WebhookEndpointsRollSecretResponse> {
    return this.core.call(operations.webhook_endpoints_roll_secret, params, options);
  }

  /**
   * Update a webhook endpoint
   *
   * Updates the specified webhook endpoint by setting the values of the parameters passed. Any parameters not provided will be left unchanged.
   */
  update(params: T.WebhookEndpointsUpdateParams, options?: RequestOptions): Promise<T.WebhookEndpointsUpdateResponse> {
    return this.core.call(operations.webhook_endpoints_update, params, options);
  }
}
