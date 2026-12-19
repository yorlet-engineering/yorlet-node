// Generated from the OpenAPI spec. Do not edit: changes are overwritten when the SDK is regenerated.

export type Event = {
  /** Unique identifier for the object. */
  id: string;
  /** Time at which the object was created. Measured in seconds since the Unix epoch. */
  created: number;
  /** The account that the object belongs to. Only returned if the request is made with a valid Yorlet-Context header. */
  account?: string;
  /** Only returned if the object has been deleted. */
  deleted?: boolean;
  object: "event";
  /** The API version used to render `data`. When retrieving an event this is your account API version; webhook deliveries use the receiving endpoint's pinned version. */
  api_version: string | null;
  /** The data associated with the event. */
  data: {
    /** The data object associated with the event. */
    object: Record<string, unknown>;
    /** The previous attributes of the data object, present for update events. */
    previous_attributes?: Record<string, unknown> | null;
  };
  request: {
    /** The principal that caused the event. `null` for events emitted before actor attribution existed. */
    actor: {
      /** The kind of principal that caused the event. */
      type: "user" | "agent" | "api_key" | "system";
      /** The ID of the principal (user, agent key, or API key). */
      id: string | null;
      /** A human-readable name for the principal, if available. */
      name: string | null;
      /** The API key used, when authenticated with a key. */
      key_id: string | null;
      /** The API key type, when authenticated with a key. */
      key_type: string | null;
    } | null;
    /** Whether the request was made from the customer portal. */
    customer_portal: boolean;
    /** Whether the request was made from the dashboard. */
    from_dashboard: boolean;
    /** The ID of the request. */
    id: string | null;
    /** The idempotency key of the request. */
    idempotency_key: string | null;
  };
  /** The type of the event. */
  type: string;
};

export type Coupon = {
  /** Unique identifier for the object. */
  id: string;
  /** Time at which the object was created. Measured in seconds since the Unix epoch. */
  created: number;
  /** The account that the object belongs to. Only returned if the request is made with a valid Yorlet-Context header. */
  account?: string;
  /** Only returned if the object has been deleted. */
  deleted?: boolean;
  object: "coupon";
  /** The fixed amount that will be taken off the subtotal of any invoices for this customer. */
  amount_off: number | null;
  /** Details on what the coupon can be applied to. */
  applies_to: {
    /** The types of invoice items the coupon can be applied to. */
    invoice_item_types: string[] | null;
  };
  /** Three-letter ISO currency code, in lowercase. Must be a supported currency. */
  currency: string;
  /** Describes how long a customer who applies this coupon will get the discount. */
  duration: string | null;
  /** If `duration` is `repeating`, the number of months the coupon applies. Null if coupon does not have a duration in months. */
  duration_in_months: number | null;
  /** Maximum number of times this coupon can be redeemed, in total, before it is no longer valid. */
  max_redemptions: number | null;
  /** Set of key-value pairs that you can attach to an object. This can be useful for storing additional information about the object in a structured format. */
  metadata: Record<string, string> | null;
  /** Name of the coupon displayed to customers on, for instance, invoices or receipts. */
  name: string | null;
  /** Percent that will be taken off the subtotal of any invoices for this customer for the duration of the coupon. */
  percent_off: number | null;
  /** Date after which the coupon can no longer be redeemed. */
  redeem_by: number | null;
  /** Number of times this coupon has been applied to a customer. */
  times_redeemed?: number;
  /** Whether the coupon is currently valid and can still be redeemed. */
  valid: boolean;
};

export type CreditGrant = {
  /** Unique identifier for the object. */
  id: string;
  /** Time at which the object was created. Measured in seconds since the Unix epoch. */
  created: number;
  /** The account that the object belongs to. Only returned if the request is made with a valid Yorlet-Context header. */
  account?: string;
  /** Only returned if the object has been deleted. */
  deleted?: boolean;
  object: "credit_grant";
  /** The total amount of the credit grant. */
  amount: number;
  /** The remaining amount of the credit grant that has not yet been used. */
  amount_remaining: number;
  /** The amount of the credit grant that has been used. */
  amount_used: number;
  /** Configuration that controls when and how the credit grant can be applied. */
  applicability_config: {
    /** The limits that apply to the credit grant. */
    limits?: {
      /** The maximum amount of credit per invoice item. */
      max_credit_per_invoice_item?: number;
    };
    /** The scope that the credit grant can be applied to. */
    scope?: {
      /** The application ID that must match the invoice application ID. */
      application?: string;
      /** The type of invoice item that the credit grant can be applied to. */
      invoice_item_type?: "rent";
    };
  } | null;
  /** Three-letter ISO currency code, in lowercase. Must be a supported currency. */
  currency: "gbp" | "usd" | "eur" | "sek";
  /** The ID of the customer the credit grant is for. */
  customer: string | Record<string, unknown>;
  /** Set of key-value pairs that you can attach to an object. This can be useful for storing additional information about the object in a structured format. */
  metadata?: Record<string, string> | null;
  /** The name of the credit grant. This will be displayed to the customer. */
  name: string | null;
  /** The status of the credit grant. */
  status: "active" | "voided";
  /** The date and time the credit grant was voided. */
  voided_at: number | null;
};

export type CreditNote = {
  /** Unique identifier for the object. */
  id: string;
  /** Time at which the object was created. Measured in seconds since the Unix epoch. */
  created: number;
  /** The account that the object belongs to. Only returned if the request is made with a valid Yorlet-Context header. */
  account?: string;
  /** Only returned if the object has been deleted. */
  deleted?: boolean;
  object: "credit_note";
  /** The amount of the credit note. */
  amount: number;
  /** The integer amount in cents representing the amount to credit the customer’s balance, which will be automatically applied to their next invoice. */
  credit_amount?: number;
  /** Three-letter ISO currency code, in lowercase. Must be a supported currency. */
  currency: "gbp" | "usd" | "eur" | "sek";
  customer: string | Record<string, unknown>;
  /** The description of the credit note. */
  description: string | null;
  /** The amount of the discount for the credit note. */
  discount_amount: number;
  invoice: string | Record<string, unknown>;
  /** The credit note’s memo appears on the credit note PDF. */
  memo: string | null;
  /** Set of key-value pairs that you can attach to an object. This can be useful for storing additional information about the object in a structured format. */
  metadata?: Record<string, string> | null;
  /** The credit note number. */
  number: string | null;
  /** The credit note amount that was paid out of band. */
  out_of_band_amount?: number;
  /** The reason for issuing the credit note. */
  reason: "discount" | "duplicate" | "fraudulent" | "order_change" | "product_unsatisfactory" | "other";
  /** The credit note’s subtotal. */
  subtotal?: number;
  /** The credit note’s subtotal excluding tax. */
  subtotal_excluding_tax?: number;
  /** The status of the credit note. */
  status: "issued" | "void";
  /** The tax amounts for the credit note. */
  tax_amounts?: {
    /** The amount of the tax for the credit note. */
    amount?: number;
    /** The rate of the tax for the credit note. */
    tax_rate?: number;
    /** The taxable amount of the tax for the credit note. */
    taxable_amount?: number;
  }[];
  /** The credit note’s tax amount. */
  tax?: number;
  /** The credit note’s total amount. */
  total?: number;
  /** The credit note’s total amount excluding tax. */
  total_excluding_tax?: number;
  /** The pretax credit amounts for the credit note. */
  total_pretax_credit_amounts?: {
    /** The amount of the pretax credit for the credit note. */
    amount?: number;
    /** The ID of the credit grant the pretax credit is for. */
    credit_grant?: string;
    /** The display name of the pretax credit for the credit note. */
    display_name?: string;
    /** The ID of the invoice item the pretax credit is for. */
    invoice_item?: string;
    /** The type of the pretax credit for the credit note. */
    type?: "credit_grant";
  }[];
  /** The type of the credit note. */
  type: "pre_payment" | "post_payment";
  /** The date and time the credit note was voided. */
  voided_at: number | null;
};

export type InvoiceItem = {
  /** Unique identifier for the object. */
  id: string;
  /** Time at which the object was created. Measured in seconds since the Unix epoch. */
  created: number;
  /** The account that the object belongs to. Only returned if the request is made with a valid Yorlet-Context header. */
  account?: string;
  /** Only returned if the object has been deleted. */
  deleted?: boolean;
  object: "invoice_item";
  /** The amount to be charged, represented as a whole integer if possible. */
  amount: number;
  /** The date after which the invoice item will be applied. */
  apply_after: number | null;
  /** Three-letter ISO currency code, in lowercase. Must be a supported currency. */
  currency: string;
  /** The ID of the customer the invoice item is for. */
  customer: string;
  /** The description for the invoice item, to be displayed to the customer. */
  description: string | null;
  /** The amount of the discount applied to the invoice item. */
  discount?: number;
  /** The ID of the invoice the invoice item is for. */
  invoice: string | null;
  /** Set of key-value pairs that you can attach to an object. This can be useful for storing additional information about the object in a structured format. */
  metadata?: Record<string, string> | null;
  /** The amount of the part payments already applied to the invoice item. */
  part_payment_amount?: number;
  price_data: {
    /** The amount to be charged, represented as a whole integer if possible. */
    amount: number;
    /** Three-letter ISO currency code, in lowercase. Must be a supported currency. */
    currency: string;
    recurring: {
      /** The interval of the price data. */
      interval: string;
      /** The interval count of the price data. */
      interval_count: number;
    } | null;
    /** The tax percentage to use when calculating the tax amount. */
    tax_percent: number;
    /** The type of the price data. */
    type: "recurring" | "one_time";
  } | null;
  /** The ID of the price object. */
  price: string | null;
  /** The ID of the subscription item this invoice item was created from, if any. */
  subscription_item: string | null;
  /** The amount of tax applied to the invoice item. */
  tax?: number;
  /** The tax percentage to use when calculating the tax amount. */
  tax_percent: number;
  /** The invoice item transfer behavior. The default is automatic. */
  transfer_behavior?: "automatic" | "owner" | "none";
  /** ID of the owner that will be the transfer destination. Only allowed when the invoice item transfer behavior is owner. */
  transfer_destination: string | null;
  /** The type of the invoice item. */
  type: "charge" | "rent" | "product";
  /** The ID of the unit the invoice item is for. */
  unit: string | null;
};

export type Invoice = {
  /** Unique identifier for the object. */
  id: string;
  /** Time at which the object was created. Measured in seconds since the Unix epoch. */
  created: number;
  /** The account that the object belongs to. Only returned if the request is made with a valid Yorlet-Context header. */
  account?: string;
  /** Only returned if the object has been deleted. */
  deleted?: boolean;
  object: "invoice";
  /** Final amount due at this time for this invoice. */
  amount_due?: number;
  /** The amount, in cents, that was paid. */
  amount_paid?: number;
  /** The difference between `amount_due` and `amount_paid`. */
  amount_remaining?: number;
  /** The identifier of the application associated with this invoice. */
  application: string | null;
  /** The amount of customer balance that has been applied to this invoice. */
  applied_balance?: number;
  /** Whether to apply any available customer balance to this invoice. */
  apply_customer_balance?: boolean;
  /** Number of payment attempts made for this invoice. */
  attempt_count?: number;
  /** Whether an attempt has been made to pay the invoice. */
  attempted?: boolean;
  /** Controls whether the invoice is automatically finalized and progressed through its lifecycle. */
  auto_advance?: boolean;
  /** The reason this invoice was created. */
  billing_reason: "manual" | "subscription" | "late_payment_failure" | "late_fee" | "partial_payment" | null;
  /** Either `charge_automatically`, or `send_invoice`. Determines how the invoice will be collected. */
  collection_method: "charge_automatically" | "send_invoice" | null;
  /** The credit grant associated with the invoice. */
  credit_grant: string | Record<string, unknown> | null;
  /** Configuration for creating a credit grant when the invoice is paid. */
  credit_grant_creation: {
    /** Whether a credit grant should be created when the invoice is paid. */
    enabled: boolean;
    /** Data used to create the credit grant when the invoice is paid. */
    credit_grant_data: {
      /** Configuration that controls when and how the credit grant can be applied. */
      applicability_config: {
        /** Limits that apply to the credit grant. */
        limits: {
          /** The maximum amount of credit per invoice item. */
          max_credit_per_invoice_item: number;
        };
      };
      /** The name of the credit grant. This will be displayed to the customer. */
      name: string;
    } | null;
  };
  /** Three-letter ISO currency code, in lowercase. Must be a supported currency. */
  currency: string;
  /** Custom fields displayed on the invoice. */
  custom_fields: {
    /** The name of the custom field. */
    name: string;
    /** The value of the custom field. */
    value: string;
  }[] | null;
  /** The ID of the customer who will be billed. */
  customer: string | Record<string, unknown>;
  /** The customer's address. Used to calculate taxes on the invoice. */
  customer_address: {
    line1?: string | null;
    line2?: string | null;
    city?: string | null;
    country?: string | null;
    postal_code?: string | null;
    state?: string | null;
  } | null;
  /** The customer's email at the time the invoice was created. */
  customer_email: string | null;
  /** The customer's name at the time the invoice was created. */
  customer_name: string | null;
  /** ID of the default payment method for the invoice. It must belong to the customer associated with the invoice. */
  default_payment_method: string | null;
  /** An arbitrary string attached to the object. Often useful for displaying to users. */
  description: string | null;
  /** Describes the current discount applied to this invoice, if any. */
  discount: {
    object?: "discount";
    /** The coupon applied to create this discount. */
    coupon?: {
      /** Unique identifier for the object. */
      id?: string;
      /** Time at which the object was created. Measured in seconds since the Unix epoch. */
      created?: number;
      /** The account that the object belongs to. Only returned if the request is made with a valid Yorlet-Context header. */
      account?: string;
      /** Only returned if the object has been deleted. */
      deleted?: boolean;
      object?: "coupon";
      /** The fixed amount that will be taken off the subtotal of any invoices for this customer. */
      amount_off?: number | null;
      /** Details on what the coupon can be applied to. */
      applies_to?: {
        /** The types of invoice items the coupon can be applied to. */
        invoice_item_types: string[] | null;
      };
      /** Three-letter ISO currency code, in lowercase. Must be a supported currency. */
      currency?: string;
      /** Describes how long a customer who applies this coupon will get the discount. */
      duration?: string | null;
      /** If `duration` is `repeating`, the number of months the coupon applies. Null if coupon does not have a duration in months. */
      duration_in_months?: number | null;
      /** Maximum number of times this coupon can be redeemed, in total, before it is no longer valid. */
      max_redemptions?: number | null;
      /** Set of key-value pairs that you can attach to an object. This can be useful for storing additional information about the object in a structured format. */
      metadata?: Record<string, string> | null;
      /** Name of the coupon displayed to customers on, for instance, invoices or receipts. */
      name?: string | null;
      /** Percent that will be taken off the subtotal of any invoices for this customer for the duration of the coupon. */
      percent_off?: number | null;
      /** Date after which the coupon can no longer be redeemed. */
      redeem_by?: number | null;
      /** Number of times this coupon has been applied to a customer. */
      times_redeemed?: number;
      /** Whether the coupon is currently valid and can still be redeemed. */
      valid?: boolean;
    };
    /** The identifier of the customer associated with this discount. */
    customer?: string | null;
    /** If the coupon has a duration of `repeating`, the date that this discount will end. */
    end?: number | null;
    /** The invoice that the discount was applied to, if it was applied directly to a particular invoice. */
    invoice?: string | null;
    /** Date that the coupon was applied. */
    start?: number | null;
    /** The subscription that this discount is applied to, if it is applied to a particular subscription. */
    subscription?: string | null;
  } | null;
  /** The amount of the discount applied to the invoice. */
  discount_amount: number;
  /** The date on which payment for this invoice is due. This value will be null for invoices where `collection_method=charge_automatically`. */
  due_date: number | null;
  /** Ending customer balance after the invoice is finalized. If the invoice has not been finalized yet, this will be null. */
  ending_balance: number;
  /** The time when the invoice was finalized. */
  finalized_at: number | null;
  /** Footer displayed on the invoice. */
  footer: string | null;
  /** Details of the invoice this invoice was derived from, if any. */
  from_invoice: {
    /** The action that derived this invoice from the original invoice. */
    action: string | null;
    /** The ID of the invoice this invoice was derived from. */
    invoice: string | null;
  };
  /** The URL for the hosted invoice page, which allows customers to view and pay an invoice. */
  hosted_invoice_url: string | null;
  /** The party that issues the invoice (the platform itself or an owner). */
  issuer: {
    /** The ID of the owner issuing the invoice. Required when `type` is `owner`. */
    owner?: string;
    /** Type of the account referenced by the issuer. */
    type: "owner" | "self";
  };
  /** The error encountered during the previous attempt to finalize the invoice. */
  last_finalization_error: {
    /** The error code for the most recent finalization attempt. */
    code: string | null;
    /** The error message for the most recent finalization attempt. */
    message: string | null;
  } | null;
  /** Whether the invoice is in a late payment failure state. */
  late_payment_failure?: boolean;
  /** The ID of the late payment failure invoice generated for this invoice. */
  late_payment_failure_invoice: string | null;
  /** The ID of the latest revision of this invoice. */
  latest_revision: string | null;
  /** The time the invoice was marked uncollectible. */
  marked_uncollectible_at: number | null;
  /** Set of key-value pairs that you can attach to an object. This can be useful for storing additional information about the object in a structured format. */
  metadata?: Record<string, string> | null;
  /** The time at which payment will next be attempted. */
  next_payment_attempt: number | null;
  /** A unique, identifying string that appears on emails sent to the customer for this invoice. */
  number: string | null;
  /** A reference used when the invoice has been paid off platform. */
  off_platform_reference: string | null;
  /** The optimized date at which collection should be attempted. */
  optimized_collection_date: number | null;
  /** The reason the collection date was optimized. */
  optimized_collection_reason: "bacs_debit" | "days_before_collection" | null;
  /** Whether payment was successfully collected for this invoice. */
  paid: boolean;
  /** The time at which payment was collected for this invoice. */
  paid_at: number | null;
  /** Whether the invoice was paid outside of the platform. */
  paid_off_platform: boolean;
  /** The total amount of part payments collected for this invoice. */
  part_payment_amount?: number;
  /** Configuration for the payment options available on the invoice. */
  payment_settings: {
    /** The list of payment method types that the customer can use to pay this invoice. */
    payment_method_types: ("autogiro" | "bacs_debit" | "card" | "card_present" | "bank_transfer" | "direct_transfer" | "gbp_credit_transfer" | "pay_by_bank" | "sepa_debit")[] | null;
  };
  /** Whether a part payment for this invoice is currently pending. */
  pending_part_payment?: boolean;
  /** Whether a payment transaction for this invoice is currently pending. */
  pending_transaction?: boolean;
  /** The period this invoice covers. */
  period: {
    /** End of the usage period during which invoice items were added to this invoice. */
    end: number;
    /** Start of the usage period during which invoice items were added to this invoice. */
    start: number;
  };
  /** Total amount of all post-payment credit notes issued for this invoice. */
  post_payment_credit_notes_amount?: number;
  /** Total amount of all pre-payment credit notes issued for this invoice. */
  pre_payment_credit_notes_amount?: number;
  /** The recovery case this invoice is enrolled in, if any. */
  recovery_case: string | Record<string, unknown> | null;
  /** The ID of the dispute that this invoice was created from, if any. */
  source_dispute: string | null;
  /** Starting customer balance before the invoice is finalized. */
  starting_balance: number;
  /** The status of the invoice. */
  status: "draft" | "open" | "paid" | "uncollectible" | "void";
  /** Total of all subscriptions, invoice items, and prorations on the invoice before any discount or tax is applied. */
  subtotal?: number;
  /** The ID of the subscription that the invoice was created for, if any. */
  subscription: string | null;
  /** The amount of tax on this invoice. */
  tax?: number;
  /** Total after discounts and taxes. */
  total?: number;
  /** The integer amount in cents representing the total amount of the invoice including all discounts but excluding all tax. */
  total_excluding_tax?: number;
  /** Contains pretax credit amounts (ex: discount, credit grants, etc.) that apply to this invoice. */
  total_pretax_credit_amounts?: unknown[];
  /** The aggregate amounts of taxes per tax rate for all line items on this invoice. */
  total_tax_amounts?: {
    /** The amount, in cents, of the tax. */
    amount: number;
    /** The ID of the tax rate associated with this tax amount. */
    tax_rate: string;
    /** The amount on which tax is calculated, in cents. */
    taxable_amount?: number;
  }[];
  /** The transaction object created when the invoice was paid, if any. */
  transaction: string | Record<string, unknown> | null;
  /** The transfers associated with this invoice. */
  transfer_data: ({
    /** The ID of the transfer. */
    id: string;
    /** The object type of the transfer. */
    object: string;
    /** The amount of the transfer. */
    amount: number;
    /** The description of the transfer. */
    description: string | null;
    /** The destination of the transfer. */
    destination: string;
    /** The failure code of the transfer. */
    failure_code: string | null;
    /** The part payment of the transfer. */
    part_payment: string | null;
    /** The source invoice item of the transfer. */
    source_invoice_item: string;
    /** The status of the transfer. */
    status: string;
    /** The tax reporting of the transfer. */
    tax_reporting: {
      /** The tax of the transfer. */
      tax: number;
      /** The tax percent of the transfer. */
      tax_percent: number;
    } | null;
    /** The unit of the transfer. */
    unit: string | null;
  })[];
  /** The error encountered during the last attempt to transfer funds for this invoice. */
  transfer_error: {
    /** The error message for the most recent transfer attempt. */
    message: string | null;
    /** The reason the transfer failed. */
    reason: string | null;
  } | null;
  /** The time at which the invoice was voided. */
  voided_at: number | null;
};

export type PaymentPlan = {
  /** Unique identifier for the object. */
  id: string;
  /** Time at which the object was created. Measured in seconds since the Unix epoch. */
  created: number;
  /** The account that the object belongs to. Only returned if the request is made with a valid Yorlet-Context header. */
  account?: string;
  /** Only returned if the object has been deleted. */
  deleted?: boolean;
  object: "payment_plan";
  /** The date and time the customer accepted the plan. */
  accepted_at: number | null;
  /** The total amount the plan collects across all installments. */
  amount: number;
  /** The amount collected by the plan so far. */
  amount_paid?: number;
  /** The date and time the plan was canceled. */
  canceled_at: number | null;
  /** The date and time the final installment was collected. */
  completed_at: number | null;
  /** Three-letter ISO currency code, in lowercase. Must be a supported currency. */
  currency: "gbp" | "usd" | "eur" | "sek";
  /** The customer the plan is for. */
  customer: string | Record<string, unknown>;
  /** The date and time the plan defaulted. */
  defaulted_at: number | null;
  /** The installments that make up the plan, in collection order. */
  installments?: ({
    /** The amount of the installment. */
    amount: number;
    /** The number of times collection of the installment has been attempted. */
    attempt_count?: number;
    /** The date and time the installment is collected on. */
    due_date: number;
    /** The reason the most recent collection attempt failed, if it did. */
    failure_reason: string | null;
    /** The ID of the part payment created to collect the installment. */
    part_payment: string | null;
    /** The status of the installment. */
    status: "pending" | "paid" | "failed" | "canceled";
  })[];
  /** The frequency installments are collected at. */
  interval: "week" | "month";
  /** Set of key-value pairs that you can attach to an object. This can be useful for storing additional information about the object in a structured format. */
  metadata?: Record<string, string> | null;
  /** The payment method installments are charged to. */
  payment_method: string | Record<string, unknown> | null;
  /** The recovery case the plan settles. */
  recovery_case: string | Record<string, unknown>;
  /** The status of the plan. */
  status: "proposed" | "active" | "completed" | "defaulted" | "canceled";
};

export type Price = {
  /** Unique identifier for the object. */
  id: string;
  /** Time at which the object was created. Measured in seconds since the Unix epoch. */
  created: number;
  /** The account that the object belongs to. Only returned if the request is made with a valid Yorlet-Context header. */
  account?: string;
  /** Only returned if the object has been deleted. */
  deleted?: boolean;
  object: "price";
  /** Whether the price is active. */
  active: boolean;
  /** The amount of the price, represented as a whole integer. */
  amount: number;
  /** Three-letter ISO currency code, in lowercase. Must be a supported currency. */
  currency: "gbp" | "usd" | "eur" | "sek";
  /** The default tax rate for the price. */
  default_tax_rate: string | Record<string, unknown> | null;
  /** The default transfer destination for the price. */
  default_transfer_destination: string | Record<string, unknown> | null;
  /** The description of the price. */
  description: string | null;
  /** Set of key-value pairs that you can attach to an object. This can be useful for storing additional information about the object in a structured format. */
  metadata?: Record<string, string> | null;
  /** The product the price belongs to. */
  product: string | Record<string, unknown>;
  /** The recurring interval for the price. */
  recurring: {
    /** The interval of the price. */
    interval: "month" | "week";
    /** The interval count of the price. */
    interval_count: number;
  } | null;
  /** The transfer behavior for the price. */
  transfer_behavior: "owner" | "none" | null;
  /** The type of the price. */
  type: "recurring" | "one_time";
};

export type Product = {
  /** Unique identifier for the object. */
  id: string;
  /** Time at which the object was created. Measured in seconds since the Unix epoch. */
  created: number;
  /** The account that the object belongs to. Only returned if the request is made with a valid Yorlet-Context header. */
  account?: string;
  /** Only returned if the object has been deleted. */
  deleted?: boolean;
  object: "product";
  /** Whether the product is active. */
  active: boolean;
  /** The default price for the product. */
  default_price: string | Record<string, unknown> | null;
  /** The description of the product. */
  description: string | null;
  /** The name of the product. */
  name: string;
  /** Set of key-value pairs that you can attach to an object. This can be useful for storing additional information about the object in a structured format. */
  metadata?: Record<string, string> | null;
  /** The statement descriptor for the product. */
  statement_descriptor: string | null;
};

export type RecoveryCase = {
  /** Unique identifier for the object. */
  id: string;
  /** Time at which the object was created. Measured in seconds since the Unix epoch. */
  created: number;
  /** The account that the object belongs to. Only returned if the request is made with a valid Yorlet-Context header. */
  account?: string;
  /** Only returned if the object has been deleted. */
  deleted?: boolean;
  object: "recovery_case";
  /** The total amount outstanding across the enrolled invoices when the case was opened. */
  amount_enrolled?: number;
  /** The amount collected against the enrolled invoices since the case was opened. */
  amount_recovered?: number;
  /** The date and time the case was canceled. */
  canceled_at: number | null;
  /** Three-letter ISO currency code, in lowercase. Must be a supported currency. */
  currency: "gbp" | "usd" | "eur" | "sek";
  /** The customer the case is recovering from. */
  customer: string | Record<string, unknown>;
  /** The number of escalated recovery emails sent for the case. */
  email_attempt?: number;
  /** The date and time the invoices were enrolled in recovery. */
  enrolled_at: number | null;
  /** The ID of the user who enrolled the case, if it was enrolled from the dashboard. */
  enrolled_by: string | null;
  /** The total recovery fee charged against the amount recovered, including tax. */
  fee_collected?: number;
  /** The percentage of each recovered payment charged as a recovery fee. */
  fee_percent: number;
  /** The URL of the hosted recovery page, where the customer can pay or set up a payment plan. */
  hosted_recovery_url: string | null;
  /** The IDs of the invoices enrolled in the case. */
  invoices?: string[];
  /** The date and time the customer was last contacted about the case. */
  last_contacted_at: number | null;
  /** Set of key-value pairs that you can attach to an object. This can be useful for storing additional information about the object in a structured format. */
  metadata?: Record<string, string> | null;
  /** The active payment plan for the case, if the customer has accepted one. */
  payment_plan: string | Record<string, unknown> | null;
  /** The date and time every enrolled invoice was fully paid. */
  recovered_at: number | null;
  /** The status of the case. */
  status: "open" | "plan_active" | "recovered" | "canceled";
};

export type SubscriptionItem = {
  /** Unique identifier for the object. */
  id: string;
  /** Time at which the object was created. Measured in seconds since the Unix epoch. */
  created: number;
  /** The account that the object belongs to. Only returned if the request is made with a valid Yorlet-Context header. */
  account?: string;
  /** Only returned if the object has been deleted. */
  deleted?: boolean;
  object: "subscription_item";
  /** The description of the subscription item. */
  description: string | null;
  /** Set of key-value pairs attached to the subscription item. */
  metadata?: Record<string, string> | null;
  /** The identifier of the price for the subscription item. */
  price: string | null;
  /** The price data for the subscription item. */
  price_data: {
    /** The amount of the price. */
    amount: number;
    /** The currency of the price. */
    currency: "gbp" | "usd" | "eur" | "sek";
    /** The recurring settings for the price. */
    recurring: {
      /** The billing interval for the price. */
      interval: string;
      /** The number of intervals between each billing cycle. */
      interval_count: number;
    } | null;
    /** The tax percentage to apply to the price. */
    tax_percent: number;
    /** The type of the price. */
    type: "recurring" | "one_time";
  };
  /** The schedule for the subscription item. */
  schedule: {
    /** The amount for the scheduled change. */
    amount: number;
    /** The date the scheduled change takes effect. */
    effective_at: number;
  }[] | null;
  /** The identifier of the subscription the item belongs to. */
  subscription: string;
  /** The identifier of the tax rate for the subscription item. */
  tax_rate: string | null;
  /** The transfer behavior for the subscription item. */
  transfer_behavior: "automatic" | "owner" | "none" | null;
  /** The identifier of the connected account to transfer funds to. */
  transfer_destination: string | null;
  /** The type of the subscription item. */
  type: "charge" | "rent" | "product";
  /** The identifier of the unit associated with the subscription item. */
  unit: string | null;
};

export type Subscription = {
  /** Unique identifier for the object. */
  id: string;
  /** Time at which the object was created. Measured in seconds since the Unix epoch. */
  created: number;
  /** The account that the object belongs to. Only returned if the request is made with a valid Yorlet-Context header. */
  account?: string;
  /** Only returned if the object has been deleted. */
  deleted?: boolean;
  object: "subscription";
  /** The identifier of the application associated with the subscription. */
  application: string | null;
  /** Whether the application association is permanent. This is `true` when the subscription was created from an application; such an association cannot be changed or removed. Applications attached after creation can be changed or removed. */
  application_locked: boolean;
  /** The reference point that aligns future billing cycle dates. */
  billing_anchor: number | null;
  /** Configuration for the billing anchor. */
  billing_anchor_config: {
    /** The day of the month to anchor billing to. */
    day_of_month: number;
  } | null;
  /** The date at which the subscription will be automatically canceled. */
  cancel_at: number | null;
  /** The date the subscription was canceled. */
  canceled_at: number | null;
  /** The collection method for the subscription. */
  collection_method: "charge_automatically" | "send_invoice";
  /** The identifier of the coupon applied to the subscription. */
  coupon: string | null;
  /** The currency of the subscription. */
  currency: "gbp" | "usd" | "eur" | "sek";
  /** The end of the current billing period. */
  current_period_end: number | null;
  /** The start of the current billing period. */
  current_period_start: number | null;
  /** Custom fields attached to the subscription invoices. */
  custom_fields: {
    /** The name of the custom field. */
    name: string;
    /** The value of the custom field. */
    value: string;
  }[];
  /** The customer associated with the subscription. */
  customer: string | Record<string, unknown>;
  /** The number of days before the due date to attempt collection. */
  days_before_collection: number | null;
  /** The number of days until the invoice is due. */
  days_until_due: number | null;
  /** The identifier of the default payment method for the subscription. */
  default_payment_method: string | Record<string, unknown> | null;
  /** The description of the subscription. */
  description: string | null;
  /** The end date of the subscription. */
  end: number | null;
  /** The billing interval for the subscription. */
  interval: "month" | "week" | "custom" | "upfront";
  /** The number of intervals between each billing cycle. */
  interval_count: number | null;
  /** Set of key-value pairs attached to the subscription. */
  metadata?: Record<string, string> | null;
  /** The end of the next billing period. */
  next_period_end: number | null;
  /** The start of the next billing period. */
  next_period_start: number | null;
  /** The pause collection settings for the subscription. */
  pause_collection: {
    /** The behavior to apply to invoices while collection is paused. */
    behavior: "draft" | "mark_uncollectible" | "void";
    /** The date at which collection will resume. */
    resumes_at: number | null;
  } | null;
  /** The payment settings for the subscription. */
  payment_settings: {
    /** The payment method types allowed for the subscription. */
    payment_method_types: ("autogiro" | "bacs_debit" | "card" | "card_present" | "bank_transfer" | "direct_transfer" | "gbp_credit_transfer" | "pay_by_bank" | "sepa_debit")[];
  } | null;
  /** The phases of the subscription. */
  phases: {
    /** The start date of the phase. */
    start_date: number;
    /** The items in the phase. */
    items: unknown[];
  }[] | null;
  /** The start date of the subscription. */
  start: number;
  /** The status of the subscription. */
  status: "active" | "canceled" | "complete" | "scheduled";
};

export type TaxRate = {
  /** Unique identifier for the object. */
  id: string;
  /** Time at which the object was created. Measured in seconds since the Unix epoch. */
  created: number;
  /** The account that the object belongs to. Only returned if the request is made with a valid Yorlet-Context header. */
  account?: string;
  /** Only returned if the object has been deleted. */
  deleted?: boolean;
  object: "tax_rate";
  /** Whether the tax rate is active. */
  active: boolean;
  /** The country for the tax rate. */
  country: string | null;
  /** Set of key-value pairs that you can attach to an object. This can be useful for storing additional information about the object in a structured format. */
  metadata?: Record<string, string> | null;
  /** The description of the tax rate. */
  description: string | null;
  /** Whether the tax rate is inclusive or exclusive. */
  inclusive: boolean;
  /** The jurisdiction for the tax rate. You can use this label field for tax reporting purposes. It also appears on your customer’s invoice. */
  jurisdiction: string | null;
  /** The name of the tax rates as it will appear to your customer on their receipt email, PDF, and the hosted invoice page. */
  name: string;
  /** The percentage of the tax rate out of 100. */
  percentage: number;
  /** The state for the tax rate. */
  state: string | null;
  /** The high-level tax type. */
  tax_type: "gst" | "sales_tax" | "vat" | "custom" | null;
};

export type Building = {
  /** Unique identifier for the object. */
  id: string;
  /** Time at which the object was created. Measured in seconds since the Unix epoch. */
  created: number;
  /** The account that the object belongs to. Only returned if the request is made with a valid Yorlet-Context header. */
  account?: string;
  /** Only returned if the object has been deleted. */
  deleted?: boolean;
  object: "building";
  /** Whether the building is currently active. */
  active: boolean;
  /** The physical address of the building. */
  address: {
    line1?: string | null;
    line2?: string | null;
    city?: string | null;
    country?: string | null;
    postal_code?: string | null;
    state?: string | null;
  };
  /** The default currency used for the building. */
  currency: string;
  /** An arbitrary description attached to the building. */
  description: string | null;
  /** Marketing details displayed for the building. */
  marketing: {
    /** The ID of the file used as the featured photo for the building. */
    featured_photo?: string | null;
    /** IDs of additional photos used to market the building. */
    photos?: string[];
  };
  /** Set of key-value pairs that you can attach to an object. This can be useful for storing additional information about the object in a structured format. */
  metadata?: Record<string, string> | null;
  /** The name of the building. */
  name: string;
  /** Whether the building can be deleted. */
  removable: boolean;
  /** Whether the building is treated as a single unit. */
  single_unit: boolean;
  /** The type of the building. */
  type: "block_management" | "commercial" | "residential" | "student" | null;
  /** Default fees applied to units in this building. */
  unit_fees: {
    /** The default management fee charged to landlords for units in the building. */
    management_fee: number | null;
    /** The fixed management fee amount, in the smallest currency unit, when using a `fixed` fee type. */
    management_fee_amount: number | null;
    /** An optional discount applied to the management fee. */
    management_fee_discount: {
      /** The timestamp at which the management fee discount ends. */
      end?: number | null;
      /** The percentage discount applied to the management fee. */
      percent_off: number | null;
    } | null;
    /** How the management fee is calculated. */
    management_fee_type: "percentage" | "fixed" | null;
    /** The default renewal fee charged to landlords for units in the building. */
    renewal_fee: number | null;
    /** The default rent review fee charged to landlords for units in the building. */
    rent_review_fee: number | null;
    /** The default tax rate applied to fees charged to landlords for units in the building. */
    tax: number | null;
    /** Whether the default tax rate is inclusive or exclusive of the fee amount. */
    tax_behavior: "exclusive" | "inclusive" | null;
    /** The default tenant find fee charged to landlords for units in the building. */
    tenant_find_fee: number | null;
    /** The time at which the unit fees were last updated. */
    updated_at: number | null;
  };
  /** The public URL a lead can use to book a viewing at this building. Present once a booking link has been minted. */
  viewing_booking_url: string | null;
  /** Weekly viewing hours for this building. `null` inherits the account viewing calendar. An empty object means the building offers no self-serve slots. */
  viewings_availability: Record<string, {
    /** The end time of the slot. */
    end_time: string;
    /** The start time of the slot. */
    start_time: string;
  }[]> | null;
  /** Whether bookings from this building's public viewing link need a team member to confirm them. `null` inherits the account setting. */
  viewings_require_confirmation: boolean | null;
};

export type Customer = {
  /** Unique identifier for the object. */
  id: string;
  /** Time at which the object was created. Measured in seconds since the Unix epoch. */
  created: number;
  /** The account that the object belongs to. Only returned if the request is made with a valid Yorlet-Context header. */
  account?: string;
  /** Only returned if the object has been deleted. */
  deleted?: boolean;
  object: "customer";
  /** The customer's address. */
  address: {
    line1?: string | null;
    line2?: string | null;
    city?: string | null;
    country?: string | null;
    postal_code?: string | null;
    state?: string | null;
  };
  /** ID of the default payment method for the customer. */
  default_payment_method: string | Record<string, unknown> | null;
  /** Whether the customer has any unpaid or past-due invoices. */
  delinquent: boolean;
  /** An arbitrary description attached to the customer. */
  description: string | null;
  /** The customer's email address. */
  email: string;
  /** The prefix for the customer used to generate unique invoice numbers. */
  invoice_prefix: string;
  /** Invoicing preferences for the customer. */
  invoicing: {
    /** Whether the customer should receive arrears emails. */
    arrears_emails: boolean;
    /** Email addresses to CC on invoice emails. */
    email_cc: string[];
    /** The primary email address to send invoices to. Defaults to the customer email when not set. */
    email_to?: string | null;
  };
  /** Legal information about the customer. */
  legal: {
    /** The customer's date of birth. */
    dob: {
      day: number | null;
      month: number | null;
      year: number | null;
    };
    /** The customer's legal first name. */
    first_name: string | null;
    /** The customer's legal last name. */
    last_name: string | null;
  };
  /** Set of key-value pairs that you can attach to an object. This can be useful for storing additional information about the object in a structured format. */
  metadata?: Record<string, string> | null;
  /** The customer's full name. */
  name: string | null;
  /** The customer's phone number. */
  phone: string | null;
  /** Radar's risk assessment of the customer. */
  radar: {
    /** A human-readable message describing the radar assessment of the customer. */
    message: string | null;
    /** A machine-readable reason for the radar assessment of the customer. */
    reason: string | null;
    /** The risk level assigned to the customer by radar. */
    risk_level: string;
  };
  /** Present once a redaction has been created for this object. `null` when the object has never been redacted. Available from API version `2026-09-14`. */
  redaction: {
    /** Time at which the redaction completed. Measured in seconds since the Unix epoch. `null` while the redaction is still processing. */
    redacted_at: number | null;
    /** The current redaction status of this object. */
    status: "processing" | "redacted";
  } | null;
};

export type Document = {
  /** Unique identifier for the object. */
  id: string;
  /** Time at which the object was created. Measured in seconds since the Unix epoch. */
  created: number;
  /** The account that the object belongs to. Only returned if the request is made with a valid Yorlet-Context header. */
  account?: string;
  /** Only returned if the object has been deleted. */
  deleted?: boolean;
  object: "document";
  /** The ID of the application the document is associated with. */
  application: string | null;
  /** The ID of the customer the document is associated with. */
  customer: string | null;
  /** The ID of the enquiry the document is associated with. */
  enquiry: string | null;
  /** The file the document references. */
  file: string | Record<string, unknown> | null;
  /** The ID of the maintenance issue the document is associated with. */
  maintenance_issue?: string | null;
  /** The name of the document. */
  name: string | null;
  /** The ID of the owner the document is associated with. */
  owner: string | null;
  /** The ID of the renewal intent the document is associated with. */
  renewal_intent: string | null;
  /** Whether the document is visible to the associated customer. */
  visible: boolean;
};

export type Message = {
  /** Unique identifier for the object. */
  id: string;
  /** Time at which the object was created. Measured in seconds since the Unix epoch. */
  created: number;
  /** The account that the object belongs to. Only returned if the request is made with a valid Yorlet-Context header. */
  account?: string;
  /** Only returned if the object has been deleted. */
  deleted?: boolean;
  object: "message";
  /** The principal that sent this message. Set for outbound messages; `null` for inbound messages and for messages recorded before actor attribution existed. */
  actor: {
    /** The kind of principal that performed the action. */
    type: "user" | "agent" | "api_key" | "system";
    /** Present when `type` is `user`. The user id, or the user object when expanded with `actor.user`. */
    user?: string | {
      /** Unique identifier for the object. */
      id: string;
      /** Time at which the object was created. Measured in seconds since the Unix epoch. */
      created: number;
      /** The account that the object belongs to. Only returned if the request is made with a valid Yorlet-Context header. */
      account?: string;
      /** Only returned if the object has been deleted. */
      deleted?: boolean;
      object: "user";
      email: string;
      name: string | null;
    } | null;
    /** Present when `type` is `agent` or `api_key`. The id of the key that performed the action. */
    key?: string | null;
  } | null;
  /** Plain-text body, common to all channels. */
  body: string;
  /** The communication channel for this thread. `email` today; additional channels may be added later. */
  channel: "email";
  /** Whether the message was sent by the account or received from a counterparty. */
  direction: "inbound" | "outbound";
  /** Email-specific fields. Present when `channel` is `email`. */
  email?: {
    /** Attachments on the email, metadata only. */
    attachments: ({
      /** The attachment id, when available. */
      id?: string;
      /** The attachment filename. */
      filename?: string | null;
      /** The MIME type of the attachment. */
      content_type?: string | null;
    })[];
    /** CC recipients. */
    cc: string[];
    /** The `email_records` id for outbound sends. */
    email_record_id: string | null;
    /** The From address. */
    from: string;
    /** HTML body, when available. */
    html: string | null;
    /** The Message-ID this email replies to. */
    in_reply_to: string | null;
    /** The RFC Message-ID. */
    message_id: string | null;
    /** The email subject. */
    subject: string | null;
    /** To recipients. */
    to: string[];
  };
  /** The thread this message belongs to. */
  thread: string;
};

export type LetterTemplate = {
  /** Unique identifier for the object. */
  id: string;
  /** Time at which the object was created. Measured in seconds since the Unix epoch. */
  created: number;
  /** The account that the object belongs to. Only returned if the request is made with a valid Yorlet-Context header. */
  account?: string;
  /** Only returned if the object has been deleted. */
  deleted?: boolean;
  object: "letter_template";
  /** Which side of page 1 the recipient address window is printed on. */
  address_position: "left" | "right";
  /** Ordered content blocks that make up the letter body. */
  blocks: ({
    type: "heading";
    /** Heading text. Supports the same merge fields as text blocks. */
    content: string;
  } | {
    type: "signature";
    /** File ID of a signature image. When omitted, `name` is printed in a signature style. */
    file?: string | null;
    /** Name printed under the signature. Defaults to the account name. */
    name?: string | null;
  } | {
    type: "text";
    /** Body text. Supports merge fields such as `{{customer.name}}` and `{{owner.address}}`. */
    content: string;
  })[];
  /** An optional description of when to use this template. */
  description: string | null;
  /** Merge fields that can be interpolated in heading and text blocks. */
  merge_fields: string[];
  /** The name of the letter template. */
  name: string;
  /** Who this template is intended for. `any` can be used with either customers or owners. */
  recipient_type: "any" | "customer" | "owner";
  /** Custom variables that can be passed when creating a letter from this template. */
  variables: {
    /** The merge-field key. Interpolated as `{{variables.<key>}}` in heading and text blocks. */
    key: string;
    /** A human-readable name shown when filling in this variable. */
    label: string;
  }[];
};

export type Letter = {
  /** Unique identifier for the object. */
  id: string;
  /** Time at which the object was created. Measured in seconds since the Unix epoch. */
  created: number;
  /** The account that the object belongs to. Only returned if the request is made with a valid Yorlet-Context header. */
  account?: string;
  /** Only returned if the object has been deleted. */
  deleted?: boolean;
  object: "letter";
  /** Which side of page 1 the recipient address window is printed on. */
  address_position: "left" | "right";
  /** Content blocks that will be printed. Snapshotted from the template when one is used. */
  blocks: ({
    type: "heading";
    /** Heading text. Supports the same merge fields as text blocks. */
    content: string;
  } | {
    type: "signature";
    /** File ID of a signature image. When omitted, `name` is printed in a signature style. */
    file?: string | null;
    /** Name printed under the signature. Defaults to the account name. */
    name?: string | null;
  } | {
    type: "text";
    /** Body text. Supports merge fields such as `{{customer.name}}` and `{{owner.address}}`. */
    content: string;
  })[];
  /** The customer this letter is addressed to, when `recipient_type` is `customer`. */
  customer: string | Record<string, unknown> | null;
  /** Why sending failed, if `status` is `failed`. */
  delivery_error: string | null;
  /** Postage product used when the letter is sent. */
  delivery_product: "standard" | "premium";
  /** A name for this letter. Defaults to the template name. */
  name: string | null;
  /** The owner this letter is addressed to, when `recipient_type` is `owner`. */
  owner: string | Record<string, unknown> | null;
  /** Number of PDF pages in the letter, set when it is sent. Extra pages beyond the first are billed separately. */
  page_count: number | null;
  /** Who the letter is addressed to. */
  recipient_type: "customer" | "owner";
  /** Time at which the letter was submitted to for printing. Measured in seconds since the Unix epoch. */
  sent_at: number | null;
  /** The current status of the letter. */
  status: "draft" | "sending" | "sent" | "canceled" | "failed";
  /** The letter template this letter was created from, if any. */
  template: string | Record<string, unknown> | null;
  /** Postal tracking number, when one is available. */
  tracking_number: string | null;
  /** Values for the template custom variables, keyed by variable key. */
  variables: Record<string, string | null>;
};

export type Redaction = {
  /** Unique identifier for the object. */
  id: string;
  /** Time at which the object was created. Measured in seconds since the Unix epoch. */
  created: number;
  /** The account that the object belongs to. Only returned if the request is made with a valid Yorlet-Context header. */
  account?: string;
  /** Only returned if the object has been deleted. */
  deleted?: boolean;
  object: "redaction";
  /** The ID of the customer this redaction applies to. */
  customer: string;
  /** A human-readable error message when `status` is `failed`. */
  error: string | null;
  /** Time at which the redaction completed. Measured in seconds since the Unix epoch. */
  redacted_at: number | null;
  /** Objects whose personally identifiable information was wiped, such as `customer`, `invoice`, `application`, `tenancy`, `payment_method`, `verification_session`, and `verification_report`. */
  redacted_objects: {
    /** The ID of the redacted object. */
    id: string;
    /** The object type that was redacted. */
    object: string;
  }[];
  /** The status of the redaction. `processing` while PII is being wiped, `redacted` when complete, and `failed` when the job could not finish. */
  status: "processing" | "redacted" | "failed";
};

export type Task = {
  /** Unique identifier for the object. */
  id: string;
  /** Time at which the object was created. Measured in seconds since the Unix epoch. */
  created: number;
  /** The account that the object belongs to. Only returned if the request is made with a valid Yorlet-Context header. */
  account?: string;
  /** Only returned if the object has been deleted. */
  deleted?: boolean;
  object: "task";
  /** The title of the task. */
  title: string;
  /** The description of the task. */
  description: string;
  /** The due date of the task as a unix timestamp. */
  due_date: number;
  /** The priority of the task, where 0 is low and 3 is urgent. */
  priority: number;
  /** Whether the task is marked as important. */
  important?: boolean;
  /** The status of the task. */
  status: "to_do" | "in_progress" | "done";
  /** Checklist items attached to the task, keyed by ID. */
  checklist_items?: Record<string, {
    /** The text of the checklist item. */
    text: string;
    /** Whether the checklist item is completed. */
    completed: boolean;
  }>;
  /** The assignee of this task. */
  assignee: string | Record<string, unknown> | null;
};

export type Thread = {
  /** Unique identifier for the object. */
  id: string;
  /** Time at which the object was created. Measured in seconds since the Unix epoch. */
  created: number;
  /** The account that the object belongs to. Only returned if the request is made with a valid Yorlet-Context header. */
  account?: string;
  /** Only returned if the object has been deleted. */
  deleted?: boolean;
  object: "thread";
  /** The user this thread is assigned to, if any. The user id, or the user object when expanded with `assignee`. */
  assignee: {
    /** Unique identifier for the object. */
    id: string;
    /** Time at which the object was created. Measured in seconds since the Unix epoch. */
    created: number;
    /** The account that the object belongs to. Only returned if the request is made with a valid Yorlet-Context header. */
    account?: string;
    /** Only returned if the object has been deleted. */
    deleted?: boolean;
    object: "user";
    email: string;
    name: string | null;
  } | string | null;
  /** The communication channel for this thread. `email` today; additional channels may be added later. */
  channel: "email";
  /** The other party’s address on this channel (email address today, phone number later). */
  counterparty: string;
  /** The matched customer, if the counterparty resolved to one. */
  customer: string | Record<string, unknown> | null;
  /** Email-specific fields. Present when `channel` is `email`. */
  email?: {
    /** The account email address used on this thread. */
    address: string | Record<string, unknown>;
    /** The email subject (thread title for email today). */
    subject: string | null;
  };
  /** When the most recent message was sent or received. */
  last_message_at: number | null;
  /** Set of key-value pairs that you can attach to an object. This can be useful for storing additional information about the object in a structured format. */
  metadata?: Record<string, string> | null;
  /** The matched owner, if the counterparty resolved to one. */
  owner: string | Record<string, unknown> | null;
  /** Whether the thread is open or closed. */
  status: "open" | "closed";
  /** Whether the thread has inbound messages the authenticated user has not seen. Always `false` for API key requests. */
  unread: boolean;
  /** The first page of timeline entries, newest first. Omitted unless `include[]=timeline_entries`. */
  timeline_entries?: {
    /** Total number of items in the list. */
    count: number;
    /** Whether more items are available. */
    has_more: boolean;
    object: "list";
    data: ({
      /** Unique identifier for the object. */
      id: string;
      /** Time at which the object was created. Measured in seconds since the Unix epoch. */
      created: number;
      /** The account that the object belongs to. Only returned if the request is made with a valid Yorlet-Context header. */
      account?: string;
      /** Only returned if the object has been deleted. */
      deleted?: boolean;
      object: "timeline_entry";
      /** The principal that performed this activity. `null` for entries recorded before actor attribution existed. */
      actor: {
        /** The kind of principal that performed the action. */
        type: "user" | "agent" | "api_key" | "system";
        /** Present when `type` is `user`. The user id, or the user object when expanded with `actor.user`. */
        user?: string | {
          /** Unique identifier for the object. */
          id: string;
          /** Time at which the object was created. Measured in seconds since the Unix epoch. */
          created: number;
          /** The account that the object belongs to. Only returned if the request is made with a valid Yorlet-Context header. */
          account?: string;
          /** Only returned if the object has been deleted. */
          deleted?: boolean;
          object: "user";
          email: string;
          name: string | null;
        } | null;
        /** Present when `type` is `agent` or `api_key`. The id of the key that performed the action. */
        key?: string | null;
      } | null;
      /** Present when `type` is `assignee_change`. */
      assignee_change?: {
        /** The previous assignee user id, or `null` if the thread was unassigned. */
        from: string | null;
        /** The assignee user id after the change, or `null` if the thread was unassigned. */
        to: string | null;
      };
      /** Present when `type` is `message`. The message id, or the message object when expanded. */
      message?: string | Record<string, unknown> | null;
      /** When this activity occurred. Measured in seconds since the Unix epoch. */
      occurred_at: number;
      /** Present when `type` is `status_change`. */
      status_change?: {
        /** The previous status, or `null` if none was set. */
        from: "open" | "closed" | null;
        /** The status after the change. */
        to: "open" | "closed";
      };
      /** The thread this entry belongs to. */
      thread: string | Record<string, unknown>;
      /** What this entry records. Channel activity is `message`; `status_change` and `assignee_change` are thread events. */
      type: "message" | "status_change" | "assignee_change";
    })[];
  };
};

export type UnitGroup = {
  /** Unique identifier for the object. */
  id: string;
  /** Time at which the object was created. Measured in seconds since the Unix epoch. */
  created: number;
  /** The account that the object belongs to. Only returned if the request is made with a valid Yorlet-Context header. */
  account?: string;
  /** Only returned if the object has been deleted. */
  deleted?: boolean;
  object: "unit_group";
  /** The building the unit group belongs to. */
  building: Building | string | DeletedObject;
  /** An arbitrary description attached to the unit group. */
  description: string | null;
  /** Set of key-value pairs that you can attach to an object. This can be useful for storing additional information about the object in a structured format. */
  metadata?: Record<string, string> | null;
  /** The name of the unit group. */
  name: string;
};

export type Unit = {
  /** Unique identifier for the object. */
  id: string;
  /** Time at which the object was created. Measured in seconds since the Unix epoch. */
  created: number;
  /** The account that the object belongs to. Only returned if the request is made with a valid Yorlet-Context header. */
  account?: string;
  /** Only returned if the object has been deleted. */
  deleted?: boolean;
  object: "unit";
  /** Whether the unit is currently active. */
  active: boolean;
  /** The end date of the tenancy currently occupying the unit. */
  active_tenancy_end?: number | null;
  /** The physical address of the unit. */
  address: {
    line1?: string | null;
    line2?: string | null;
    city?: string | null;
    country?: string | null;
    postal_code?: string | null;
    state?: string | null;
  };
  /** Whether the unit has been archived. */
  archived?: boolean;
  /** The time at which the unit was archived. */
  archived_at?: number | null;
  /** The ID of the user the unit is assigned to. */
  assignee?: string | null;
  /** The public URL an applicant can use to apply for this unit. Only present while the unit is released to the market and self-serve applications are enabled. */
  apply_url: string | null;
  /** The letting state of the unit, derived from its status, offer, and release fields. Use this rather than `status` to decide whether the unit can be marketed or applied for. */
  availability: {
    /** The date the unit is next expected to be available to let. */
    available_from: number | null;
    /** Whether the unit has been deliberately held back from the market. */
    held: boolean;
    /** Why the unit is being held back from the market. */
    hold_reason: "works" | "owner_instruction" | "eviction" | "other" | null;
    /** Whether the unit has been released to the market and can be let. */
    released: boolean;
    /** The time at which the unit was released to the market. */
    released_at: number | null;
    /** The letting state of the unit. */
    state: "available" | "coming_available" | "held" | "maintenance" | "occupied" | "offline" | "to_let" | "under_offer" | "unmanaged";
    /** The ID of the tenancy currently occupying the unit. */
    tenancy: string | null;
    /** The end date of the tenancy currently occupying the unit. */
    tenancy_end: number | null;
  };
  /** The date the unit is available from. */
  available_from: number | null;
  /** The number of bathrooms in the unit. */
  bathrooms: number | null;
  /** The number of bedrooms in the unit. */
  bedrooms: number | null;
  /** The building the unit belongs to. */
  building: Building | string | DeletedObject;
  /** The expected completion date of the unit. */
  completion_date: number | null;
  /** The address used on contracts for the unit. */
  contract_address: string | null;
  /** The default currency for the unit. */
  currency: string;
  /** Per-currency options for the unit, keyed by ISO currency code. */
  currency_options: Record<string, {
    /** The deposit amount, in the smallest currency unit. */
    deposit_amount: number | null;
    /** The rent amount, in the smallest currency unit. */
    rent_amount: number | null;
    /** The tax percentage applied to the rent. */
    rent_tax_percent?: number | null;
  }> | null;
  /** The default deposit, in the smallest currency unit, charged for the unit. */
  default_deposit: number | null;
  /** The default monthly rent, in the smallest currency unit, for the unit. */
  default_price: number | null;
  /** The default tax rate applied to the rent for the unit. */
  default_rent_tax_rate: TaxRate | string | null | DeletedObject;
  features?: {
    /** The orientation of the unit. */
    aspect?: "n" | "s" | "e" | "w" | "ne" | "nw" | "se" | "sw" | "corner" | null;
    /** Whether the unit has a balcony. */
    balcony?: boolean | null;
    /** Whether the unit is pet-friendly. */
    pet_friendly?: boolean | null;
    /** A description of the view from the unit. */
    view?: string | null;
    /** The minimum term, expressed as an ISO 8601 duration, for the unit. */
    min_term?: string | null;
  } | null;
  /** Fee overrides for the unit. Defaults to the fees on the building when not set. */
  fees: {
    /** The default management fee charged to landlords for units in the building. */
    management_fee: number | null;
    /** The fixed management fee amount, in the smallest currency unit, when using a `fixed` fee type. */
    management_fee_amount: number | null;
    /** An optional discount applied to the management fee. */
    management_fee_discount: {
      /** The timestamp at which the management fee discount ends. */
      end?: number | null;
      /** The percentage discount applied to the management fee. */
      percent_off: number | null;
    } | null;
    /** How the management fee is calculated. */
    management_fee_type: "percentage" | "fixed" | null;
    /** The default renewal fee charged to landlords for units in the building. */
    renewal_fee: number | null;
    /** The default rent review fee charged to landlords for units in the building. */
    rent_review_fee: number | null;
    /** The default tax rate applied to fees charged to landlords for units in the building. */
    tax: number | null;
    /** Whether the default tax rate is inclusive or exclusive of the fee amount. */
    tax_behavior: "exclusive" | "inclusive" | null;
    /** The default tenant find fee charged to landlords for units in the building. */
    tenant_find_fee: number | null;
    /** The time at which the unit fees were last updated. */
    updated_at: number | null;
  } | null;
  /** Whether the unit is furnished. */
  furnished: boolean | null;
  /** The floor the unit is on. */
  floor: number | null;
  /** Whether the unit currently has at least one owner attached. */
  has_owner: boolean | null;
  compliance?: {
    /** The ID of the file containing the EPC certificate. */
    epc?: string | null;
    /** The date at which the EPC certificate expires. */
    epc_expires_at?: number | null;
    /** The ID of the file containing the electric safety certificate. */
    electric_safety?: string | null;
    /** The date at which the electric safety certificate expires. */
    electric_safety_expires_at?: number | null;
    /** The ID of the file containing the gas safety certificate. */
    gas_safety?: string | null;
    /** The date at which the gas safety certificate expires. */
    gas_safety_expires_at?: number | null;
    /** Whether a gas safety certificate is required for the unit. */
    gas_safety_required?: boolean | null;
  } | null;
  /** The spend threshold, in the smallest currency unit, above which maintenance requires owner approval. */
  maintenance_threshold: number | null;
  /** The management type for the unit. */
  management_type: "fully_managed" | "let_only" | "rent_collection";
  /** Set of key-value pairs that you can attach to an object. This can be useful for storing additional information about the object in a structured format. */
  metadata?: Record<string, string> | null;
  /** The name of the unit. */
  name: string;
  /** The reason the unit is offline. */
  offline_reason?: string | null;
  /** An arbitrary reference attached to the unit. */
  reference?: string | null;
  /** The plot number of the unit. */
  plot_number: string | null;
  rent?: {
    /** The default monthly rent, in the smallest currency unit. */
    default?: number | null;
    /** The maximum monthly rent the unit will be advertised at. */
    maximum?: number | null;
    /** The minimum monthly rent the unit will be advertised at. */
    minimum?: number | null;
    /** The tax percentage applied to the rent. */
    tax_percent?: number | null;
  } | null;
  sales?: {
    /** The last purchase price of the unit, in the smallest currency unit. */
    last_purchase_price?: number | null;
  } | null;
  /** The size of the unit in square feet. */
  square_foot: number | null;
  /** The size of the unit in square metres. */
  square_metre?: number | null;
  /** The status of the unit. */
  status?: "available" | "maintenance" | "occupied" | "offline" | "unmanaged";
  /** Whether the unit is currently under offer. */
  under_offer?: boolean;
  /** The ID of the unit group the unit belongs to. */
  unit_group?: string | null;
};

export type WebhookEndpoint = {
  /** Unique identifier for the object. */
  id: string;
  /** Time at which the object was created. Measured in seconds since the Unix epoch. */
  created: number;
  /** The account that the object belongs to. Only returned if the request is made with a valid Yorlet-Context header. */
  account?: string;
  /** Only returned if the object has been deleted. */
  deleted?: boolean;
  object: "webhook_endpoint";
  /** The API version events sent to this endpoint are rendered with. */
  api_version: string | null;
  /** Whether the webhook endpoint is for connected account events. */
  connected_accounts: boolean;
  /** An arbitrary string attached to the object. Often useful for displaying to users. */
  description: string | null;
  /** The reason the webhook endpoint was disabled, if it was disabled automatically. */
  disabled_reason: "delivery_failures" | null;
  /** The events this endpoint will receive. */
  enabled_events: string[];
  /** Set of key-value pairs that you can attach to an object. This can be useful for storing additional information about the object in a structured format. */
  metadata?: Record<string, string> | null;
  /** The secret used to sign webhook payloads sent to this endpoint. */
  signing_secret?: string;
  /** The status of the webhook endpoint. */
  status: "enabled" | "disabled";
  /** The URL of the webhook endpoint. */
  url: string;
};

export type VerificationSession = {
  /** Unique identifier for the object. */
  id: string;
  /** Time at which the object was created. Measured in seconds since the Unix epoch. */
  created: number;
  /** The account that the object belongs to. Only returned if the request is made with a valid Yorlet-Context header. */
  account?: string;
  /** Only returned if the object has been deleted. */
  deleted?: boolean;
  object: "verification_session";
  /** The time at which the verification session was completed. */
  completed_at: number | null;
  /** Monitor verification details, when the session includes monitor verification. */
  monitor: {
    /** The next action required to progress monitor verification. */
    next_action: {
      /** The next action required to progress monitor verification. */
      type: "pending_identity";
    } | null;
    /** The status of monitor verification. */
    status: "processing" | "verified" | "unverified" | "requires_review" | null;
  } | null;
  /** Options applied to the verification session. */
  options: {
    /** Options for the identity verification check. */
    identity?: {
      /** The types of identity documents accepted for verification. */
      allowed_types: ("driving_licence" | "id_card" | "passport")[];
    };
    /** Options for the income verification check. */
    income?: {
      /** Parameters to perform an affordability check during income verification. */
      affordability_check?: {
        /** The amount to assess affordability against, in the smallest currency unit. */
        amount: number;
        /** The interval used for the affordability check. */
        interval: "month" | "week";
        /** The number of intervals used for the affordability check. */
        inverval_count: number;
      };
      /** Whether the verification requires an income reference. */
      require_income_reference?: boolean;
    };
    /** Options for the monitor verification check. */
    monitor?: {
      /** Whether continuous screening is enabled for the monitor check. */
      continuous_screening?: boolean;
    };
  } | null;
  /** Details provided by the individual at the start of the verification session. */
  provided_details?: {
    /** The provided date of birth for the individual. */
    dob: {
      day: number | null;
      month: number | null;
      year: number | null;
    } | null;
    /** The provided first name for the individual. */
    first_name: string | null;
    /** The provided email address for the individual. */
    email: string | null;
    /** The provided last name for the individual. */
    last_name: string | null;
    /** The provided phone number for the individual. */
    phone: string | null;
  } | null;
  /** The URL the user will be redirected to after completing verification. */
  return_url: string | null;
  /** The status of the verification session. */
  status: "pending" | "complete" | "canceled";
  /** The verifications included in this session. */
  types: ("identity" | "right_to_rent" | "income" | "credit_check" | "monitor")[];
  /** The hosted URL the user can visit to complete verification. */
  url: string | null;
  /** Verified outputs available once verification is complete. */
  verified_outputs?: {
    /** Affordability outputs derived from verified income. */
    affordability: {
      /** The verified cost to income ratio for the individual. */
      cost_to_income_ratio: number;
    } | null;
    /** The verified first name of the individual. */
    first_name: string | null;
    /** The verified last name of the individual. */
    last_name: string | null;
  } | null;
  /** The verification report produced for this session, when available. */
  verification_report?: {
    /** Unique identifier for the object. */
    id: string;
    /** Time at which the object was created. Measured in seconds since the Unix epoch. */
    created: number;
    /** The account that the object belongs to. Only returned if the request is made with a valid Yorlet-Context header. */
    account?: string;
    /** Only returned if the object has been deleted. */
    deleted?: boolean;
    object: "verification_report";
    /** Identity verification outputs. */
    identity?: {
      /** The verified date of birth for the individual. */
      dob: {
        day: number | null;
        month: number | null;
        year: number | null;
      } | null;
      /** The expiration date of the verified identity document. */
      expiration_date: number | null;
      /** The verified first name of the individual. */
      first_name: string | null;
      /** The country that issued the identity document. */
      issuing_country: string | null;
      /** The verified last name of the individual. */
      last_name: string | null;
      /** The status of the identity verification. */
      status: "unverified" | "verified" | "failed";
      /** The type of identity document that was verified. */
      type: string | null;
    } | null;
    /** Income verification outputs. */
    income?: {
      /** Affordability outputs derived from verified income. */
      affordability: {
        /** The verified cost to income ratio for the individual. */
        cost_to_income_ratio: number;
      } | null;
      /** The status of income verification. */
      status: "unverified" | "verified" | "failed";
      /** The type of income source that was verified. */
      type: "permanent_employment" | "self_employed" | "savings" | "student" | "benefits" | "pension" | null;
      /** Details about the verification method used for income. */
      verification: {
        /** Bank-account-based income verification outputs. */
        bank_account: {
          /** Individual bank accounts assessed for income verification. */
          items: ({
            /** The name of the bank the account is held at. */
            bank_name: string;
            /** Income sources detected on the bank account. */
            income_sources: ({
              /** The category of the income source. */
              category: string | null;
              /** A description of the income source. */
              description: string | null;
              /** The total amount, in the smallest currency unit, attributed to this income source. */
              total: number;
            })[];
          })[];
          /** The total number of income sources detected across the bank accounts. */
          sources: number;
          /** The total verified monthly income, in the smallest currency unit. */
          total_monthly: number;
          /** The total verified yearly income, in the smallest currency unit. */
          total_yearly: number;
        } | null;
        /** Document-based income verification outputs. */
        document: {
          /** Documents provided for income verification. */
          items: ({
            /** The name of the employer listed on the document. */
            employer_name: string | null;
            /** The name of the employee listed on the document. */
            employee_name: string | null;
            /** Pay stubs extracted from the document. */
            pay_stubs: ({
              /** The gross earnings on the pay stub, in the smallest currency unit. */
              gross_earnings: number;
              /** The net pay on the pay stub, in the smallest currency unit. */
              net_pay: number;
              /** The pay date for the pay stub. */
              pay_date: number | null;
              /** The pay frequency reported on the pay stub. */
              pay_frequency: string | null;
            })[];
          })[];
          /** The total verified monthly income, in the smallest currency unit. */
          total_monthly: number;
          /** The total verified yearly income, in the smallest currency unit. */
          total_yearly: number;
        } | null;
        /** The method used to verify income. */
        type: "bank_account" | "document" | null;
      };
    } | null;
    /** Right-to-rent verification outputs. */
    right_to_rent: {
      /** The date GOV.UK recorded for the right-to-rent share code check. */
      checked_at: number | null;
      /** The conditions GOV.UK listed for the right to rent, such as how long the individual can rent for. */
      conditions: string | null;
      /** The date of birth used for right-to-rent verification. */
      dob: {
        day: number | null;
        month: number | null;
        year: number | null;
      } | null;
      /** Whether the date of birth was verified or self-declared. */
      dob_verification: "verified" | "self_declared" | null;
      /** When the right to rent expires and a follow-up check is needed. Null when there is no time limit. */
      expires_at: number | null;
      /** The ID of the GOV.UK right-to-rent result PDF. */
      pdf: string | null;
      /** The GOV.UK reference number for the right-to-rent share code check. */
      reference_number: string | null;
      /** The manual review of the right-to-rent check. Null when it was never sent for review. */
      review: {
        /** Why the right-to-rent check was sent for manual review. */
        reason: "check_failed" | "electronic_travel_authorisation" | "expired" | "holder_mismatch" | "identity_unverified" | "missing_details" | "no_right_to_rent" | "time_limit_unknown" | null;
        /** When the right-to-rent check was sent for manual review. */
        requested_at: number;
        /** When a reviewer decided the right-to-rent check. Null while it is waiting for review. */
        reviewed_at: number | null;
      } | null;
      /** The ID of the GOV.UK right-to-rent result screenshot. */
      screenshot: string | null;
      /** The right-to-rent share code provided by the individual. */
      share_code: string | null;
      /** The status of right-to-rent verification. */
      status: "unverified" | "verified" | "failed";
      /** Whether the right to rent is time-limited, read from the GOV.UK result or set at manual review. `unknown` when the GOV.UK wording was not recognised. Null when there is no GOV.UK result. */
      time_limit: "unlimited" | "time_limited" | "unknown" | null;
      /** The type of right-to-rent check that was performed. */
      type: "gb_resident" | "ie_resident" | "share_code" | "electronic_travel_authorisation";
    } | null;
    /** The overall status of the verification report. */
    status: "unverified" | "verified";
    /** The verifications included in the report. */
    types: ("identity" | "right_to_rent" | "income" | "credit_check")[];
    /** The ID of the verification session this report belongs to. */
    verification_session: string;
  } | string | null;
};

export type LeadsEnquiry = {
  /** Unique identifier for the object. */
  id: string;
  /** Time at which the object was created. Measured in seconds since the Unix epoch. */
  created: number;
  /** The account that the object belongs to. Only returned if the request is made with a valid Yorlet-Context header. */
  account?: string;
  /** Only returned if the object has been deleted. */
  deleted?: boolean;
  object: "leads.enquiry";
  /** The application the enquiry was converted into, if any. */
  application?: string | null;
  /** The team member the enquiry is assigned to. */
  assignee: string | null;
  /** The building the lead booked a viewing against, when the enquiry was created from a building booking link. */
  building: Building | string | null | DeletedObject;
  /** The enquirer's email address. */
  email: string | null;
  /** Set of key-value pairs that you can attach to an object. This can be useful for storing additional information about the object in a structured format. */
  metadata?: Record<string, string> | null;
  /** The enquirer's full name. */
  name: string | null;
  /** The enquirer's phone number. */
  phone: string | null;
  /** Details about the property portal this enquiry originated from. Present when `source` is `portal`. */
  portal?: {
    /** Rightmove-specific details for this enquiry. */
    rightmove: {
      /** The applicant's adverse credit status. */
      adverse_credit?: "HAS_ADVERSE_CREDIT" | "NO_ADVERSE_CREDIT" | "NOT_STATED";
      /** Affordability checks supplied with the lead. */
      affordability_checks?: string[];
      /** Rightmove branch / agent identifier. */
      agent_id: number;
      /** The applicant's address, if supplied. */
      applicant_address?: string;
      /** Appointment request details supplied with the lead. */
      appointment_request?: {
        /** Requested appointment time slot. */
        time_slot?: "AFTERNOON" | "ALLDAY" | "MORNING";
        /** Weekdays the applicant is available for an appointment. */
        weekday_availability?: string[];
      };
      /** The applicant's buyer status. */
      buyer_status?: "CASH_BUYER" | "FIRST_TIME_BUYER" | "INVESTOR" | "PROPERTY_TO_SELL" | "RENTER" | "SOLD_MY_PROPERTY";
      /** Free-text comments submitted with the lead. */
      comments?: string;
      /** The applicant's credit check consent status. */
      credit_check_consent_status?: "EXPIRED" | "NA_OVERSEAS" | "NO" | "NOT_APPLICABLE" | "YES";
      /** Deep link to the listing on Rightmove. */
      deep_link?: string;
      /** The type of commercial enquirer. */
      enquirer_type?: "INVESTOR_DEVELOPER" | "OTHER" | "SURVEYOR_AGENT" | "TENANT_BUYER";
      /** Rightmove enquiry identifier. */
      enquiry_id: string;
      /** Whether the applicant is a first-time renter. */
      first_time_renter?: boolean;
      /** Whether the applicant has savings. */
      has_savings?: boolean;
      /** Whether the applicant indicated their income is satisfactory. */
      income_satisfactory?: "NO" | "NOT_STATED" | "YES";
      /** Who the applicant is moving with. */
      moving_with?: "FAMILY" | "FRIENDS" | "MYSELF" | "OTHER" | "PARTNER";
      /** The property reference supplied by Rightmove. */
      reference?: string;
      /** The applicant's renting situation. */
      renting_situation_type?: "NO" | "PR_RENT_AVAILABLE" | "PR_RENT_AVAILABLE_SOON" | "PR_RENT_OCCUPIED" | "PR_RENT_TO_PURCHASE" | "YES";
      /** Whether the applicant requested property details. */
      request_property_details: boolean;
      /** Whether the applicant requested a viewing. */
      request_viewing: boolean;
      /** The urgency of the applicant's move. */
      urgency?: "ONE_TO_TWO_YEARS" | "SIX_TO_TWELVE_MONTHS" | "THREE_TO_SIX_MONTHS" | "ZERO_TO_THREE_MONTHS";
    };
    /** The portal this enquiry originated from. */
    type: "rightmove";
  } | null;
  /** The qualification data captured for this enquiry. */
  qualification: {
    /** The standard qualification answers submitted by the lead. */
    answers: {
      /** When the lead is planning to move in. */
      move_in_date: "immediately" | "1_month" | "2_months" | "3_months" | "flexible" | null;
      /** The lead's monthly rent budget, in the smallest currency unit (e.g. pence). */
      budget: number | null;
      /** The number of people in the household. */
      household_occupants: number | null;
      /** Whether the household includes children. */
      household_has_children: boolean | null;
      /** Whether the lead has pets. */
      has_pets: boolean | null;
      /** The types of pets the lead has. */
      pet_types: ("dog" | "cat" | "small_animal" | "bird" | "fish" | "other")[] | null;
      /** Free-form details about the pets the lead has. */
      pet_details: string | null;
      /** The lead's employment status. */
      employment_status: "employed" | "self_employed" | "student" | "retired" | "benefits" | "other" | null;
      /** The lead's employer name. */
      employer_name: string | null;
      /** The lead's income range. */
      income_range: "under_20k" | "20k_30k" | "30k_40k" | "40k_50k" | "50k_75k" | "75k_100k" | "over_100k" | null;
      /** Whether the lead is a smoker. */
      is_smoker: boolean | null;
      /** The lead's current living situation. */
      current_situation: "renting" | "homeowner" | "living_with_family" | "relocating" | "other" | null;
      /** The lead's reason for moving. */
      reason_for_moving: string | null;
      /** The lead's current landlord name. */
      current_landlord_name: string | null;
      /** The lead's current landlord contact details. */
      current_landlord_contact: string | null;
      /** Whether the lead has the right to rent (UK only). */
      has_right_to_rent: boolean | null;
      /** Whether the lead can provide a guarantor. */
      has_guarantor: boolean | null;
    } | null;
    /** The custom question answers submitted by the lead. */
    custom_answers: ({
      /** Identifier of the custom question being answered. */
      id: string;
      /** The label of the custom question being answered. */
      label: string;
      /** The input type of the custom question being answered. */
      type: "text" | "textarea" | "select" | "multiselect" | "checkbox" | "number";
      /** The value submitted for the custom question. */
      value: string | number | boolean | string[] | null;
    })[] | null;
    /** Reason recorded when the enquiry is reviewed. */
    reason: string | null;
    /** A score assigned to the enquiry based on its qualification answers. */
    score: number | null;
  };
  /** The qualification configuration the enquiry was submitted against, if any. */
  qualification_configuration: LeadsQualificationConfiguration | string | null | DeletedObject;
  /** Referral metadata captured when the enquiry was submitted. */
  referral: {
    /** IP address from which the enquiry was submitted. */
    ip_address: string | null;
    /** User agent from which the enquiry was submitted. */
    user_agent: string | null;
  };
  /** Time at which the enquiry was reviewed. Measured in seconds since the Unix epoch. */
  reviewed_at: number | null;
  /** The ID of the user who reviewed the enquiry. */
  reviewed_by: string | null;
  /** The channel the enquiry originated from. */
  source: "email" | "manual" | "phone" | "portal" | "referral" | "web_form" | "widget" | null;
  /** The status of the enquiry. */
  status: "new" | "pending" | "contacted" | "qualified" | "viewing" | "application" | "won" | "lost" | "disqualified";
  /** The most recent unit the lead has expressed interest in, if any. */
  unit: Unit | string | null | DeletedObject;
  /** Units the lead has expressed interest in, in the order they were recorded. */
  interests: {
    /** The ID of the unit the lead expressed interest in. */
    unit: string;
    /** Time at which the interest was recorded. Measured in seconds since the Unix epoch. */
    created: number;
  }[];
};

export type LeadsQualificationConfiguration = {
  /** Unique identifier for the object. */
  id: string;
  /** Time at which the object was created. Measured in seconds since the Unix epoch. */
  created: number;
  /** The account that the object belongs to. Only returned if the request is made with a valid Yorlet-Context header. */
  account?: string;
  /** Only returned if the object has been deleted. */
  deleted?: boolean;
  object: "leads.qualification_configuration";
  /** Whether the qualification configuration is active. */
  active: boolean;
  /** Configuration for after the qualification is completed. */
  after_completion: {
    /** The specific action to take after completion. */
    type: "hosted_confirmation" | "redirect";
    /** Configuration when type=hosted_confirmation. */
    hosted_confirmation?: {
      /** Custom message to display after completion. */
      custom_message?: string;
    };
    /** Configuration when type=redirect. */
    redirect?: {
      /** URL to redirect to after completion. */
      url: string;
    };
  };
  /** Whether this is the default qualification configuration. */
  default: boolean;
  /** An arbitrary description attached to the object. */
  description: string | null;
  /** The URL for the hosted qualification form. */
  hosted_qualification_url: string | null;
  /** The name of the qualification configuration. */
  name: string;
  /** The hosted form token (`qct_…`). Pass this to Yorlet.js to embed the form on your website. */
  token: string | null;
  /** Website origins allowed to embed this form. An empty list allows the form to be embedded on any website. */
  allowed_origins: string[];
  /** Set of standard qualification questions to ask leads. */
  questions: {
    /** Configuration for the move-in timeline question. */
    move_in_date: {
      /** Whether the move-in date question is asked. */
      enabled?: boolean;
      /** Whether the move-in date question is required. */
      required?: boolean;
    };
    /** Configuration for the budget/affordability question. */
    budget: {
      /** Whether the budget question is asked. */
      enabled?: boolean;
      /** Whether the budget question is required. */
      required?: boolean;
      /** Minimum acceptable budget. */
      min_budget?: number | null;
      /** Maximum acceptable budget (used for filtering). */
      max_budget?: number | null;
    };
    /** Configuration for the household composition question. */
    household: {
      /** Whether the household composition question is asked. */
      enabled?: boolean;
      /** Whether the household composition question is required. */
      required?: boolean;
      /** Whether to ask how many people will occupy the unit. */
      ask_occupants?: boolean;
      /** Whether to ask if there will be children in the household. */
      ask_children?: boolean;
      /** The maximum number of occupants allowed. */
      max_occupants?: number | null;
    };
    /** Configuration for the pets question. */
    pets: {
      /** Whether the pets question is asked. */
      enabled?: boolean;
      /** Whether the pets question is required. */
      required?: boolean;
      /** Whether pets are allowed. */
      allowed?: boolean;
      /** The pet types allowed at the property. */
      allowed_types?: ("dog" | "cat" | "small_animal" | "bird" | "fish" | "other")[] | null;
      /** The maximum number of pets allowed. */
      max_pets?: number | null;
    };
    /** Configuration for the employment/income status question. */
    employment: {
      /** Whether the employment question is asked. */
      enabled?: boolean;
      /** Whether the employment question is required. */
      required?: boolean;
      /** Whether to ask for the lead's employer name. */
      ask_employer?: boolean;
      /** Whether to ask for the lead's income range. */
      ask_income?: boolean;
      /** The employment statuses that are accepted. */
      accepted_statuses?: ("employed" | "self_employed" | "student" | "retired" | "benefits" | "other")[] | null;
    };
    /** Configuration for the smoking preference question. */
    smoking: {
      /** Whether the smoking question is asked. */
      enabled?: boolean;
      /** Whether the smoking question is required. */
      required?: boolean;
      /** Whether only non-smokers are accepted. */
      non_smokers_only?: boolean;
    };
    /** Configuration for the current living situation question. */
    current_situation: {
      /** Whether the current living situation question is asked. */
      enabled?: boolean;
      /** Whether the current living situation question is required. */
      required?: boolean;
      /** Whether to ask for the reason for moving. */
      ask_reason_for_moving?: boolean;
      /** Whether to ask for the current landlord (used for references). */
      ask_current_landlord?: boolean;
    };
    /** Configuration for the right to rent question. */
    right_to_rent: {
      /** Whether the right to rent question is asked. */
      enabled?: boolean;
      /** Whether the right to rent question is required. */
      required?: boolean;
    };
    /** Configuration for the guarantor availability question. */
    guarantor: {
      /** Whether the guarantor availability question is asked. */
      enabled?: boolean;
      /** Whether the guarantor availability question is required. */
      required?: boolean;
    };
  };
  /** Custom freeform questions to ask leads. */
  custom_questions: ({
    /** Unique identifier for the custom question. */
    id: string;
    /** The label or text shown for the question. */
    label: string;
    /** The input type used for the question. */
    type: "text" | "textarea" | "select" | "multiselect" | "checkbox" | "number";
    /** Whether an answer is required. */
    required?: boolean;
    /** Options for select or multiselect questions. */
    options: string[] | null;
  })[];
  /** Set of key-value pairs that you can attach to an object. This can be useful for storing additional information about the object in a structured format. */
  metadata?: Record<string, string> | null;
};

export type LeadsQualificationRoute = {
  /** Unique identifier for the object. */
  id: string;
  /** Time at which the object was created. Measured in seconds since the Unix epoch. */
  created: number;
  /** The account that the object belongs to. Only returned if the request is made with a valid Yorlet-Context header. */
  account?: string;
  /** Only returned if the object has been deleted. */
  deleted?: boolean;
  object: "leads.qualification_route";
  /** Whether the route is evaluated against new enquiries. */
  active: boolean;
  /** Match conditions for this route. Unset or empty lists match any value. */
  conditions: {
    /** Portal types this route matches. Empty or null matches any portal type. */
    portal_types: "rightmove"[] | null;
    /** Enquiry sources this route matches. Empty or null matches any source. */
    sources: ("email" | "manual" | "phone" | "portal" | "referral" | "web_form" | "widget")[] | null;
    /** Unit IDs this route matches. Empty or null matches any unit. */
    units: string[] | null;
  };
  /** An arbitrary description attached to the object. */
  description: string | null;
  /** Set of key-value pairs that you can attach to an object. This can be useful for storing additional information about the object in a structured format. */
  metadata?: Record<string, string> | null;
  /** The name of the qualification route. */
  name: string;
  /** Notification preferences applied when this route matches a new enquiry. */
  notification: {
    /** How to notify the enquirer when this route attaches a qualification form. */
    type: "email" | "none";
  };
  /** Evaluation order. Lower values are matched first. */
  priority: number;
  /** The qualification configuration attached when this route matches. */
  qualification_configuration: LeadsQualificationConfiguration | string | DeletedObject;
};

export type LeadsViewing = {
  /** Unique identifier for the object. */
  id: string;
  /** Time at which the object was created. Measured in seconds since the Unix epoch. */
  created: number;
  /** The account that the object belongs to. Only returned if the request is made with a valid Yorlet-Context header. */
  account?: string;
  /** Only returned if the object has been deleted. */
  deleted?: boolean;
  object: "leads.viewing";
  /** The team member hosting the viewing. */
  assignee: {
    /** Unique identifier for the object. */
    id: string;
    /** Time at which the object was created. Measured in seconds since the Unix epoch. */
    created: number;
    /** The account that the object belongs to. Only returned if the request is made with a valid Yorlet-Context header. */
    account?: string;
    /** Only returned if the object has been deleted. */
    deleted?: boolean;
    object: "user";
    email: string;
    name: string | null;
  } | string | null;
  /** The building the viewing is booked against. */
  building: Building | string | null | DeletedObject;
  /** Time at which the viewing was canceled. Measured in seconds since the Unix epoch. */
  canceled_at: number | null;
  /** The reason recorded when the viewing was canceled. */
  canceled_reason: string | null;
  /** Time at which the viewing was marked as completed. Measured in seconds since the Unix epoch. */
  completed_at: number | null;
  /** How long the viewing lasts, in minutes. */
  duration: number;
  /** The enquiry the viewing was booked for. */
  enquiry: LeadsEnquiry | string | DeletedObject;
  /** Set of key-value pairs that you can attach to an object. This can be useful for storing additional information about the object in a structured format. */
  metadata?: Record<string, string> | null;
  /** Internal notes recorded against the viewing. */
  notes: string | null;
  /** How the viewing was booked. */
  source: "self_serve" | "manual";
  /** When the viewing starts. Measured in seconds since the Unix epoch. */
  start_time: number;
  /** The status of the viewing. */
  status: "pending" | "scheduled" | "completed" | "canceled" | "no_show";
  /** The unit being viewed. */
  unit: Unit | string | null | DeletedObject;
};

export type Application = {
  /** Unique identifier for the object. */
  id: string;
  /** Time at which the object was created. Measured in seconds since the Unix epoch. */
  created: number;
  /** The account that the object belongs to. Only returned if the request is made with a valid Yorlet-Context header. */
  account?: string;
  /** Only returned if the object has been deleted. */
  deleted?: boolean;
  object: "application";
  /** The advance rent amount for the application. */
  advance_rent_amount: number | null;
  /** The number of advance rent payments collected for the application. */
  advance_rent_count?: number;
  /** The number of advance rent payments required for the application. */
  advance_rent_total?: number;
  /** The applicants for the application. */
  applicants?: {
    /** Total number of items in the list. */
    count: number;
    /** Whether more items are available. */
    has_more: boolean;
    object: "list";
    data: ({
      /** Unique identifier for the object. */
      id: string;
      /** Time at which the object was created. Measured in seconds since the Unix epoch. */
      created: number;
      /** The account that the object belongs to. Only returned if the request is made with a valid Yorlet-Context header. */
      account?: string;
      /** Only returned if the object has been deleted. */
      deleted?: boolean;
      object: "application.applicant";
      /** The identifier of the application the applicant belongs to. */
      application: string;
      /** The advance rent details for the applicant. */
      advance_rent: {
        /** The advance rent amount for the applicant. */
        amount?: number;
        /** Whether the advance rent has been paid. */
        paid?: boolean;
        /** Whether the advance rent was paid off platform. */
        paid_off_platform?: boolean;
        /** The identifier of the advance rent transaction. */
        transaction?: string | null;
      };
      /** The currency for the applicant. */
      currency: "gbp" | "usd" | "eur" | "sek";
      /** The customer associated with the applicant. */
      customer: string | Record<string, unknown>;
      /** The deposit details for the applicant. */
      deposit: {
        /** The deposit amount for the applicant. */
        amount: number;
        /** Whether the deposit has been paid. */
        paid: boolean;
        /** Whether the deposit was paid off platform. */
        paid_off_platform: boolean;
        /** The identifier of the deposit transaction. */
        transaction: string | null;
      };
      /** The identifier of the guarantor for the applicant. */
      guarantor: string | null;
      /** The identifier of the guarantor contract for the applicant. */
      guarantor_contract: string | null;
      /** The holding fee details for the applicant. */
      holding_fee: {
        /** The holding fee amount for the applicant. */
        amount?: number;
        /** Whether the holding fee has been paid. */
        paid?: boolean;
        /** Whether the holding fee was paid off platform. */
        paid_off_platform?: boolean;
        /** The identifier of the holding fee transaction. */
        transaction?: string | null;
      };
      /** Whether the applicant is the lead tenant. */
      lead_tenant: boolean;
      /** The pets of the applicant. */
      pets?: ({
        /** The age of the pet. */
        age: number | null;
        /** The name of the pet. */
        name: string | null;
        /** The species of the pet. */
        type: "dog" | "cat" | "small_animal" | "bird" | "fish" | "other";
      })[];
      /** Whether the applicant is a permitted occupier. */
      permitted_occupier: boolean;
      /** The pre-qualification details for the applicant. */
      pre_qualification?: {
        /** The affordability details for the applicant. Null when the applicant is not employed. */
        affordability?: {
          /** The name of the company the applicant works for. */
          company_name?: string;
          /** The gross annual salary of the applicant. */
          gross_annual_salary?: number;
          /** The role of the applicant. */
          role?: string;
        } | null;
        /** The nationality of the applicant. */
        nationality?: string;
      };
      requirements: {
        /** Whether the applicant needs a guarantor. */
        guarantor: boolean;
      };
      /** The share of rent for the applicant. */
      share_of_rent: number;
      /** The status of the applicant. */
      status: string;
      /** The terms of service acceptance details for the applicant. */
      tos_acceptance: {
        /** The date the terms of service were accepted. */
        date: number | null;
        /** The IP address from which the terms of service were accepted. */
        ip: string | null;
      } | null;
      /** The checkout session created for the applicant by a `checkout_session` configuration step. */
      checkout_session: string | Record<string, unknown> | null;
      /** Whether the applicant is required to complete a checkout session. */
      checkout_session_required: boolean;
      /** The status of the applicant's checkout. `skipped` means dashboard staff skipped checkout for this applicant. Null when no checkout is required. */
      checkout_session_status: "pending" | "complete" | "skipped" | null;
      /** The verification session associated with the applicant. */
      verification_session: string | Record<string, unknown> | null;
      /** Whether the applicant is required to complete a verification session. */
      verification_session_required: boolean;
    })[];
  };
  /** The identifier of the application configuration. */
  application_configuration: string | Record<string, unknown> | null;
  /** The mode of the application. */
  application_mode: "classic" | "configuration";
  /** The identifier of the assignee for the application. */
  assignee: string | null;
  /** The identifier of the building for the application. */
  building: string | Record<string, unknown>;
  /** A snapshot of the building at the time of the application. */
  building_snapshot: {
    /** The name of the building. */
    name: string;
    /** Whether the building has a single unit. */
    single_unit: boolean;
  };
  /** The reason for canceling the application. */
  cancel_reason: string | null;
  /** More details about the reason for canceling the application. */
  cancel_reason_description: string | null;
  /** The date and time the application was completed. */
  completed_at: number | null;
  /** The identifier of the contract for the application. */
  contract: string | Record<string, unknown> | null;
  /** The address of the contract for the application. */
  contract_address: string | null;
  /** The contract options for the application. */
  contract_options: {
    /** Whether to automatically counter sign the contract. */
    automatic_counter_signature?: boolean;
    /** The legal entity for the contract. */
    legal_entity?: string | null;
    /** Whether the owner signature is required. */
    owner_signature_required?: boolean;
    /** Whether to send an email to the applicant. */
    send_applicant_email?: boolean;
    /** Whether to send the owner a completion email. */
    send_owner_completion_email?: boolean;
  };
  /** The identifier of the contract template for the application. */
  contract_template: string | Record<string, unknown> | null;
  /** The current step of the application configuration. */
  current_step: {
    /** The unique identifier of the step. */
    id: string;
    /** The identifier of the next step in the configuration. */
    next_step: string | null;
    /** The type of the step. */
    type: "advance_rent";
  } | {
    /** The unique identifier of the step. */
    id: string;
    /** The identifier of the next step in the configuration. */
    next_step: string | null;
    /** The type of the step. */
    type: "checkout_session";
    /** Applicant-facing copy for the checkout step. Falls back to the default checkout wording when omitted. */
    checkout_session?: {
      /** Applicant-facing name for this step. Replaces "Checkout" in the application menu and step heading. For example, "Gym Membership". */
      name?: string;
      /** Applicant-facing sentence shown before the applicant leaves the application. Replaces "You will be taken to a secure page to complete your checkout, then brought back to this application." */
      message?: string;
    };
  } | {
    /** The unique identifier of the step. */
    id: string;
    /** The type of the step. */
    type: "completion";
    /** The completion settings for the step. */
    completion: {
      /** The completion behavior for the step. */
      behavior: "automatic" | "manual";
      /** The rent collection method for the tenancy. */
      collection_method?: "charge_automatically" | "send_invoice";
      /** The tenancy behaviour at end of term. */
      tenancy_behaviour?: "roll" | "complete";
      /** The credit note behaviour for tenancy revisions. */
      credit_note?: "none" | "out_of_band" | "customer_balance";
    };
  } | {
    /** The unique identifier of the step. */
    id: string;
    /** The identifier of the next step in the configuration. */
    next_step: string | null;
    /** The type of the step. */
    type: "contract";
    /** The contract settings for the application configuration step. */
    contract?: {
      /** The contract template IDs that can be used at this step. */
      contract_templates?: string[];
      /** Whether the owner signature is required when signing the contract. */
      owner_signature_required?: boolean;
      /** Whether to send an email notification to the owner when the contract has been signed. */
      send_owner_contract?: boolean;
      /** The break clause data. */
      break_clause?: {
        /** The break clause terms. */
        terms: string | null;
      };
    };
  } | {
    /** The unique identifier of the step. */
    id: string;
    /** The identifier of the next step in the configuration. */
    next_step: string | null;
    /** The type of the step. */
    type: "deposit";
  } | {
    /** The unique identifier of the step. */
    id: string;
    /** The identifier of the next step in the configuration. */
    next_step: string | null;
    /** The type of the step. */
    type: "holding_fee";
  } | {
    /** The unique identifier of the step. */
    id: string;
    /** The identifier of the next step in the configuration. */
    next_step: string | null;
    /** The type of the step. */
    type: "network_check";
  } | {
    /** The unique identifier of the step. */
    id: string;
    /** The identifier of the next step in the configuration. */
    next_step: string | null;
    /** The type of the step. */
    type: "partial_payment";
  } | {
    /** The unique identifier of the step. */
    id: string;
    /** The identifier of the next step in the configuration. */
    next_step: string | null;
    /** The type of the step. */
    type: "payment_method";
    /** The payment method settings for the application configuration step. */
    payment_method?: {
      /** The rent collection method for the tenancy. */
      collection_method?: "charge_automatically" | "send_invoice";
    };
  } | {
    /** The unique identifier of the step. */
    id: string;
    /** The identifier of the next step in the configuration. */
    next_step: string | null;
    /** The type of the step. */
    type: "pre_qualification";
  } | {
    /** The unique identifier of the step. */
    id: string;
    /** The identifier of the next step in the configuration. */
    next_step: string | null;
    type: "referencing";
    /** The referencing settings for the application configuration step. */
    referencing?: {
      /** The automatic reference settings. */
      automatic_reference?: {
        /** Whether the automatic reference is enabled. */
        enabled: boolean;
        /** The provider to use with automatic referencing. */
        provider: "advance_rent" | "canopy" | "homelet" | "let_alliance";
      };
    };
  } | {
    /** The unique identifier of the step. */
    id: string;
    /** The identifier of the next step in the configuration. */
    next_step: string | null;
    /** The type of the step. */
    type: "verification_session";
    /** Default verification types pre-filled for each applicant when an application is created from this configuration. */
    verification_session?: {
      /** The verification types to pre-fill for each applicant. */
      types: ("identity" | "right_to_rent")[];
    };
  } | {
    /** The unique identifier of the step. */
    id: string;
    /** The identifier of the next step in the configuration. */
    next_step: string | null;
    type: "waitpoint";
    /** The waitpoint settings for the application configuration step. */
    waitpoint?: {
      /** The name of the waitpoint. */
      name: string;
    };
  } | null;
  /** The currency for the application. */
  currency: "gbp" | "usd" | "eur" | "sek";
  /** The customer emails for the tenancy. */
  customer_emails?: (string | null)[];
  /** The customers for the tenancy. */
  customers: ({
    id: string;
    email?: string | null;
    name?: string | null;
  })[];
  /** The identifier of the deal assignee for the application. */
  deal_assignee: string | null;
  /** The deposit amount for the application. */
  deposit_amount: number | null;
  /** The number of deposit payments collected for the application. */
  deposit_count?: number;
  /** The number of deposit payments required for the application. */
  deposit_total?: number;
  /** Whether the application has an owner. */
  has_owner: boolean;
  /** The holding fee amount for the application. */
  holding_fee_amount: number | null;
  /** The number of holding fee payments collected for the application. */
  holding_fee_count?: number;
  /** The number of holding fee payments required for the application. */
  holding_fee_total?: number;
  /** Whether move-in credits (holding fee and advance rent) are reserved for this application’s own invoices, rather than the next invoice for the customer. */
  restrict_credits_to_application: boolean;
  /** The end behavior for the application. */
  end_behavior: "roll" | "complete" | null;
  /** The end date of the application. */
  end_date: number | null;
  /** The from application for the application. */
  from_application: {
    /** The action of the application. */
    action: "revision";
    /** The identifier of the application. */
    application: string | null;
  } | null;
  /** The metadata for the application. */
  metadata?: Record<string, string> | null;
  /** The expected move in date for the application. */
  move_in_date: number | null;
  /** The expected move out date for the application. */
  move_out_date: number | null;
  /** Whether the application is open. */
  open: boolean;
  /** Manual overrides carried forward at the tenancy level, applied when generating documents such as the Form 4A rent increase notice. */
  overrides?: {
    /** Overrides applied when generating a rent increase notice (Form 4A). */
    rent_increase?: {
      /** Carried-forward override for the tenancy start date (Form 4A section 4.2). */
      tenancy_start_at?: number | null;
      /** Carried-forward override for the date of the first rent increase (Form 4A section 4.4). */
      first_increase_at?: number | null;
    } | null;
  } | null;
  /** The owner options for the application. */
  owner_options: {
    /** Whether to apply unit fees to the owner. */
    apply_unit_fees?: boolean;
    /** A custom tenant find or renewal fee amount, in the smallest currency unit, that overrides the unit fee when auto-applying owner fees. */
    custom_fee_amount?: number | null;
  } | null;
  /** The partial payment details for the application. */
  partial_payment: {
    /** The partial payment amount. */
    amount: number;
    /** The description of the partial payment. */
    description: string | null;
  } | null;
  /** The rent term for the application. */
  rent_term: string | null;
  /** The start date of the application. */
  start_date: number | null;
  /** The status of the application. */
  status: string;
  /** The steps of the application configuration. */
  steps?: {
    /** The identifier of the step. */
    id: string;
    /** The status of the step. */
    status: string;
    /** The type of the step. */
    type: string;
  }[];
  /** The subscription data for the application. */
  subscription_data: {
    /** A list of invoice items to add to invoices created by the subscription. */
    add_invoice_items?: ({
      /** The amount to be charged, represented as a whole integer if possible. */
      amount: number;
      /** Three-letter ISO currency code, in lowercase. Must be a supported currency. */
      currency: string;
      /** The description for the invoice item, to be displayed to the customer. */
      description: string;
      /** Set of key-value pairs that you can attach to an object. This can be useful for storing additional information about the object in a structured format. */
      metadata?: Record<string, string> | null;
      /** The ID of the price object. */
      price?: string;
      /** The tax percentage to use when calculating the tax amount. */
      tax_percent: number;
      /** The ID of the tax rate object. */
      tax_rate?: string;
      /** The invoice item transfer behavior. The default is automatic. */
      transfer_behavior: "automatic" | "owner" | "none";
      /** ID of the owner that will be the transfer destination. Only allowed when the invoice item transfer behavior is owner. */
      transfer_destination?: string;
      /** The type of the invoice item. */
      type: "charge" | "rent" | "product";
      /** The ID of the unit the invoice item is for. */
      unit?: string | null;
    })[] | null;
    /** The reference point that aligns future billing cycle dates. */
    billing_anchor?: number | null;
    /** Configuration for the billing anchor. */
    billing_anchor_config?: {
      /** The day of the month to anchor billing to. */
      day_of_month: number;
    } | null;
    /** The collection method for the subscription. */
    collection_method: "charge_automatically" | "send_invoice";
    /** The identifier of the coupon to apply to the subscription. The discount is included on the upcoming invoice. Pass `null` to remove the current discount. */
    coupon?: string | null;
    /** Custom fields attached to the subscription invoices. */
    custom_fields?: {
      /** The name of the custom field. */
      name: string;
      /** The value of the custom field. */
      value: string;
    }[];
    /** The number of days before the due date to attempt collection. */
    days_before_collection?: number;
    /** The number of days until the invoice is due. */
    days_until_due?: number | null;
    /** The end date of the subscription. */
    end_date?: number | null;
    /** Configuration to compute the end date of the subscription. */
    end_date_config?: {
      /** The day of the month for the end date. */
      day: number;
      /** The month for the end date. */
      month: number;
      /** The year for the end date. */
      year: number;
    } | null;
    /** Whether to create the first invoice immediately. */
    first_invoice_creation?: "immediately" | null;
    /** The number of intervals between each billing cycle. Null when the interval is custom or upfront, or when no count was stored. */
    interval_count?: number | null;
    /** The items for the subscription. Required when interval is not custom. */
    items?: ({
      /** The description of the subscription item. */
      description?: string;
      /** Set of key-value pairs to attach to the subscription item. */
      metadata?: Record<string, string> | null;
      /** The identifier of the price to use for the subscription item. */
      price?: string;
      /** The price data for the subscription item. */
      price_data: {
        /** The amount of the price. */
        amount: number;
        /** The currency of the price. */
        currency: "gbp" | "usd" | "eur" | "sek";
        /** The tax percentage to apply to the price. */
        tax_percent?: number;
      };
      /** Whether to create prorations when creating the subscription item. */
      proration_behavior?: "create_prorations" | "none";
      /** The schedule for the subscription item. */
      schedule?: {
        /** The amount for the scheduled change. */
        amount: number;
        /** The date the scheduled change takes effect. */
        effective_at?: number;
        /** Configuration to compute the effective date of the scheduled change. */
        effective_at_config?: {
          /** The day of the month the scheduled change takes effect. */
          day: number;
          /** The month the scheduled change takes effect. */
          month: number;
          /** The year the scheduled change takes effect. */
          year: number;
        };
      }[] | null;
      /** The identifier of the tax rate for the subscription item. */
      tax_rate?: string;
      /** The transfer behavior for the subscription item. */
      transfer_behavior?: "automatic" | "owner" | "none";
      /** The identifier of the connected account to transfer funds to. */
      transfer_destination?: string;
      /** The type of the subscription item. */
      type: "charge" | "rent" | "product";
      /** The identifier of the unit associated with the subscription item. */
      unit?: string | null;
    })[] | null;
    /** The phases of the subscription. Required when interval is custom. */
    phases?: ({
      /** The start date of the phase. */
      start_date: number;
      /** The items in the phase. */
      items: ({
        /** The description of the subscription item. */
        description?: string;
        /** Set of key-value pairs to attach to the subscription item. */
        metadata?: Record<string, string> | null;
        /** The identifier of the price to use for the subscription item. */
        price?: string;
        /** The price data for the subscription item. */
        price_data: {
          /** The amount of the price. */
          amount: number;
          /** The currency of the price. */
          currency: "gbp" | "usd" | "eur" | "sek";
          /** The tax percentage to apply to the price. */
          tax_percent?: number;
        };
        /** Whether to create prorations when creating the subscription item. */
        proration_behavior?: "create_prorations" | "none";
        /** The schedule for the subscription item. */
        schedule?: {
          /** The amount for the scheduled change. */
          amount: number;
          /** The date the scheduled change takes effect. */
          effective_at?: number;
          /** Configuration to compute the effective date of the scheduled change. */
          effective_at_config?: {
            /** The day of the month the scheduled change takes effect. */
            day: number;
            /** The month the scheduled change takes effect. */
            month: number;
            /** The year the scheduled change takes effect. */
            year: number;
          };
        }[] | null;
        /** The identifier of the tax rate for the subscription item. */
        tax_rate?: string;
        /** The transfer behavior for the subscription item. */
        transfer_behavior?: "automatic" | "owner" | "none";
        /** The identifier of the connected account to transfer funds to. */
        transfer_destination?: string;
        /** The type of the subscription item. */
        type: "charge" | "rent" | "product";
        /** The identifier of the unit associated with the subscription item. */
        unit?: string | null;
      })[];
    })[] | null;
    /** The start date of the subscription. */
    start_date?: number | null;
    /** Configuration to compute the start date of the subscription. */
    start_date_config?: {
      /** The day of the month for the start date. */
      day: number;
      /** The month for the start date. */
      month: number;
      /** The year for the start date. */
      year: number;
    } | null;
    /** The billing interval for the subscription. */
    interval: "month" | "week" | "custom" | "upfront";
  };
  /** The type of the application. */
  type: "active_tenancy" | "let_only" | "renewal" | "standard";
  /** The identifier of the unit for the application. */
  unit: string | Record<string, unknown>;
  /** A snapshot of the unit at the time of the application. */
  unit_snapshot: {
    /** The name of the unit. */
    name: string;
  };
  /** The number of applicants whose verification is waiting for the agent's manual review. */
  verification_sessions_requires_review_count?: number;
};

export type ApplicationConfiguration = {
  /** Unique identifier for the object. */
  id: string;
  /** Time at which the object was created. Measured in seconds since the Unix epoch. */
  created: number;
  /** The account that the object belongs to. Only returned if the request is made with a valid Yorlet-Context header. */
  account?: string;
  /** Only returned if the object has been deleted. */
  deleted?: boolean;
  object: "application_configuration";
  /** Whether the application configuration is active. */
  active: boolean;
  /** Whether the application configuration has been archived. Archived configurations are excluded from list responses unless `archived=true` is passed. */
  archived: boolean;
  /** The time at which the application configuration was archived. */
  archived_at?: number | null;
  /** The identifier of the initial step in the configuration. */
  initial_step: string;
  /** The name of the application configuration. */
  name: string;
  /** The steps of the application configuration. */
  steps: ({
    /** The unique identifier of the step. */
    id: string;
    /** The identifier of the next step in the configuration. */
    next_step: string | null;
    /** The type of the step. */
    type: "advance_rent";
  } | {
    /** The unique identifier of the step. */
    id: string;
    /** The identifier of the next step in the configuration. */
    next_step: string | null;
    /** The type of the step. */
    type: "checkout_session";
    /** Applicant-facing copy for the checkout step. Falls back to the default checkout wording when omitted. */
    checkout_session?: {
      /** Applicant-facing name for this step. Replaces "Checkout" in the application menu and step heading. For example, "Gym Membership". */
      name?: string;
      /** Applicant-facing sentence shown before the applicant leaves the application. Replaces "You will be taken to a secure page to complete your checkout, then brought back to this application." */
      message?: string;
    };
  } | {
    /** The unique identifier of the step. */
    id: string;
    /** The type of the step. */
    type: "completion";
    /** The completion settings for the step. */
    completion: {
      /** The completion behavior for the step. */
      behavior: "automatic" | "manual";
      /** The rent collection method for the tenancy. */
      collection_method?: "charge_automatically" | "send_invoice";
      /** The tenancy behaviour at end of term. */
      tenancy_behaviour?: "roll" | "complete";
      /** The credit note behaviour for tenancy revisions. */
      credit_note?: "none" | "out_of_band" | "customer_balance";
    };
  } | {
    /** The unique identifier of the step. */
    id: string;
    /** The identifier of the next step in the configuration. */
    next_step: string | null;
    /** The type of the step. */
    type: "contract";
    /** The contract settings for the application configuration step. */
    contract?: {
      /** The contract template IDs that can be used at this step. */
      contract_templates?: string[];
      /** Whether the owner signature is required when signing the contract. */
      owner_signature_required?: boolean;
      /** Whether to send an email notification to the owner when the contract has been signed. */
      send_owner_contract?: boolean;
      /** The break clause data. */
      break_clause?: {
        /** The break clause terms. */
        terms: string | null;
      };
    };
  } | {
    /** The unique identifier of the step. */
    id: string;
    /** The identifier of the next step in the configuration. */
    next_step: string | null;
    /** The type of the step. */
    type: "deposit";
  } | {
    /** The unique identifier of the step. */
    id: string;
    /** The identifier of the next step in the configuration. */
    next_step: string | null;
    /** The type of the step. */
    type: "holding_fee";
  } | {
    /** The unique identifier of the step. */
    id: string;
    /** The identifier of the next step in the configuration. */
    next_step: string | null;
    /** The type of the step. */
    type: "network_check";
  } | {
    /** The unique identifier of the step. */
    id: string;
    /** The identifier of the next step in the configuration. */
    next_step: string | null;
    /** The type of the step. */
    type: "partial_payment";
  } | {
    /** The unique identifier of the step. */
    id: string;
    /** The identifier of the next step in the configuration. */
    next_step: string | null;
    /** The type of the step. */
    type: "payment_method";
    /** The payment method settings for the application configuration step. */
    payment_method?: {
      /** The rent collection method for the tenancy. */
      collection_method?: "charge_automatically" | "send_invoice";
    };
  } | {
    /** The unique identifier of the step. */
    id: string;
    /** The identifier of the next step in the configuration. */
    next_step: string | null;
    /** The type of the step. */
    type: "pre_qualification";
  } | {
    /** The unique identifier of the step. */
    id: string;
    /** The identifier of the next step in the configuration. */
    next_step: string | null;
    type: "referencing";
    /** The referencing settings for the application configuration step. */
    referencing?: {
      /** The automatic reference settings. */
      automatic_reference?: {
        /** Whether the automatic reference is enabled. */
        enabled: boolean;
        /** The provider to use with automatic referencing. */
        provider: "advance_rent" | "canopy" | "homelet" | "let_alliance";
      };
    };
  } | {
    /** The unique identifier of the step. */
    id: string;
    /** The identifier of the next step in the configuration. */
    next_step: string | null;
    /** The type of the step. */
    type: "verification_session";
    /** Default verification types pre-filled for each applicant when an application is created from this configuration. */
    verification_session?: {
      /** The verification types to pre-fill for each applicant. */
      types: ("identity" | "right_to_rent")[];
    };
  } | {
    /** The unique identifier of the step. */
    id: string;
    /** The identifier of the next step in the configuration. */
    next_step: string | null;
    type: "waitpoint";
    /** The waitpoint settings for the application configuration step. */
    waitpoint?: {
      /** The name of the waitpoint. */
      name: string;
    };
  })[];
};

export type DepositCharge = {
  /** Unique identifier for the object. */
  id: string;
  /** Time at which the object was created. Measured in seconds since the Unix epoch. */
  created: number;
  /** The account that the object belongs to. Only returned if the request is made with a valid Yorlet-Context header. */
  account?: string;
  /** Only returned if the object has been deleted. */
  deleted?: boolean;
  object: "deposit_charge";
  /** Whether the deposit charge has been accepted by the customer. */
  accepted?: boolean;
  /** The time at which the deposit charge was accepted. */
  accepted_at: number | null;
  /** The amount of the deposit charge, in the smallest currency unit. */
  amount: number;
  /** Whether the deposit charge has been canceled. */
  canceled?: boolean;
  /** The time at which the deposit charge was canceled. */
  canceled_at: number | null;
  /** The three-letter ISO currency code of the deposit charge. */
  currency: string;
  /** The customer declaration captured when accepting the deposit charge. */
  customer_declaration: {
    /** The date of the customer declaration. */
    date: number;
    /** The IP address of the customer declaration. */
    ip: string;
  } | null;
  /** The ID of the deposit the charge is associated with. */
  deposit: string | null;
  /** An arbitrary description attached to the deposit charge. */
  description: string | null;
  /** The owner the funds from the deposit charge will be allocated to. */
  destination: string | Record<string, unknown> | null;
  /** Details of any dispute raised against the deposit charge. */
  dispute: {
    /** Comments explaining the reason for the dispute. */
    comments: string | null;
    /** The counter amount, in the smallest currency unit, the customer is willing to accept. */
    counter_amount: number;
  } | null;
  /** Whether the deposit charge has been disputed by the customer. */
  disputed?: boolean;
  /** The time at which the deposit charge was disputed. */
  disputed_at: number | null;
  /** Set of key-value pairs that you can attach to an object. This can be useful for storing additional information about the object in a structured format. */
  metadata?: Record<string, string> | null;
  /** The original amount of the deposit charge, in the smallest currency unit, before any adjustments. */
  original_amount?: number;
  /** The status of the deposit charge. */
  status: "pending" | "accepted" | "canceled" | "disputed" | null;
  /** The type of the deposit charge. */
  type: "arrears" | "charge" | "dilapidation" | "other" | null;
};

export type Deposit = {
  /** Unique identifier for the object. */
  id: string;
  /** Time at which the object was created. Measured in seconds since the Unix epoch. */
  created: number;
  /** The account that the object belongs to. Only returned if the request is made with a valid Yorlet-Context header. */
  account?: string;
  /** Only returned if the object has been deleted. */
  deleted?: boolean;
  object: "deposit";
  /** The amount of the deposit, in the smallest currency unit. */
  amount: number;
  /** Details of automatic deposit registration with a scheme provider. */
  automatic_deposit: {
    /** Whether automatic registration with a deposit scheme is enabled. */
    enabled: boolean;
    /** The last error returned by automatic scheme registration, if any. */
    last_error: {
      type: string;
      message: string;
    } | null;
    /** The latest status reported by the automatic deposit provider. */
    status: string | null;
  } | null;
  /** The amount of the deposit, in the smallest currency unit, that has been refunded to the customer. */
  amount_refunded?: number;
  /** The application the deposit is associated with. */
  application: string | Record<string, unknown>;
  /** The ID of the user the deposit is assigned to. */
  assignee: string | null;
  /** The certificate identifier for the deposit. */
  certificate: string | null;
  /** The ISO 3166-1 alpha-2 country code where the deposit is held. */
  country: string | null;
  /** The three-letter ISO currency code of the deposit. */
  currency: string;
  /** The customer the deposit is associated with. */
  customer: string | Record<string, unknown> | null;
  /** An arbitrary description attached to the deposit. */
  description: string | null;
  /** Whether the deposit is handled externally (e.g. by the landlord or a third party). */
  handled_externally?: boolean;
  /** Set of key-value pairs that you can attach to an object. This can be useful for storing additional information about the object in a structured format. */
  metadata?: Record<string, string> | null;
  /** Requirements outstanding to complete the deposit. */
  requirements: {
    /** Additional requirements that may be required to complete the deposit. */
    additional: string[];
    /** Requirements that are currently due to complete the deposit. */
    currently_due: string[];
    /** Minimum requirements that must be satisfied for the deposit. */
    minimum: string[];
  } | null;
  /** Whether the deposit must be transferred to a third-party scheme to be compliant. */
  requires_external_transfer?: boolean;
  /** Whether the deposit has been returned to the customer. */
  returned?: boolean;
  /** The time at which the deposit was returned to the customer. */
  returned_at: number | null;
  /** Details of the deposit scheme the deposit is registered with. */
  scheme: {
    /** The certificate identifier for the deposit scheme. */
    certificate: string | null;
    /** The provider of the deposit scheme. */
    provider: "dps" | "mydeposits" | "tds" | null;
    /** The deadline by which the deposit must be registered with the scheme. */
    registration_deadline: number | null;
    /** The registration number assigned by the deposit scheme. */
    registration_number: string | null;
    /** The type of deposit scheme. */
    type: "custodial" | "insured" | null;
  } | null;
  /** The status of the deposit. */
  status: "pending" | "active" | "disputed" | "pending_return" | "returned" | null;
  /** Whether the deposit has been transferred to the owner. */
  transferred?: boolean;
  /** The time at which the deposit was transferred to the owner. */
  transferred_at: number | null;
  /** The ID of the unit the deposit is associated with. */
  unit: string;
};

export type Guarantor = {
  /** Unique identifier for the object. */
  id: string;
  /** Time at which the object was created. Measured in seconds since the Unix epoch. */
  created: number;
  /** The account that the object belongs to. Only returned if the request is made with a valid Yorlet-Context header. */
  account?: string;
  /** Only returned if the object has been deleted. */
  deleted?: boolean;
  object: "guarantor";
  /** The guarantor address. */
  address: {
    line1?: string | null;
    line2?: string | null;
    city?: string | null;
    country?: string | null;
    postal_code?: string | null;
    state?: string | null;
  };
  /** The application associated with the guarantor. */
  application: string | Record<string, unknown> | null;
  /** The applicant status associated with the guarantor. */
  application_status: string | Record<string, unknown> | null;
  /** The guarantor business type. */
  business_type: "individual" | "company";
  /** Company details when business type is company. */
  company: {
    /** Legal name of the guarantor company. */
    name: string | null;
    /** The company's registration number. */
    number: string | null;
  } | null;
  /** The guarantor contract identifier. */
  contract: string | Record<string, unknown> | null;
  /** The guarantor email. */
  email: string | null;
  /** The guarantor first name. */
  first_name: string | null;
  /** The guarantor last name. */
  last_name: string | null;
  /** The guarantor full name. */
  name: string | null;
  /** The guarantor phone. */
  phone: string | null;
  /** The guarantor status. */
  status: string;
};

export type Reference = {
  /** Unique identifier for the object. */
  id: string;
  /** Time at which the object was created. Measured in seconds since the Unix epoch. */
  created: number;
  /** The account that the object belongs to. Only returned if the request is made with a valid Yorlet-Context header. */
  account?: string;
  /** Only returned if the object has been deleted. */
  deleted?: boolean;
  object: "reference";
  /** The identifier of the application for the reference. */
  application: string | Record<string, unknown> | null;
  /** Automatic reference settings for this reference. */
  automatic_reference: {
    /** Whether the automatic reference is enabled. */
    enabled: boolean;
    /** The last error for the automatic reference. */
    last_error: string | null;
    /** The provider outcome for the reference. */
    outcome: string | null;
    /** The provider specific data for the reference. */
    provider_data: {
      /** Advance Rent reference check data. */
      advance_rent: {
        /** Affordability assessment from Advance Rent. */
        affordability: {
          /** The affordability percentage assessed by Advance Rent. */
          percentage: number | null;
          /** The affordability status assessed by Advance Rent. */
          status: string | null;
        };
        /** The credit score returned by Advance Rent. */
        credit_score: number | null;
        /** Notes returned by Advance Rent during the reference check. */
        notes: {
          /** The time at which the note was created. */
          created: number;
          /** The content of the note. */
          message: string;
        }[] | null;
        /** The progress of the reference check, as a percentage. */
        progress: number | null;
        /** Whether the sanctions check passed. */
        sanctions_passed: boolean | null;
      };
      /** The provider this data is for. */
      type: "advance_rent";
    } | null;
    /** The provider to use with automatic referencing. */
    provider: "advance_rent" | "canopy" | "homelet" | "let_alliance" | null;
    /** The provider status for the reference. */
    status: string | null;
  } | null;
  /** The timestamp of the reference completion. */
  completed_at: number | null;
  /** The customer for the reference. */
  customer: string | Record<string, unknown> | null;
  /** The metadata for the reference. */
  metadata?: Record<string, string> | null;
  /** The outcome of the reference. */
  outcome: "accept" | "consider" | "high_risk" | null;
  /** The file of the completed reference PDF. */
  reference_pdf: string | null;
  /** The status of the reference. */
  status: "pending" | "processing" | "complete" | "canceled";
  /** The reference type. */
  type: "customer";
};

export type RenewalIntent = {
  /** Unique identifier for the object. */
  id: string;
  /** Time at which the object was created. Measured in seconds since the Unix epoch. */
  created: number;
  /** The account that the object belongs to. Only returned if the request is made with a valid Yorlet-Context header. */
  account?: string;
  /** Only returned if the object has been deleted. */
  deleted?: boolean;
  object: "renewal_intent";
  /** The new application created when this renewal is accepted. */
  application: Application | string | null | DeletedObject;
  /** The time at which the renewal intent was canceled. */
  canceled_at: number | null;
  /** The time at which the renewal intent was completed. */
  completed_at: number | null;
  /** The time at which the renewal intent is due to be actioned. */
  due_at?: number | null;
  /** Details when the renewal intent type is `no_renewal`. */
  no_renewal?: {
    /** The date the tenancy is expected to end. */
    end_date?: number | null;
    /** The reason the tenancy is not being renewed. */
    reason?: string | null;
    /** A free-form description of the reason for non-renewal. */
    reason_description?: string | null;
    /** A more specific reason for non-renewal. */
    sub_reason?: string | null;
  } | null;
  /** Details when the renewal intent type is `renewal`. */
  renewal?: {
    /** The end date for the renewed tenancy. */
    end_date?: number | null;
    /** The start date for the renewed tenancy. */
    start_date?: number | null;
  } | null;
  /** Details when the renewal intent type is `rent_increase`. */
  rent_increase?: {
    /** The current rent, in the smallest currency unit. */
    current_rent?: number | null;
    /** The proposed rent, in the smallest currency unit. */
    proposed_rent?: number | null;
    /** The time at which the rent increase notice was served. */
    notice_served_at?: number | null;
    /** The time at which the Form 4 rent increase notice was first issued (send initiated) to the tenant. */
    form_issued_at?: number | null;
    /** The ID of the file containing the rent increase notice. */
    notice_file?: string | null;
    /** The URL of the file containing the rent increase notice. */
    notice_file_url?: string | null;
    /** The effective date of the rent increase. */
    effective_date?: number | null;
    /** The tribunal reference number for the rent increase, if applicable. */
    tribunal_reference?: string | null;
    /** The rent agreed by the tribunal, in the smallest currency unit. */
    tribunal_outcome_rent?: number | null;
    /** The time at which the tribunal decided the rent increase. */
    tribunal_decided_at?: number | null;
    /** The time at which the rent increase was reversed. */
    reversed_at?: number | null;
    /** The time at which the rent review fee was charged to the landlord. */
    fee_charged_at?: number | null;
    /** Bills or charges included in the rent, shown in section 4.7 of the Form 4A rent increase notice. */
    charges?: {
      /** Council tax included in the rent. */
      council_tax?: {
        /** The existing charge per rent period, in the smallest currency unit. */
        existing?: number | null;
        /** The proposed new charge per rent period, in the smallest currency unit. */
        proposed?: number | null;
      };
      /** Water charges included in the rent. */
      water?: {
        /** The existing charge per rent period, in the smallest currency unit. */
        existing?: number | null;
        /** The proposed new charge per rent period, in the smallest currency unit. */
        proposed?: number | null;
      };
      /** Electricity, gas or other fuel charges included in the rent. */
      fuel?: {
        /** The existing charge per rent period, in the smallest currency unit. */
        existing?: number | null;
        /** The proposed new charge per rent period, in the smallest currency unit. */
        proposed?: number | null;
      };
      /** Communication services (e.g. broadband, TV) included in the rent. */
      communication_services?: {
        /** The existing charge per rent period, in the smallest currency unit. */
        existing?: number | null;
        /** The proposed new charge per rent period, in the smallest currency unit. */
        proposed?: number | null;
      };
      /** Fixed service charges included in the rent. */
      fixed_service_charges?: {
        /** The existing charge per rent period, in the smallest currency unit. */
        existing?: number | null;
        /** The proposed new charge per rent period, in the smallest currency unit. */
        proposed?: number | null;
      };
    } | null;
  } | null;
  /** Manual overrides for values that are otherwise derived from the system, used when generating documents such as the Form 4A rent increase notice. */
  overrides?: {
    /** Overrides applied when generating a rent increase notice (Form 4A). Omit to leave existing overrides unchanged; set an individual field to null to clear it. */
    rent_increase?: {
      /** Override for the tenancy start date (Form 4A section 4.2). */
      tenancy_start_at?: number | null;
      /** Override for the most recent rent increase date (Form 4A section 4.3). */
      last_increase_at?: number | null;
      /** Override for the date of the first rent increase (Form 4A section 4.4). */
      first_increase_at?: number | null;
    };
  } | null;
  /** The application the renewal intent is being created from. */
  source_application: Application | string | null | DeletedObject;
  /** The status of the renewal intent. */
  status: "accepted" | "canceled" | "challenged" | "complete" | "effective" | "leaving" | "notice_served" | "pending" | "renewing" | "tribunal_decided" | "withdrawn";
  /** The type of renewal intent. */
  type: "no_renewal" | "renewal" | "rent_increase" | null;
  /** The unit the renewal intent is associated with. */
  unit: string | Unit | null | DeletedObject;
};

export type Tenancy = {
  /** Unique identifier for the object. */
  id: string;
  /** Time at which the object was created. Measured in seconds since the Unix epoch. */
  created: number;
  /** The account that the object belongs to. Only returned if the request is made with a valid Yorlet-Context header. */
  account?: string;
  /** Only returned if the object has been deleted. */
  deleted?: boolean;
  object: "tenancy";
  /** The applicants (tenants) for the tenancy. Only returned when included. */
  applicants?: {
    /** Total number of items in the list. */
    count: number;
    /** Whether more items are available. */
    has_more: boolean;
    object: "list";
    data: ({
      /** Unique identifier for the object. */
      id: string;
      /** Time at which the object was created. Measured in seconds since the Unix epoch. */
      created: number;
      /** The account that the object belongs to. Only returned if the request is made with a valid Yorlet-Context header. */
      account?: string;
      /** Only returned if the object has been deleted. */
      deleted?: boolean;
      object: "application.applicant";
      /** The identifier of the application the applicant belongs to. */
      application: string;
      /** The advance rent details for the applicant. */
      advance_rent: {
        /** The advance rent amount for the applicant. */
        amount?: number;
        /** Whether the advance rent has been paid. */
        paid?: boolean;
        /** Whether the advance rent was paid off platform. */
        paid_off_platform?: boolean;
        /** The identifier of the advance rent transaction. */
        transaction?: string | null;
      };
      /** The currency for the applicant. */
      currency: "gbp" | "usd" | "eur" | "sek";
      /** The customer associated with the applicant. */
      customer: string | Record<string, unknown>;
      /** The deposit details for the applicant. */
      deposit: {
        /** The deposit amount for the applicant. */
        amount: number;
        /** Whether the deposit has been paid. */
        paid: boolean;
        /** Whether the deposit was paid off platform. */
        paid_off_platform: boolean;
        /** The identifier of the deposit transaction. */
        transaction: string | null;
      };
      /** The identifier of the guarantor for the applicant. */
      guarantor: string | null;
      /** The identifier of the guarantor contract for the applicant. */
      guarantor_contract: string | null;
      /** The holding fee details for the applicant. */
      holding_fee: {
        /** The holding fee amount for the applicant. */
        amount?: number;
        /** Whether the holding fee has been paid. */
        paid?: boolean;
        /** Whether the holding fee was paid off platform. */
        paid_off_platform?: boolean;
        /** The identifier of the holding fee transaction. */
        transaction?: string | null;
      };
      /** Whether the applicant is the lead tenant. */
      lead_tenant: boolean;
      /** The pets of the applicant. */
      pets?: ({
        /** The age of the pet. */
        age: number | null;
        /** The name of the pet. */
        name: string | null;
        /** The species of the pet. */
        type: "dog" | "cat" | "small_animal" | "bird" | "fish" | "other";
      })[];
      /** Whether the applicant is a permitted occupier. */
      permitted_occupier: boolean;
      /** The pre-qualification details for the applicant. */
      pre_qualification?: {
        /** The affordability details for the applicant. Null when the applicant is not employed. */
        affordability?: {
          /** The name of the company the applicant works for. */
          company_name?: string;
          /** The gross annual salary of the applicant. */
          gross_annual_salary?: number;
          /** The role of the applicant. */
          role?: string;
        } | null;
        /** The nationality of the applicant. */
        nationality?: string;
      };
      requirements: {
        /** Whether the applicant needs a guarantor. */
        guarantor: boolean;
      };
      /** The share of rent for the applicant. */
      share_of_rent: number;
      /** The status of the applicant. */
      status: string;
      /** The terms of service acceptance details for the applicant. */
      tos_acceptance: {
        /** The date the terms of service were accepted. */
        date: number | null;
        /** The IP address from which the terms of service were accepted. */
        ip: string | null;
      } | null;
      /** The checkout session created for the applicant by a `checkout_session` configuration step. */
      checkout_session: string | Record<string, unknown> | null;
      /** Whether the applicant is required to complete a checkout session. */
      checkout_session_required: boolean;
      /** The status of the applicant's checkout. `skipped` means dashboard staff skipped checkout for this applicant. Null when no checkout is required. */
      checkout_session_status: "pending" | "complete" | "skipped" | null;
      /** The verification session associated with the applicant. */
      verification_session: string | Record<string, unknown> | null;
      /** Whether the applicant is required to complete a verification session. */
      verification_session_required: boolean;
    })[];
  };
  /** ID of the user assigned to manage this tenancy. */
  assignee?: string | null;
  /** ID of the building where this tenancy is located. */
  building: string | Record<string, unknown> | null;
  /** Snapshot of building data at the time of tenancy creation. */
  building_snapshot: {
    name: string;
    single_unit: boolean;
  };
  /** Scheduled date for tenancy cancellation. Measured in seconds since the Unix epoch. */
  cancel_at: number | null;
  /** Reason code for tenancy cancellation. */
  cancel_reason?: string | null;
  /** Detailed description of why the tenancy was canceled. */
  cancel_reason_description?: string | null;
  /** Date and time when the tenancy was actually canceled. Measured in seconds since the Unix epoch. */
  canceled_at: number | null;
  /** Physical address specified in the tenancy contract. */
  contract_address?: string | null;
  /** Currency code for all monetary amounts in this tenancy. */
  currency?: "gbp" | "usd" | "eur" | "sek";
  /** The customer emails for the tenancy. */
  customer_emails?: (string | null)[];
  /** The customers for the tenancy. */
  customers: ({
    id: string;
    email?: string | null;
    name?: string | null;
  })[];
  /** Contractual end date of the tenancy period. Measured in seconds since the Unix epoch. */
  date_end: number | null;
  /** Contractual start date of the tenancy period. Measured in seconds since the Unix epoch. */
  date_start: number;
  /** Deposit information and amounts for the tenancy. */
  deposit?: {
    /** The total deposit amount for the tenancy. */
    deposit_total?: number | null;
    /** The deposit amount per applicant. */
    deposit_per_applicant?: number | null;
  } | null;
  /** The end behavior for the tenancy. */
  end_behavior?: "roll" | "complete" | null;
  /** Whether the unit associated with this tenancy has owners. */
  has_owner: boolean;
  /** Set of key-value pairs that you can attach to an object. This can be useful for storing additional information about the object in a structured format. */
  metadata?: Record<string, string> | null;
  /** The date the tenant is expected to move in. */
  move_in_date?: number | null;
  /** The date the tenant is expected to move out. */
  move_out_date?: number | null;
  /** ID of the renewal intent record if the tenancy has one. */
  renewal_intent?: string | null;
  /** The tenancy review details. */
  review?: {
    /** The identifier of the user assigned to the tenancy review. */
    assignee?: string | null;
    /** Whether to create a renewal intent automatically when the review is due. */
    create_renewal_intent?: boolean;
    /** The date and time the tenancy review is due. */
    due_at?: number | null;
    /** The notification channels to use for the tenancy review. */
    notification_channels?: ("dashboard" | "email")[];
  } | null;
  /** Current status of the tenancy. */
  status: "active" | "canceled" | "complete" | "pending";
  /** Subscription-related data for recurring tenancy payments. */
  subscription_data?: {
    billing_anchor?: number | null;
    collection_method?: "charge_automatically" | "send_invoice";
    interval?: "month" | "week" | "custom" | "upfront";
    interval_count?: number | null;
    items?: unknown[];
    phases?: unknown[];
  };
  /** Timezone used for tenancy dates. A scheduled or backdated end date is the calendar day of `cancel_at` in this timezone. */
  timezone: string;
  /** The type of the tenancy. */
  type: "active_tenancy" | "let_only" | "renewal" | "standard";
  /** ID of the specific unit within the building being rented. */
  unit: string | Record<string, unknown> | null;
  /** Snapshot of unit data at the time of tenancy creation. */
  unit_snapshot: {
    name: string;
  };
};

export type LoyaltyMessage = {
  /** Unique identifier for the object. */
  id: string;
  /** Time at which the object was created. Measured in seconds since the Unix epoch. */
  created: number;
  /** The account that the object belongs to. Only returned if the request is made with a valid Yorlet-Context header. */
  account?: string;
  /** Only returned if the object has been deleted. */
  deleted?: boolean;
  object: "loyalty.message";
  /** The body of the message shown to the recipient. */
  body: string;
  /** The category of the message. `null` when the message is not categorised. */
  category: "announcement" | "event" | "offer" | "alert" | null;
  /** The delivery channels used for the message. */
  channels: ("email" | "push")[];
  /** A summary of the OneMove push delivery attempts for the message. */
  delivery: {
    /** The number of push notifications that were sent to the push provider. */
    attempted: number;
    /** The number of push notifications the push provider accepted. */
    delivered: number;
    /** The number of push notifications the push provider rejected. */
    failed: number;
    /** The number of recipients that have read the message in the OneMove app. */
    read?: number;
    /** The number of recipients that were skipped because they do not use OneMove or have no notifications enabled. */
    skipped: number;
  };
  /** A summary of the email delivery attempts for the message. `null` when `email` was not one of the requested channels. */
  email_delivery: {
    /** The number of emails that were sent to the email provider. */
    attempted: number;
    /** The number of emails the email provider accepted. */
    delivered: number;
    /** The number of emails the email provider rejected. */
    failed: number;
    /** The number of recipients that were skipped because they do not have an email address. */
    skipped: number;
  } | null;
  /** The reason the message could not be delivered, if it failed. */
  failure_code: "no_email" | "no_onemove_user" | "no_device_tokens" | "send_error" | null;
  /** The recipient of the message. */
  recipient: {
    type: "building";
    /** The building ID */
    building: string;
  } | {
    type: "customer";
    /** The customer ID */
    customer: string;
  };
  /** The date and time the message was sent. */
  sent_at: number | null;
  /** The status of the message. */
  status: "failed" | "pending" | "sent";
  /** The title of the message shown to the recipient. */
  title: string;
};

export type LoyaltyProgram = {
  /** Unique identifier for the object. */
  id: string;
  /** Time at which the object was created. Measured in seconds since the Unix epoch. */
  created: number;
  /** The account that the object belongs to. Only returned if the request is made with a valid Yorlet-Context header. */
  account?: string;
  /** Only returned if the object has been deleted. */
  deleted?: boolean;
  object: "loyalty.program";
  /** Whether the program is archived. Archived programs are not visible to customers. */
  archived: boolean;
  /** When set and `enabled` is `true`, Yorlet grants this programme automatically. `null` means grants are manual, via a workflow, or via the API. */
  automatic_grant: {
    /** Whether Yorlet grants points for this programme automatically when the occasion happens. `false` is treated the same as omitting `automatic_grant`. */
    enabled: boolean;
    /** Months after the tenancy start date to grant points. Required when `enabled` is `true` and `type` is `tenure_milestone`. Not allowed on other types. */
    after_months?: number;
  } | null;
  /** The points budget for the loyalty program. */
  budget: {
    /** The maximum number of points that can be earned in the time window. */
    maximum_points: number | null;
    /** The time window for the budget. */
    time_window: "all_time" | "year" | "month" | "week" | "day";
  } | null;
  /** The description of the loyalty program. This will be displayed to customers. */
  description: string | null;
  /** Whether the program is discoverable by residents in the app. */
  discoverable: boolean;
  /** The date and time the program expires. */
  expires_at: number | null;
  /** The in_person object for the loyalty program. */
  in_person: {
    /** The URL for the in-person check-in page for the loyalty program. */
    url: string;
  } | null;
  /** The name of the loyalty program. Useful for organising your programmes. Not shown to customers. */
  name: string;
  /** The priority of for sorting loyalty programs. If not specified, it will be set to the default value of 50. The highest priority is 0 and the lowest is 100. */
  priority?: number;
  /** Restrictions on who can receive points. Set to "none" for no restrictions (any user in the OneMove network can receive points). Set to "residents" to only allow residents in your account to receive points. */
  recipient_restriction: "none" | "residents";
  /** The reward configuration for the loyalty program. */
  reward: {
    type: "points";
    /** The number of points to grant when the reward is earned. */
    points: number;
  } | {
    type: "earn_rate";
    /** The number of points earned per `currency_unit` of spend. */
    points_per_unit: number;
    /** The currency unit, in cents, used to calculate the earn rate. */
    currency_unit: number;
    /** The minimum spend, in cents, required to earn any points. */
    minimum_spend?: number;
    /** The maximum number of points that can be earned in a single transaction. */
    maximum_points_per_transaction?: number;
  };
  /** The statement descriptor that will appear on the customer's statement. */
  statement_descriptor: string | null;
  /** The status of the loyalty program. */
  status: "active" | "expired" | "consumed";
  /** The tier object for the loyalty program. */
  tier: string | Record<string, unknown> | null;
  /** The type of the loyalty program. */
  type: "rent_on_time" | "tenure_milestone" | "new_lease" | "renewal" | "move_in" | "referral" | "in_person" | "one_time" | "birthday" | "custom" | "onemove_payment";
};

export type Resident = {
  /** Unique identifier for the object. */
  id: string;
  /** Time at which the object was created. Measured in seconds since the Unix epoch. */
  created: number;
  /** The account that the object belongs to. Only returned if the request is made with a valid Yorlet-Context header. */
  account?: string;
  /** Only returned if the object has been deleted. */
  deleted?: boolean;
  object: "resident";
  /** The building the resident is associated with. */
  building: string | Record<string, unknown> | null;
  /** Whether the resident is linked to a OneMove account. `pending` means the OneMove user has been asked to confirm they live at the building, `rejected` means they declined, and `none` means no OneMove account matches the resident. */
  consumer_link: "none" | "pending" | "linked" | "rejected";
  /** The resident's email address. */
  email: string;
  /** The resident's full name. */
  name: string | null;
  /** How the resident was added. `tenancy` residents come from an active tenancy and are linked automatically, `manual` residents must be confirmed by the OneMove user. */
  source: "manual" | "tenancy";
  /** The loyalty tier the resident is assigned to. */
  tier: string | Record<string, unknown> | null;
  /** The status of the resident's membership. */
  status: "active" | "inactive";
};

export type LoyaltyTier = {
  /** Unique identifier for the object. */
  id: string;
  /** Time at which the object was created. Measured in seconds since the Unix epoch. */
  created: number;
  /** The account that the object belongs to. Only returned if the request is made with a valid Yorlet-Context header. */
  account?: string;
  /** Only returned if the object has been deleted. */
  deleted?: boolean;
  object: "loyalty.tier";
  /** The display name of the loyalty tier. */
  display_name: string;
};

export type MaintenanceIssue = {
  /** Unique identifier for the object. */
  id: string;
  /** Time at which the object was created. Measured in seconds since the Unix epoch. */
  created: number;
  /** The account that the object belongs to. Only returned if the request is made with a valid Yorlet-Context header. */
  account?: string;
  /** Only returned if the object has been deleted. */
  deleted?: boolean;
  object: "maintenance.issue";
  /** How to get into the property for the visit, for example where the key safe is or which buzzer to use. Supplied by the customer when they raise the issue. */
  access_instructions: string | null;
  /** The application the issue is associated with. */
  application: string | Record<string, unknown> | null;
  /** The user the issue is assigned to. */
  assignee: string | Record<string, unknown> | null;
  /** When the customer is available for a visit. `null` when availability has not been set. */
  availability: {
    /** Days of the week the customer is available, where 0 is Sunday and 6 is Saturday. */
    days_available: number[] | null;
    /** Whether the customer is available every day. */
    every_day: boolean;
    /** Time slots, keyed by day of week, when the customer is available. */
    time_slots: Record<string, {
      /** The end time of the slot. */
      end_time: string;
      /** The start time of the slot. */
      start_time: string;
    }[]> | null;
  } | null;
  /** Whether the customer's presence is requested during the maintenance visit. */
  customer_presence_requested: boolean;
  /** Whether the issue was raised by a customer. */
  customer_request: boolean;
  /** A description of the maintenance issue. */
  description: string | null;
  /** The time at which the issue was first responded to, which stops the response clock. */
  first_responded_at: number | null;
  /** Whether the issue is in a communal area. */
  is_communal: boolean;
  /** The high-level category of the issue. */
  issue_category: "air_conditioning" | "appliance" | "electricity" | "exterior" | "heating_system" | "housekeeping" | "housing" | "locksmith" | "other" | "painting" | "pest_control" | "plumbing" | null;
  /** A more specific sub-category for the issue. */
  issue_sub_category: string | null;
  /** The time of the most recent message from the tenant. `null` when the tenant has not written. */
  last_customer_message_at?: number | null;
  /** Metadata for the maintenance issue. */
  metadata?: Record<string, string> | null;
  /** The name of the maintenance issue. */
  name: string | null;
  /** Hold details for the issue, which pause its SLA clock and exclude it from performance metrics. `null` when the issue is not on hold. */
  on_hold: {
    /** The time at which the issue was put on hold. */
    at: number | null;
    /** Why the issue is on hold, for example waiting on parts or a contractor. */
    reason: string | null;
  } | null;
  /** IDs of files used as photos for the issue. */
  photos: string[];
  /** The priority of the issue, where higher numbers indicate higher priority. */
  priority: number;
  /** Whether the issue has been resolved. */
  resolved: boolean;
  /** The time at which the issue was resolved. */
  resolved_at: number | null;
  /** The issue standing against its response and resolution targets. `null` when no targets applied when it was raised. */
  sla: {
    /** How long the issue has spent on hold in total, which is excluded from its SLA clock. */
    paused_seconds: number;
    /** The time by which the issue should be resolved, from the targets configured for the account. */
    resolution_due_at: number | null;
    /** The time by which the issue should be responded to, from the targets configured for the account. */
    response_due_at: number | null;
    /** The SLA state of the issue, derived from its targets. */
    status: "at_risk" | "breached" | "met" | "on_hold" | "on_track";
  } | null;
  /** The status of the maintenance issue. */
  status: "in_progress" | "open" | "resolved";
  /** Triage configuration for the issue. `null` when triage is not enabled. */
  triage: {
    /** Whether triage is enabled for the issue. */
    enabled: boolean;
    /** The session used to complete triage in the portal. */
    portal_completion_session: string | null;
    /** Whether the triage step has been resolved. */
    resolved: boolean | null;
  } | null;
  /** The type of the maintenance issue. */
  type: "customer_request" | "internal" | "planned";
  /** Whether the current team member has a tenant chat message they have not read. Always `false` for a tenant. */
  unread_messages?: boolean;
  /** The unit the issue is associated with. */
  unit: string | Record<string, unknown> | null;
  /** IDs of files used as videos for the issue. */
  videos?: string[];
};

export type MaintenanceJob = {
  /** Unique identifier for the object. */
  id: string;
  /** Time at which the object was created. Measured in seconds since the Unix epoch. */
  created: number;
  /** The account that the object belongs to. Only returned if the request is made with a valid Yorlet-Context header. */
  account?: string;
  /** Only returned if the object has been deleted. */
  deleted?: boolean;
  object: "maintenance.job";
  /** The quote that was approved for the job, if the job was costed by quoting. */
  approved_quote: string | Record<string, unknown> | null;
  /** The user responsible for the job. */
  assignee: string | Record<string, unknown> | null;
  /** Who is charged when the job is completed: the landlord via an account collection, or the tenant via an invoice or deposit charge. */
  billed_to: "landlord" | "tenant";
  /** The money moved when the job was completed. Empty until then. */
  billing: {
    /** IDs of the account collections created when the job was completed, one per billed owner. */
    account_collections: string[];
    /** The invoice created when the tenant was billed, if the job was billed by invoice. */
    tenant_invoice: string | null;
    /** The deposit charge created when the tenant was billed from their deposit. */
    tenant_deposit_charge: string | null;
  };
  /** The time at which the job was canceled. */
  canceled_at: number | null;
  /** Why the job was canceled. */
  cancellation_reason: string | null;
  /** The time at which the job was completed. */
  completed_at: number | null;
  /** What was done, recorded when the job was completed. */
  completion_notes: string | null;
  /** What the job will cost, from the approved quote or entered directly for work done in house. `null` until the job has been costed. */
  cost: {
    /** The cost of the job, in the smallest currency unit. */
    amount: number;
    /** Three-letter ISO currency code, in lowercase. Must be a supported currency. */
    currency: "gbp" | "usd" | "eur" | "sek";
  } | null;
  /** A description of the work to be done. */
  description: string | null;
  /** Whether the work is being done in house rather than by an external supplier. */
  in_house: boolean;
  /** IDs of files uploaded as invoices for the job. */
  invoices: string[];
  /** The maintenance issue the job belongs to. */
  issue: string | Record<string, unknown>;
  /** Where the job stands with the landlord whose property it is. */
  landlord_approval: {
    /** How the decision was recorded: `link` when the landlord used the link in their email, `agent` when a member of the team recorded it on their behalf. */
    method: "link" | "agent" | null;
    /** Anything the landlord said alongside their decision, or the reason an agent recorded on their behalf. */
    note: string | null;
    /** The owner whose approval was sought. */
    owner: string | Record<string, unknown> | null;
    /** The time at which the decision was recorded. */
    recorded_at: number | null;
    /** The user who recorded the decision, when an agent recorded it on the landlord’s behalf. */
    recorded_by: string | Record<string, unknown> | null;
    /** The time at which approval was requested from the landlord. */
    requested_at: number | null;
    /** Where the job stands with the landlord. */
    status: "not_required" | "pending" | "approved" | "rejected";
    /** The unit’s spend threshold at the time approval was requested, in the smallest currency unit. Kept so the decision can still be read against the rule that triggered it. */
    threshold_amount: number | null;
    /** The cost the landlord approved, in the smallest currency unit. A higher finish over the threshold has to be asked again. `null` on decisions recorded before this was snapshotted. */
    amount: number | null;
  };
  /** The name of the job. */
  name: string;
  /** When the visit is expected to finish. */
  scheduled_end_at: number | null;
  /** When the visit is expected to start. */
  scheduled_start_at: number | null;
  /** The time at which work started. */
  started_at: number | null;
  /** The status of the job. */
  status: "draft" | "quoting" | "approved" | "scheduled" | "in_progress" | "completed" | "canceled";
  /** The supplier carrying out the work. */
  supplier: string | Record<string, unknown> | null;
  /** The unit the work is at, taken from the issue. */
  unit: string | Record<string, unknown> | null;
};

export type MaintenanceMessage = {
  /** Unique identifier for the object. */
  id: string;
  /** Time at which the object was created. Measured in seconds since the Unix epoch. */
  created: number;
  /** The account that the object belongs to. Only returned if the request is made with a valid Yorlet-Context header. */
  account?: string;
  /** Only returned if the object has been deleted. */
  deleted?: boolean;
  object: "maintenance.message";
  /** The member of the team who sent the message. `null` on a message from the tenant. */
  created_by: {
    /** Unique identifier for the object. */
    id: string;
    /** Time at which the object was created. Measured in seconds since the Unix epoch. */
    created: number;
    /** The account that the object belongs to. Only returned if the request is made with a valid Yorlet-Context header. */
    account?: string;
    /** Only returned if the object has been deleted. */
    deleted?: boolean;
    object: "user";
    email: string;
    name: string | null;
  } | null;
  /** The tenant who sent the message. `null` on a message from the team. */
  customer: string | Record<string, unknown> | null;
  /** The maintenance issue the message belongs to. */
  issue: string | Record<string, unknown>;
  /** Which side of the conversation the message came from. */
  sender: "team" | "tenant";
  /** The text content of the message. */
  text: string;
};

export type MaintenanceQuote = {
  /** Unique identifier for the object. */
  id: string;
  /** Time at which the object was created. Measured in seconds since the Unix epoch. */
  created: number;
  /** The account that the object belongs to. Only returned if the request is made with a valid Yorlet-Context header. */
  account?: string;
  /** Only returned if the object has been deleted. */
  deleted?: boolean;
  object: "maintenance.quote";
  /** The quoted amount, in the smallest currency unit. `null` until the supplier has submitted a price. */
  amount: number | null;
  /** The time at which the quote was approved. */
  approved_at: number | null;
  /** The user who approved the quote. */
  approved_by: string | Record<string, unknown> | null;
  /** Three-letter ISO currency code, in lowercase. Must be a supported currency. */
  currency: "gbp" | "usd" | "eur" | "sek";
  /** What the supplier is quoting for, or any caveats they attached to the price. */
  description: string | null;
  /** The time after which the quoted price no longer stands. */
  expires_at: number | null;
  /** IDs of files attached to the quote, such as the supplier’s own quote document. */
  files: string[];
  /** The maintenance issue the quote’s job belongs to. */
  issue: string | Record<string, unknown>;
  /** The job the quote is for. */
  job: string | Record<string, unknown>;
  /** The time at which the quote was rejected. */
  rejected_at: number | null;
  /** Why the quote was rejected. */
  rejection_reason: string | null;
  /** The time at which the quote was requested from the supplier. */
  requested_at: number | null;
  /** The status of the quote. */
  status: "draft" | "requested" | "submitted" | "approved" | "rejected" | "canceled";
  /** The time at which the supplier last submitted a price. */
  submitted_at: number | null;
  /** The supplier the quote is from. */
  supplier: string | Record<string, unknown>;
};

export type AccountCollectionSubscription = {
  /** Unique identifier for the object. */
  id: string;
  /** Time at which the object was created. Measured in seconds since the Unix epoch. */
  created: number;
  /** The account that the object belongs to. Only returned if the request is made with a valid Yorlet-Context header. */
  account?: string;
  /** Only returned if the object has been deleted. */
  deleted?: boolean;
  object: "account_collection_subscription";
  /** The data used to create account collections on each billing cycle. */
  account_collection_data: {
    /** A positive integer representing the amount of the account collection, in the smallest currency unit. */
    amount: number;
    /** Three-letter ISO currency code, in lowercase. Must be a supported currency. */
    currency: "gbp" | "usd" | "eur" | "sek";
    /** An arbitrary string attached to the object. Often useful for displaying to users. */
    description: string;
    /** The ID of the destination owner the collected funds are sent to. */
    destination?: string;
    /** Details about the expense being collected. Required when `type` is `expense`. */
    expense?: {
      /** The category code for the expense. */
      code: "compliance" | "council_tax" | "ground_rent" | "insurance" | "maintenance" | "utilities" | "other";
      /** Further description of the expense. */
      description?: string;
    };
    /** Details about the fee being collected. Required when `type` is `fee`. */
    fee?: {
      /** The category code for the fee. */
      code: "management_fee" | "tenant_find_fee" | "renewal_fee" | "rent_review_fee";
      /** The discount applied to the fee. */
      discount?: {
        /** The timestamp at which the fee discount ends. */
        end?: number | null;
        /** The percentage discount applied to the fee. */
        percent_off: number;
      } | null;
    };
    /** How the tax is computed in relation to the amount. */
    tax_behavior?: "exclusive" | "inclusive";
    /** The tax percentage to apply to the account collection. */
    tax_percent?: number;
    /** The type of the account collection. */
    type: "expense" | "fee" | "service_charge" | "non_resident_tax";
    /** The ID of the unit the account collection is for. */
    unit?: string;
    /** The workspace the resulting collection should belong to. */
    workspace?: string;
  };
  /** The total number of billing cycles the subscription runs for. Use 0 for unlimited. */
  billing_cycles: number;
  /** The number of billing cycles that have been processed. */
  billing_cycles_count?: number;
  /** The billing interval for the subscription. */
  interval: "month" | "week";
  /** The number of intervals between each billing cycle. */
  interval_count: number;
  /** The most recent error encountered when generating an account collection. */
  last_account_collection_error: {
    /** The message of the last account collection error. */
    message: string;
    /** The type of the last account collection error. */
    type: string;
  } | null;
  /** Set of key-value pairs that you can attach to an object. This can be useful for storing additional information about the object in a structured format. */
  metadata?: Record<string, string> | null;
  /** The next date an account collection will be generated. */
  next_collection_date: number | null;
  /** The end of the next billing period. */
  next_period_end: number | null;
  /** The start of the next billing period. */
  next_period_start: number | null;
  /** The owner the subscription is for. */
  owner: string | Owner | DeletedObject;
  /** The start date of the subscription. */
  start_date: number | null;
  /** The current status of the subscription. */
  status: "active" | "canceled" | "complete" | "scheduled";
  /** The timezone used to compute billing cycles. */
  timezone: string | null;
};

export type AccountCollection = {
  /** Unique identifier for the object. */
  id: string;
  /** Time at which the object was created. Measured in seconds since the Unix epoch. */
  created: number;
  /** The account that the object belongs to. Only returned if the request is made with a valid Yorlet-Context header. */
  account?: string;
  /** Only returned if the object has been deleted. */
  deleted?: boolean;
  object: "account_collection";
  /** The subscription that this account collection was generated from, if any. */
  account_collection_subscription: string | Record<string, unknown> | null;
  /** The amount of the account collection, in the smallest currency unit. */
  amount: number;
  /** The amount that has been refunded for this account collection. */
  amount_refunded?: number;
  /** The time at which the account collection was approved. */
  approved_at: number | null;
  /** Whether the account collection is automatically progressed through its lifecycle. */
  auto_advance?: boolean;
  /** The building the account collection is for. */
  building: string | null;
  /** The time at which the account collection was canceled. */
  canceled_at: number | null;
  /** Three-letter ISO currency code, in lowercase. Must be a supported currency. */
  currency: "gbp" | "usd" | "eur" | "sek";
  /** An arbitrary string attached to the object. Often useful for displaying to users. */
  description: string | null;
  /** The owner the collected funds are sent to. */
  destination: string | Owner | null | DeletedObject;
  /** The owner payment created for the destination owner, if any. */
  destination_owner_payment: string | Record<string, unknown> | null;
  /** The platform fee applied to the destination payment, in the smallest currency unit. */
  destination_platform_fee?: number;
  /** The owner payment that records the destination platform fee, if any. */
  destination_platform_fee_owner_payment: string | Record<string, unknown> | null;
  /** Documents attached to the account collection. */
  documents: {
    /** The ID of the invoice document file attached to the collection. */
    invoice_file: string | null;
  } | null;
  /** Details about the expense being collected. Present when `type` is `expense`. */
  expense?: {
    /** The expense code for the account collection. */
    code: string | null;
  } | null;
  /** Details about the fee being collected. Present when `type` is `fee`. */
  fee?: {
    /** The fee code for the account collection. */
    code: string | null;
    /** The discount applied to the fee. */
    discount: {
      /** The timestamp at which the fee discount ends. */
      end: number | null;
      /** The percentage discount applied to the fee. */
      percent_off: number;
    } | null;
  } | null;
  /** Set of key-value pairs that you can attach to an object. This can be useful for storing additional information about the object in a structured format. */
  metadata?: Record<string, string> | null;
  /** A unique, identifying string for the account collection. */
  number: string | null;
  /** The owner the account collection is collected from. */
  owner: string | Owner | DeletedObject;
  /** The owner balance transaction that records the impact of this collection. */
  owner_balance_transaction: null | string | OwnerBalanceTransaction | DeletedObject;
  /** The owner payment that records the collection of these funds. */
  owner_payment: string | Record<string, unknown> | null;
  /** The time at which the account collection was paid. */
  paid_at: number | null;
  /** The period this account collection covers. */
  period: {
    /** The end of the period this collection covers. */
    end: number | null;
    /** The start of the period this collection covers. */
    start: number | null;
  } | null;
  /** External references for this account collection. */
  references: {
    /** External invoice number to reference for this collection. */
    invoice_number: string | null;
    /** External purchase order number to reference for this collection. */
    po_number: string | null;
  } | null;
  /** Whether the account collection has been refunded. */
  refunded?: boolean;
  /** The reporting type used to categorize this collection. */
  reporting_type: string | null;
  /** The current status of the account collection. */
  status: "pending" | "applied" | "paid" | "canceled";
  /** The subtotal of the account collection before tax. */
  subtotal?: number;
  /** The amount of tax on the account collection. */
  tax?: number;
  /** How the tax is computed in relation to the amount. */
  tax_behavior?: "exclusive" | "inclusive";
  /** The tax percentage applied to the account collection. */
  tax_percent?: number;
  /** The amount of tax that has been refunded. */
  tax_refunded?: number;
  /** The total of the account collection including tax. */
  total?: number;
  /** The type of the account collection. */
  type: "expense" | "fee" | "service_charge" | "non_resident_tax";
  /** The ID of the unit the account collection is for. */
  unit: string | null;
};

export type OwnerBalanceTransaction = {
  /** Unique identifier for the object. */
  id: string;
  /** Time at which the object was created. Measured in seconds since the Unix epoch. */
  created: number;
  /** The account that the object belongs to. Only returned if the request is made with a valid Yorlet-Context header. */
  account?: string;
  /** Only returned if the object has been deleted. */
  deleted?: boolean;
  object: "owner_balance_transaction";
  /** The amount of the owner balance transaction, in the smallest currency unit. */
  amount: number;
  /** The date the transaction becomes available in the owner balance. */
  available_on: number | null;
  /** The type of balance this transaction affects. */
  balance_type: string | null;
  /** The ID of the building the transaction is associated with. */
  building: string | null;
  /** Whether this transaction was created automatically from an owner payout. */
  created_from_owner_payout?: boolean;
  /** Three-letter ISO currency code, in lowercase. Must be a supported currency. */
  currency: "gbp" | "usd" | "eur" | "sek";
  /** An arbitrary string attached to the object. Often useful for displaying to users. */
  description: string | null;
  /** Set of key-value pairs that you can attach to an object. This can be useful for storing additional information about the object in a structured format. */
  metadata?: Record<string, string> | null;
  /** The net amount of the transaction after taxes. */
  net: number | null;
  /** The owner the transaction is for. */
  owner: string | Owner | null | DeletedObject;
  /** The owner payout this transaction belongs to, if any. */
  owner_payout: string | Record<string, unknown> | null;
  /** The owner payout this transaction was reconciled against, if any. */
  reconciled_owner_payout: string | Record<string, unknown> | null;
  /** The time at which the reconciled payout was paid. */
  reconciled_owner_payout_paid_at: number | null;
  /** The reporting subtype used to categorize this transaction. */
  reporting_subtype: string | null;
  /** The reporting type used to categorize this transaction. */
  reporting_type: string | null;
  /** The source object the transaction is associated with. */
  source: string | Record<string, unknown> | null;
  /** The type of source object the transaction is associated with. */
  source_object: string | null;
  /** The amount of tax on the transaction. */
  tax?: number;
  /** The tax percentage applied to the transaction. */
  tax_percent?: number;
  /** The type of the owner balance transaction. */
  type: string;
  /** The ID of the unit the transaction is associated with. */
  unit: string | null;
  /** Whether this transaction is visible in the owner portal. */
  visible_to_owner?: boolean;
  /** The workspace the transaction belongs to. */
  workspace: string | null;
};

export type OwnerPayment = {
  /** Unique identifier for the object. */
  id: string;
  /** Time at which the object was created. Measured in seconds since the Unix epoch. */
  created: number;
  /** The account that the object belongs to. Only returned if the request is made with a valid Yorlet-Context header. */
  account?: string;
  /** Only returned if the object has been deleted. */
  deleted?: boolean;
  object: "owner_payment";
  /** The account collection associated with this owner payment, if any. */
  account_collection: string | Record<string, unknown> | null;
  /** The amount of the owner payment, in the smallest currency unit. */
  amount: number;
  /** The amount that has been refunded for this payment. */
  amount_refunded?: number;
  /** Whether the owner payment is automatically progressed through its lifecycle. */
  auto_advance?: boolean;
  /** The ID of the building the payment is associated with. */
  building: string | null;
  /** Three-letter ISO currency code, in lowercase. Must be a supported currency. */
  currency: "gbp" | "usd" | "eur" | "sek";
  /** An arbitrary string attached to the object. Often useful for displaying to users. */
  description: string | null;
  /** Set of key-value pairs that you can attach to an object. This can be useful for storing additional information about the object in a structured format. */
  metadata?: Record<string, string> | null;
  /** The owner the payment is for. */
  owner: string | Owner | DeletedObject;
  /** The owner balance transaction that records the impact of this payment. */
  owner_balance_transaction: null | string | OwnerBalanceTransaction | DeletedObject;
  /** The period this owner payment covers. */
  period: {
    /** The end of the period the payment covers. */
    end: number | null;
    /** The start of the period the payment covers. */
    start: number | null;
  } | null;
  /** Whether the owner payment has been refunded. */
  refunded?: boolean;
  /** The reporting type used to categorize this payment. */
  reporting_type: string | null;
  /** The source account collection for this owner payment. */
  source_account_collection: string | Record<string, unknown> | null;
  /** The source invoice for this owner payment. */
  source_invoice: string | Record<string, unknown> | null;
  /** The source invoice item for this owner payment. */
  source_invoice_item: string | Record<string, unknown> | null;
  /** The source transaction for this owner payment. */
  source_transaction: string | Record<string, unknown> | null;
  /** The source transfer for this owner payment. */
  source_transfer: string | Record<string, unknown> | null;
  /** The current status of the owner payment. */
  status: "succeeded" | "failed";
  /** Tax reporting information for the payment. */
  tax_reporting: {
    /** The amount of tax for reporting purposes. */
    tax?: number;
    /** The tax percentage for reporting purposes. */
    tax_percent?: number;
  } | null;
  /** The ID of the unit the payment is associated with. */
  unit: string | null;
};

export type OwnerPayout = {
  /** Unique identifier for the object. */
  id: string;
  /** Time at which the object was created. Measured in seconds since the Unix epoch. */
  created: number;
  /** The account that the object belongs to. Only returned if the request is made with a valid Yorlet-Context header. */
  account?: string;
  /** Only returned if the object has been deleted. */
  deleted?: boolean;
  object: "owner_payout";
  /** The payout amount, in the smallest currency unit. */
  amount: number;
  /** The time at which the payout was approved. */
  approved_at: number | null;
  /** The time at which the payout was canceled. */
  canceled_at: number | null;
  /** The client secret used to authorize the payout from the client side. */
  client_secret: string | null;
  /** Three-letter ISO currency code, in lowercase. Must be a supported currency. */
  currency: "gbp" | "usd" | "eur" | "sek";
  /** An arbitrary string attached to the object. Often useful for displaying to users. */
  description: string | null;
  /** The external account the payout was sent to. */
  destination: string | Record<string, unknown> | null;
  /** The time at which the payout failed. */
  failed_at: number | null;
  /** Error code explaining the reason for payout failure if available. */
  failure_code: string | null;
  /** Message to user further explaining the reason for payout failure if available. */
  failure_message: string | null;
  /** The owner balance transaction that records the payout failure. */
  failure_owner_balance_transaction: string | null;
  /** The URL of the hosted page for paying out this payout. */
  hosted_payment_url: string | null;
  /** The most recent approval error for the payout, if any. */
  last_approval_error: {
    /** The message of the approval error. */
    message: string;
    /** The type of the approval error. */
    type: string;
  } | null;
  /** The most recent outbound payment error for the payout, if any. */
  last_outbound_payment_error: {
    /** The message of the outbound payment error. */
    message: string;
    /** The type of the outbound payment error. */
    type: string;
  } | null;
  /** Set of key-value pairs that you can attach to an object. This can be useful for storing additional information about the object in a structured format. */
  metadata?: Record<string, string> | null;
  /** The method used to issue this payout. */
  method: "automatic" | "manual" | null;
  /** The net amount, in the smallest currency unit, after any fees or deductions. */
  net: number;
  /** A unique, identifying string that appears on emails sent for the payout. */
  number: string | null;
  /** The owner the payout is for. */
  owner: string | Record<string, unknown>;
  /** The owner balance transaction that describes the impact of this payout on the owner balance. */
  owner_balance_transaction: string | Record<string, unknown> | null;
  /** Non-resident tax information applied to the owner's payout. */
  owner_non_resident_tax: {
    /** The amount of non-resident tax deducted, in the smallest currency unit. */
    deduction: number;
    /** Details about the non-resident tax applied to this payout. */
    details: {
      /** The non-resident tax certificate identifier. */
      certificate?: string | null;
      /** The date the non-resident tax certificate was issued. */
      certificate_date?: number | null;
      /** Two-letter ISO code representing the country of tax residency. */
      country: string | null;
      /** The non-resident tax status applied to the payout. */
      status: "exempt" | "resident" | "taxable" | null;
    } | null;
    /** The taxable amount, in the smallest currency unit. */
    taxable_amount: number | null;
  } | null;
  /** Two-letter ISO code representing the owner's tax residency country. */
  owner_tax_residency: string | null;
  /** The time at which the payout was paid. */
  paid_at: number | null;
  /** The ID of the payment run the payout was included in. */
  payment_run: string | null;
  /** The period this payout covers. */
  period: {
    /** The total adjustment amount applied to the period. */
    adjustment_amount: number | null;
    /** A list of adjustments explaining how the period amount was computed. */
    adjustment_explanations: {
      /** The identifier of the adjustment. */
      id: string;
      /** The amount of the adjustment, in the smallest currency unit. */
      adjustment_amount: number;
      /** The amount before the adjustment. */
      amount: number;
      /** The daily rate used to compute the adjustment. */
      daily_rate: number;
      /** The number of days the adjustment covers. */
      days: number;
      /** A description of the adjustment. */
      description: string;
      /** The original amount before the adjustment was applied. */
      original_amount: number;
      /** A breakdown of the adjustment across sub-periods. */
      period_breakdown: {
        /** The number of days covered by this breakdown segment. */
        days: number;
        /** The start date of the breakdown segment. */
        period_start: number;
        /** The end date of the breakdown segment. */
        period_end: number;
        /** The prorated amount for this segment. */
        prorated_amount: number;
      }[];
      /** The end of the period the adjustment covers. */
      period_end: number;
      /** The start of the period the adjustment covers. */
      period_start: number;
      /** The total number of days across the full period. */
      total_days: number;
    }[] | null;
    /** The end of the period covered by the payout. */
    end: number | null;
    /** The start of the period covered by the payout. */
    start: number | null;
  } | null;
  /** Radar-related information for this payout. */
  radar: {
    /** Whether radar fees should be excluded from this payout. */
    no_fees: boolean;
  } | null;
  /** The statement descriptor that will appear on the recipient bank statement. */
  statement_descriptor: string | null;
  /** The current status of the payout. */
  status: "draft" | "pending" | "in_transit" | "requires_payment" | "paid" | "failed" | "canceled";
  /** The transaction used to settle the payout. */
  transaction: string | Record<string, unknown> | null;
  /** The type of owner the payout is for. */
  type: "landlord" | "leaseholder" | "supplier" | "platform" | "owner" | null;
  /** The unit this payout is associated with, if any. */
  unit: string | null;
};

export type Owner = {
  /** Unique identifier for the object. */
  id: string;
  /** Time at which the object was created. Measured in seconds since the Unix epoch. */
  created: number;
  /** The account that the object belongs to. Only returned if the request is made with a valid Yorlet-Context header. */
  account?: string;
  /** Only returned if the object has been deleted. */
  deleted?: boolean;
  object: "owner";
  /** The owner's address. */
  address: {
    line1?: string | null;
    line2?: string | null;
    city?: string | null;
    country?: string | null;
    postal_code?: string | null;
    state?: string | null;
  } | null;
  /** The identifier of the user the owner is assigned to. */
  assignee: string | null;
  /** The owner's current balance, in the smallest currency unit. */
  balance?: number;
  /** The legal type of the owner. */
  business_type: "individual" | "company";
  /** Information about the company. Only present when `business_type` is `company`. */
  company: {
    /** The company's registered address. */
    address: {
      line1?: string | null;
      line2?: string | null;
      city?: string | null;
      country?: string | null;
      postal_code?: string | null;
      state?: string | null;
    } | null;
    /** The contact email for the company. */
    email: string | null;
    /** Legal name of the company. */
    name: string | null;
    /** Contact phone number for the company. */
    phone: string | null;
    /** The company's tax identification number. */
    tax_id: string | null;
    /** The company's VAT identification number. */
    vat_id: string | null;
  } | null;
  /** Two-letter ISO code representing the country of the owner. */
  country: string | null;
  /** The name shown for the owner in the Dashboard. When set, it is used instead of `name`, which is always derived from the company or individual details. */
  display_name: string | null;
  /** The owner's contact email address. */
  email: string | null;
  /** The external account to which payouts are sent. */
  external_account: ExternalAccount | null | string | DeletedObject;
  /** Information about the individual. Only present when `business_type` is `individual`. */
  individual: {
    /** Unique identifier for the object. */
    id: string;
    /** Time at which the object was created. Measured in seconds since the Unix epoch. */
    created: number;
    /** The account that the object belongs to. Only returned if the request is made with a valid Yorlet-Context header. */
    account?: string;
    /** Only returned if the object has been deleted. */
    deleted?: boolean;
    object: "owner.person";
    /** The individual's home address. */
    address: {
      line1?: string | null;
      line2?: string | null;
      city?: string | null;
      country?: string | null;
      postal_code?: string | null;
      state?: string | null;
    } | null;
    /** The individual's date of birth. */
    dob: {
      day: number | null;
      month: number | null;
      year: number | null;
    } | null;
    /** The individual’s email address. */
    email: string | null;
    /** The individual's first name. */
    first_name: string | null;
    /** The individual's last name. */
    last_name: string | null;
    /** Set of key-value pairs that you can attach to an object. This can be useful for storing additional information about the object in a structured format. */
    metadata?: Record<string, string> | null;
    /** The individual's phone number. */
    phone: string | null;
    /** Describes the person's relationship to the company. */
    relationship: {
      /** Whether the person is a director of the company. */
      director: boolean | null;
      /** Whether the person is an executive of the company. */
      executive: boolean | null;
      /** Whether the person is an owner of the company. */
      owner: boolean | null;
      /** The percentage of the company that the person owns. */
      percent_ownership: number | null;
      /** Whether the person is the legal representative of the company. */
      representative: boolean | null;
      /** The person's title within the company (e.g., CEO, Director). */
      title: string | null;
    };
    /** The person's title within the company. */
    title: string | null;
    /** The verification session associated with the person. */
    verification_session: string | Record<string, unknown> | null;
    /** Verification status information. */
    verification: {
      /** The verification status of the person. */
      status: string | null;
    };
  } | null;
  /** Display name of the owner. */
  name: string | null;
  /** Set of key-value pairs that you can attach to an object. This can be useful for storing additional information about the object in a structured format. */
  metadata?: Record<string, string> | null;
  /** Whether the owner is currently able to receive payouts. */
  payouts_enabled?: boolean;
  /** Outstanding requirements for the owner. */
  requirements: {
    /** Fields that must be provided to keep the owner enabled. */
    currently_due: string[];
    /** Reason the owner is disabled, if any. */
    disabled_reason: string | null;
    /** Fields that must eventually be provided. */
    eventually_due: string[];
  };
  /** Configurable settings for the owner. */
  settings: {
    /** Settings related to account collections. */
    account_collections: {
      /** The platform fee applied to account collections, in the smallest currency unit. */
      platform_fee?: number;
    };
    /** Maintenance-related settings. */
    maintenance: {
      /** Maintenance issue categories supported for this owner. */
      issue_categories: string[];
      /** Preferred maintenance issue categories for this owner. */
      issue_preferred_categories: string[];
    };
    /** Settings controlling payout receipt emails. */
    payout_receipts: {
      /** Additional email addresses to CC on payout receipt emails. */
      email_cc?: string[];
      /** The email address that payout receipts are sent to. */
      email_to: string | null;
      /** Whether to send payout receipt emails. */
      send_email?: boolean;
      /** The descriptor to display on payout receipt emails. */
      statement_descriptor: string | null;
    };
    /** The payout schedule for the owner. */
    payout_schedule: {
      /** How often payouts are sent to the owner. */
      interval: "daily" | "weekly" | "manual" | "monthly" | "quarterly" | "yearly";
      /** The day of the month payouts are sent when `interval` is `monthly`. */
      monthly_anchor?: number;
      /** The day of the week payouts are sent when `interval` is `weekly`. */
      weekly_anchor?: number;
    };
    /** Payout-specific settings. */
    payouts: {
      /** Whether automatic payouts apply the unit filter. When `true`, a unit whose charges exceed its income in a payout is held back, along with that income, and collections on units with no income in the payout are left out. When `false`, eligible income and charges are netted within each payout; units are combined only when `transaction_grouping` is `all`. Defaults to `true`. */
      apply_unit_restriction?: boolean;
      /** Whether payouts are automatically approved. */
      automatic_approval?: boolean;
      /** Whether instant payouts are enabled. */
      instant_payouts?: boolean;
      /** Whether negative payouts are permitted. */
      negative_payouts?: boolean;
      /** How transactions are grouped on a payout. */
      transaction_grouping: "all" | "per_unit";
    };
  };
  /** Where the owner stands with portal access. Only suppliers can be invited today. */
  portal: {
    /** The time the most recent portal invitation was sent. */
    invite_sent_at: number | null;
    /** The time the owner connected their login to this record. `null` until they accept an invite. */
    linked_at: number | null;
  };
  /** The current status of the owner. */
  status: "complete" | "incomplete" | "disabled" | "archived";
  /** Two-letter ISO code representing the owner's tax residency country. */
  tax_residency: string | null;
  /** The type of the owner. */
  type: "landlord" | "leaseholder" | "platform" | "supplier";
};

export type OwnerPerson = {
  /** Unique identifier for the object. */
  id: string;
  /** Time at which the object was created. Measured in seconds since the Unix epoch. */
  created: number;
  /** The account that the object belongs to. Only returned if the request is made with a valid Yorlet-Context header. */
  account?: string;
  /** Only returned if the object has been deleted. */
  deleted?: boolean;
  object: "owner.person";
  /** The individual's home address. */
  address: {
    line1?: string | null;
    line2?: string | null;
    city?: string | null;
    country?: string | null;
    postal_code?: string | null;
    state?: string | null;
  } | null;
  /** The individual's date of birth. */
  dob: {
    day: number | null;
    month: number | null;
    year: number | null;
  } | null;
  /** The individual’s email address. */
  email: string | null;
  /** The individual's first name. */
  first_name: string | null;
  /** The individual's last name. */
  last_name: string | null;
  /** Set of key-value pairs that you can attach to an object. This can be useful for storing additional information about the object in a structured format. */
  metadata?: Record<string, string> | null;
  /** The individual's phone number. */
  phone: string | null;
  /** Describes the person's relationship to the company. */
  relationship: {
    /** Whether the person is a director of the company. */
    director: boolean | null;
    /** Whether the person is an executive of the company. */
    executive: boolean | null;
    /** Whether the person is an owner of the company. */
    owner: boolean | null;
    /** The percentage of the company that the person owns. */
    percent_ownership: number | null;
    /** Whether the person is the legal representative of the company. */
    representative: boolean | null;
    /** The person's title within the company (e.g., CEO, Director). */
    title: string | null;
  };
  /** The person's title within the company. */
  title: string | null;
  /** The verification session associated with the person. */
  verification_session: string | Record<string, unknown> | null;
  /** Verification status information. */
  verification: {
    /** The verification status of the person. */
    status: string | null;
  };
};

export type PaymentRun = {
  /** Unique identifier for the object. */
  id: string;
  /** Time at which the object was created. Measured in seconds since the Unix epoch. */
  created: number;
  /** The account that the object belongs to. Only returned if the request is made with a valid Yorlet-Context header. */
  account?: string;
  /** Only returned if the object has been deleted. */
  deleted?: boolean;
  object: "payment_run";
  /** The total amount of all payouts in the payment run. */
  amount: number;
  /** The time at which the payment run was approved. */
  approved_at: number | null;
  /** The time at which the payment run completed. */
  completed_at: number | null;
  /** Three-letter ISO currency code, in lowercase. Must be a supported currency. */
  currency: "gbp" | "usd" | "eur" | "sek";
  /** An arbitrary string attached to the object. Often useful for displaying to users. */
  description: string | null;
  /** Set of key-value pairs that you can attach to an object. This can be useful for storing additional information about the object in a structured format. */
  metadata?: Record<string, string> | null;
  /** The method used to issue payouts in the payment run. */
  method: "manual" | "automatic" | null;
  /** A breakdown of the payout statuses within this run. */
  payout_status: {
    /** The number of canceled payouts in this run. */
    canceled: number;
    /** The number of failed payouts in this run. */
    failed: number;
    /** The number of paid payouts in this run. */
    paid: number;
    /** The total number of payouts in this run. */
    total: number;
  };
  /** The region of payouts included in this payment run. */
  region: "all" | "domestic" | "international" | null;
  /** The current status of the payment run. */
  status: "requires_approval" | "processing" | "complete" | "canceled";
  /** The type of payment run to create. */
  type: "all" | "landlord" | "supplier";
};

export type TaxFiling = {
  /** Unique identifier for the object. */
  id: string;
  /** Time at which the object was created. Measured in seconds since the Unix epoch. */
  created: number;
  /** The account that the object belongs to. Only returned if the request is made with a valid Yorlet-Context header. */
  account?: string;
  /** Only returned if the object has been deleted. */
  deleted?: boolean;
  object: "tax_filing";
  /** An arbitrary string attached to the object. Often useful for displaying to users. */
  description: string | null;
  /** The number of tax forms that have been filed in this filing. */
  filed_count?: number;
  /** Set of key-value pairs that you can attach to an object. This can be useful for storing additional information about the object in a structured format. */
  metadata?: Record<string, string> | null;
  /** The current status of the tax filing. */
  status: "pending" | "complete";
  /** The total number of tax forms included in this filing. */
  total_count?: number;
  /** The type of tax forms included in this filing. */
  type: "nrl6";
};

export type TaxForm = {
  /** Unique identifier for the object. */
  id: string;
  /** Time at which the object was created. Measured in seconds since the Unix epoch. */
  created: number;
  /** The account that the object belongs to. Only returned if the request is made with a valid Yorlet-Context header. */
  account?: string;
  /** Only returned if the object has been deleted. */
  deleted?: boolean;
  object: "tax_form";
  /** The client secret used to access the tax form. */
  client_secret: string;
  /** Three-letter ISO currency code, in lowercase. Must be a supported currency. */
  currency: "gbp" | "usd" | "eur" | "sek";
  /** An arbitrary string attached to the object. Often useful for displaying to users. */
  description: string | null;
  /** Set of key-value pairs that you can attach to an object. This can be useful for storing additional information about the object in a structured format. */
  metadata?: Record<string, string> | null;
  /** NRL6 collected and refunded amounts. */
  nrl6?: {
    /** The total amount collected, in the smallest currency unit. */
    collected?: number;
    /** The total amount refunded, in the smallest currency unit. */
    refunded?: number;
  };
  /** NRLQ collected and refunded amounts. */
  nrlq?: {
    /** The total amount collected, in the smallest currency unit. */
    collected?: number;
    /** The total amount refunded, in the smallest currency unit. */
    refunded?: number;
  };
  /** NRLY collected and refunded amounts. */
  nrly?: {
    /** The total amount collected, in the smallest currency unit. */
    collected?: number;
    /** The total amount refunded, in the smallest currency unit. */
    refunded?: number;
  };
  /** Options describing the period covered by the form. */
  options: {
    /** The tax quarter the form is for, if applicable. */
    quarter: number | null;
    /** The tax year the form is for. */
    year: number;
  };
  /** The owner the tax form is for. */
  owner: string | Record<string, unknown> | null;
  /** The period covered by the tax form. */
  period: {
    /** The end of the period covered by the form. */
    end: number | null;
    /** The start of the period covered by the form. */
    start: number | null;
  };
  /** The current status of the tax form. */
  status: "ready" | "needs_attention" | "filed";
  /** The type of the tax form. */
  type: "nrl6" | "nrlq" | "nrly";
};

export type TransferReversal = {
  /** Unique identifier for the object. */
  id: string;
  /** Time at which the object was created. Measured in seconds since the Unix epoch. */
  created: number;
  /** The account that the object belongs to. Only returned if the request is made with a valid Yorlet-Context header. */
  account?: string;
  /** Only returned if the object has been deleted. */
  deleted?: boolean;
  object: "transfer_reversal";
  /** The amount reversed, in the smallest currency unit. */
  amount: number;
  /** Three-letter ISO currency code, in lowercase. Must be a supported currency. */
  currency: "gbp" | "usd" | "eur" | "sek";
  /** An arbitrary string attached to the reversal. Often useful for displaying to users. */
  description: string | null;
  /** Set of key-value pairs that you can attach to an object. This can be useful for storing additional information about the object in a structured format. */
  metadata?: Record<string, string> | null;
  /** The ID of the transfer that was reversed. */
  transfer: string;
};

export type Transfer = {
  /** Unique identifier for the object. */
  id: string;
  /** Time at which the object was created. Measured in seconds since the Unix epoch. */
  created: number;
  /** The account that the object belongs to. Only returned if the request is made with a valid Yorlet-Context header. */
  account?: string;
  /** Only returned if the object has been deleted. */
  deleted?: boolean;
  object: "transfer";
  /** The amount transferred, in the smallest currency unit. */
  amount: number;
  /** The amount that has been reversed, in the smallest currency unit. */
  amount_reversed?: number;
  /** The ID of the building the transfer is associated with. */
  building: string | null;
  /** Three-letter ISO currency code, in lowercase. Must be a supported currency. */
  currency: "gbp" | "usd" | "eur" | "sek";
  /** An arbitrary string attached to the object. Often useful for displaying to users. */
  description: string | null;
  /** The owner the funds are transferred to. */
  destination: string | Owner | DeletedObject;
  /** The owner payment created as a result of this transfer. */
  destination_owner_payment: string | OwnerPayment | null | DeletedObject;
  /** Set of key-value pairs that you can attach to an object. This can be useful for storing additional information about the object in a structured format. */
  metadata?: Record<string, string> | null;
  /** The reporting type used to categorize the transfer. */
  reporting_type: string | null;
  /** Whether the transfer has been fully reversed. */
  reversed?: boolean;
  /** The source invoice item the transfer is associated with. */
  source_invoice_item: string | InvoiceItem | null | DeletedObject;
  /** The ID of the source transaction the transfer is associated with. */
  source_transaction: string | null;
  /** A string that identifies this transfer as part of a group. */
  transfer_group: string | null;
  /** The ID of the unit the transfer is associated with. */
  unit: string | null;
};

export type Balance = {
  object: "balance";
  /** Funds that are available to be paid out automatically by Yorlet or for use in transfers and payouts. */
  available: ({
    /** Three-letter ISO currency code, in lowercase. Must be a supported currency. */
    currency: string;
    /** Balance amount, in the smallest currency unit (e.g. cents). */
    amount: number;
    /** The unit this balance amount is associated with, when the balance is faceted by unit. */
    unit?: {
      id: string;
      name: string | null;
    } | null;
  })[];
  /** Funds that have been collected and are in transit to your bank account. */
  in_transit: ({
    /** Three-letter ISO currency code, in lowercase. Must be a supported currency. */
    currency: string;
    /** Balance amount, in the smallest currency unit (e.g. cents). */
    amount: number;
    /** The unit this balance amount is associated with, when the balance is faceted by unit. */
    unit?: {
      id: string;
      name: string | null;
    } | null;
  })[];
  /** Funds available for instant payouts. */
  instant_available?: ({
    /** Three-letter ISO currency code, in lowercase. Must be a supported currency. */
    currency: string;
    /** Balance amount, in the smallest currency unit (e.g. cents). */
    amount: number;
    /** The unit this balance amount is associated with, when the balance is faceted by unit. */
    unit?: {
      id: string;
      name: string | null;
    } | null;
  })[];
  /** Funds that are not yet available in the balance. */
  pending: ({
    /** Three-letter ISO currency code, in lowercase. Must be a supported currency. */
    currency: string;
    /** Balance amount, in the smallest currency unit (e.g. cents). */
    amount: number;
    /** The unit this balance amount is associated with, when the balance is faceted by unit. */
    unit?: {
      id: string;
      name: string | null;
    } | null;
  })[];
};

export type CheckoutSession = {
  /** Unique identifier for the object. */
  id: string;
  /** Time at which the object was created. Measured in seconds since the Unix epoch. */
  created: number;
  /** The account that the object belongs to. Only returned if the request is made with a valid Yorlet-Context header. */
  account?: string;
  /** Only returned if the object has been deleted. */
  deleted?: boolean;
  object: "checkout_session";
  /** Configuration for collecting consent during the checkout session. */
  consent_collection: {
    /** Whether terms of service acceptance is collected during the checkout session. */
    terms_of_service: boolean;
  } | null;
  /** Custom text to display on the checkout session. */
  custom_text: {
    /** Custom text shown next to the terms of service section. */
    terms_of_service: {
      /** Custom message to display alongside the terms of service. */
      message: string;
    } | null;
  } | null;
  /** Three-letter ISO currency code, in lowercase. Must be a supported currency. */
  currency: "gbp" | "usd" | "eur" | "sek";
  /** The customer the checkout session is for. */
  customer: string | Record<string, unknown>;
  /** The description of the checkout session. This will be displayed to the customer. */
  description: string | null;
  /** Set of key-value pairs that you can attach to an object. This can be useful for storing additional information about the object in a structured format. */
  metadata?: Record<string, string> | null;
  /** The payment method types allowed for this checkout session. */
  payment_method_types: string[];
  /** The URL to return to after the checkout session is complete. */
  return_url: string | null;
  /** The status of the checkout session. */
  status: "canceled" | "expired" | "open" | "complete";
  /** The subscription data used to create the subscription on checkout completion. */
  subscription_data: {
    /** A list of invoice items to add to invoices created by the subscription. */
    add_invoice_items?: ({
      /** The amount to be charged, represented as a whole integer if possible. */
      amount: number;
      /** Three-letter ISO currency code, in lowercase. Must be a supported currency. */
      currency: string;
      /** The description for the invoice item, to be displayed to the customer. */
      description: string;
      /** Set of key-value pairs that you can attach to an object. This can be useful for storing additional information about the object in a structured format. */
      metadata?: Record<string, string> | null;
      /** The ID of the price object. */
      price?: string;
      /** The tax percentage to use when calculating the tax amount. */
      tax_percent: number;
      /** The ID of the tax rate object. */
      tax_rate?: string;
      /** The invoice item transfer behavior. The default is automatic. */
      transfer_behavior: "automatic" | "owner" | "none";
      /** ID of the owner that will be the transfer destination. Only allowed when the invoice item transfer behavior is owner. */
      transfer_destination?: string;
      /** The type of the invoice item. */
      type: "charge" | "rent" | "product";
      /** The ID of the unit the invoice item is for. */
      unit?: string | null;
    })[] | null;
    /** The reference point that aligns future billing cycle dates. */
    billing_anchor?: number | null;
    /** Configuration for the billing anchor. */
    billing_anchor_config?: {
      /** The day of the month to anchor billing to. */
      day_of_month: number;
    } | null;
    /** The collection method for the subscription. */
    collection_method: "charge_automatically" | "send_invoice";
    /** The identifier of the coupon to apply to the subscription. The discount is included on the upcoming invoice. Pass `null` to remove the current discount. */
    coupon?: string | null;
    /** Custom fields attached to the subscription invoices. */
    custom_fields?: {
      /** The name of the custom field. */
      name: string;
      /** The value of the custom field. */
      value: string;
    }[];
    /** The number of days before the due date to attempt collection. */
    days_before_collection?: number;
    /** The number of days until the invoice is due. */
    days_until_due?: number | null;
    /** The description of the subscription. */
    description?: string;
    /** The end date of the subscription. */
    end_date?: number | null;
    /** Configuration to compute the end date of the subscription. */
    end_date_config?: {
      /** The day of the month for the end date. */
      day: number;
      /** The month for the end date. */
      month: number;
      /** The year for the end date. */
      year: number;
    } | null;
    /** Set of key-value pairs to attach to the subscription. */
    metadata?: Record<string, string> | null;
    /** The phases of the subscription. Required when interval is custom. */
    phases?: ({
      /** The start date of the phase. */
      start_date: number;
      /** The items in the phase. */
      items: ({
        /** The description of the subscription item. */
        description?: string;
        /** Set of key-value pairs to attach to the subscription item. */
        metadata?: Record<string, string> | null;
        /** The identifier of the price to use for the subscription item. */
        price?: string;
        /** The price data for the subscription item. */
        price_data: {
          /** The amount of the price. */
          amount: number;
          /** The currency of the price. */
          currency: "gbp" | "usd" | "eur" | "sek";
          /** The tax percentage to apply to the price. */
          tax_percent?: number;
        };
        /** Whether to create prorations when creating the subscription item. */
        proration_behavior?: "create_prorations" | "none";
        /** The schedule for the subscription item. */
        schedule?: {
          /** The amount for the scheduled change. */
          amount: number;
          /** The date the scheduled change takes effect. */
          effective_at?: number;
          /** Configuration to compute the effective date of the scheduled change. */
          effective_at_config?: {
            /** The day of the month the scheduled change takes effect. */
            day: number;
            /** The month the scheduled change takes effect. */
            month: number;
            /** The year the scheduled change takes effect. */
            year: number;
          };
        }[] | null;
        /** The identifier of the tax rate for the subscription item. */
        tax_rate?: string;
        /** The transfer behavior for the subscription item. */
        transfer_behavior?: "automatic" | "owner" | "none";
        /** The identifier of the connected account to transfer funds to. */
        transfer_destination?: string;
        /** The type of the subscription item. */
        type: "charge" | "rent" | "product";
        /** The identifier of the unit associated with the subscription item. */
        unit?: string | null;
      })[];
    })[] | null;
    /** The start date of the subscription. */
    start_date?: number | null;
    /** Configuration to compute the start date of the subscription. */
    start_date_config?: {
      /** The day of the month for the start date. */
      day: number;
      /** The month for the start date. */
      month: number;
      /** The year for the start date. */
      year: number;
    } | null;
    /** The identifier of the application to associate with the subscription. */
    application?: string | null;
    /** The billing interval for the subscription. Use `upfront` to bill the whole term as a single payment. */
    interval: "month" | "week" | "custom" | "upfront";
    /** The number of intervals between each billing cycle. Required when interval is not custom. */
    interval_count?: number;
    /** The invoice settings for the subscription. */
    invoice_settings?: {
      /** Custom fields to include on invoices. */
      custom_fields?: {
        /** The name of the custom field. */
        name: string;
        /** The value of the custom field. */
        value: string;
      }[] | null;
    };
    /** The items for the subscription. Required when interval is not custom. */
    items?: ({
      /** The description of the subscription item. */
      description?: string;
      /** Set of key-value pairs to attach to the subscription item. */
      metadata?: Record<string, string> | null;
      /** The identifier of the price to use for the subscription item. */
      price?: string;
      /** The price data for the subscription item. */
      price_data: {
        /** The amount of the price. */
        amount: number;
        /** The currency of the price. */
        currency: "gbp" | "usd" | "eur" | "sek";
        /** The tax percentage to apply to the price. */
        tax_percent?: number;
      };
      /** Whether to create prorations when creating the subscription item. */
      proration_behavior?: "create_prorations" | "none";
      /** The schedule for the subscription item. */
      schedule?: {
        /** The amount for the scheduled change. */
        amount: number;
        /** The date the scheduled change takes effect. */
        effective_at?: number;
        /** Configuration to compute the effective date of the scheduled change. */
        effective_at_config?: {
          /** The day of the month the scheduled change takes effect. */
          day: number;
          /** The month the scheduled change takes effect. */
          month: number;
          /** The year the scheduled change takes effect. */
          year: number;
        };
      }[] | null;
      /** The identifier of the tax rate for the subscription item. */
      tax_rate?: string;
      /** The transfer behavior for the subscription item. */
      transfer_behavior?: "automatic" | "owner" | "none";
      /** The identifier of the connected account to transfer funds to. */
      transfer_destination?: string;
      /** The type of the subscription item. */
      type: "charge" | "rent" | "product";
      /** The identifier of the unit associated with the subscription item. */
      unit?: string | null;
    })[] | null;
    /** Whether to use a future billing date for the first invoice. */
    use_future_billing_date?: boolean;
  } | null;
  /** The subscription created by the checkout session, if any. */
  subscription: string | Record<string, unknown> | null;
  /** The hosted URL of the checkout session. */
  url: string | null;
};

export type Dispute = {
  /** Unique identifier for the object. */
  id: string;
  /** Time at which the object was created. Measured in seconds since the Unix epoch. */
  created: number;
  /** The account that the object belongs to. Only returned if the request is made with a valid Yorlet-Context header. */
  account?: string;
  /** Only returned if the object has been deleted. */
  deleted?: boolean;
  object: "dispute";
  /** Disputed amount, in the smallest currency unit (e.g. cents). */
  amount: number;
  /** The identifier of the user the dispute is assigned to. */
  assignee: string | null;
  /** The balance transaction associated with the dispute. */
  balance_transaction: {
    /** Unique identifier for the object. */
    id: string;
    /** Time at which the object was created. Measured in seconds since the Unix epoch. */
    created: number;
    /** The account that the object belongs to. Only returned if the request is made with a valid Yorlet-Context header. */
    account?: string;
    /** Only returned if the object has been deleted. */
    deleted?: boolean;
    object: "balance_transaction";
    /** Gross amount of the transaction, in the smallest currency unit (e.g. cents). */
    amount: number;
    /** The date on which the transaction balance becomes available in the Yorlet balance. */
    available_on: number | null;
    /** Three-letter ISO currency code, in lowercase. Must be a supported currency. */
    currency: string;
    /** An arbitrary string attached to the object. Often useful for displaying to users. */
    description: string | null;
    /** The fees paid for this transaction. */
    fee: number;
    /** A breakdown of the fees applied to this transaction. */
    fee_details: {
      /** The amount of the fee, in the smallest currency unit. */
      amount: number;
      /** A description of the fee. */
      description: string;
      /** The amount of tax included in the fee. */
      tax: number;
      /** The tax percentage applied to the fee. */
      tax_percent: number;
      /** The type of the fee. */
      type: string;
    }[];
    /** Net amount of the transaction, in the smallest currency unit. */
    net: number;
    /** The ID of the payout the transaction is associated with. */
    payout: string | null;
    /** The Yorlet object the transaction is associated with. */
    source: string | null;
    /** The type of source object the transaction is associated with. */
    source_object: string | null;
    /** The type of the balance transaction. */
    type: "adjustment" | "charge" | "fee" | "payment" | "payout" | "refund" | "transfer";
  } | string | null;
  /** Three-letter ISO currency code, in lowercase. Must be a supported currency. */
  currency: string;
  /** The customer the dispute is for. */
  customer: Customer | string | DeletedObject;
  /** An arbitrary string attached to the object. Often useful for displaying to users. */
  description: string | null;
  /** The evidence collected for the dispute. */
  evidence: {
    customer_communication: string | null;
    product_description: string | null;
    refund_policy: string | null;
    refund_policy_disclosure: string | null;
    refund_refusal_explanation: string | null;
    service_date: number | null;
    service_documentation: string | null;
    uncategorized_text: string | null;
  };
  /** Information about the dispute evidence, including the response deadline. */
  evidence_details: {
    due_by: number | null;
    has_evidence: boolean | null;
    past_due: boolean | null;
    submission_count: number | null;
  } | null;
  /** Whether the collected evidence has been submitted for review. */
  evidence_submitted: boolean;
  /** ID of the invoice associated with this dispute. */
  invoice: string | null;
  /** Who bears the financial loss if the dispute is lost. `account` means the loss is passed to the account; `yorlet` means Yorlet absorbs it. This is distinct from `status`, which always reflects the provider's actual dispute outcome. */
  liability: "account" | "yorlet";
  /** The reason the dispute was raised. */
  reason: string | null;
  /** Whether the dispute has been resolved. */
  resolved: boolean;
  /** Current status of the dispute. */
  status: string;
  /** ID of the transaction associated with this dispute. */
  transaction: string | null;
};

export type ExternalAccount = {
  /** Unique identifier for the object. */
  id: string;
  /** Time at which the object was created. Measured in seconds since the Unix epoch. */
  created: number;
  /** The account that the object belongs to. Only returned if the request is made with a valid Yorlet-Context header. */
  account?: string;
  /** Only returned if the object has been deleted. */
  deleted?: boolean;
  object: "external_account";
  /** The payout methods supported by this external account. */
  available_payout_methods: string[];
  /** Bank account details when the external account type is `bank_account`. */
  bank_account?: {
    /** The name of the person or business that owns the bank account. */
    account_holder_name: string | null;
    /** The type of entity that holds the account. */
    account_holder_type: "individual" | "company" | null;
    /** The full bank account number. Only returned when explicitly requested with `include[]=bank_account.account_number` and the caller has the `external_accounts.reveal` permission. */
    account_number?: string | null;
    /** Name of the bank associated with the account. */
    bank_name: string | null;
    /** Two-letter ISO code representing the country the bank account is located in. */
    country: string;
    /** Three-letter ISO code for the currency of the bank account. */
    currency: "aud" | "eur" | "gbp" | "bwp" | "bnd" | "cny" | "hkd" | "kwd" | "ils" | "inr" | "myr" | "mur" | "mxn" | "mad" | "nzd" | "ngn" | "omr" | "qar" | "sar" | "sgd" | "sek" | "thb" | "try" | "usd" | "aed" | "uyu";
    /** The last four digits of the bank account number. */
    last4: string | null;
    /** The routing number, sort code or other country-appropriate institution number for the bank account. */
    routing_number: string | null;
    /** The SWIFT/BIC code identifying the bank. */
    swift_bic?: string | null;
  };
  /** Confirmation of payee status for the external account. */
  confirmation_of_payee: {
    /** The status of the confirmation of payee check. */
    status: "awaiting_acknowledgement" | "confirmed" | "uninitiated" | null;
  } | null;
  /** Set of key-value pairs that you can attach to an object. This can be useful for storing additional information about the object in a structured format. */
  metadata?: Record<string, string> | null;
  /** The status of the external account. */
  status: "new" | "errored";
  /** The type of the external account. */
  type: "bank_account";
};

export type PaymentInitiation = {
  /** Unique identifier for the object. */
  id: string;
  /** Time at which the object was created. Measured in seconds since the Unix epoch. */
  created: number;
  /** The account that the object belongs to. Only returned if the request is made with a valid Yorlet-Context header. */
  account?: string;
  /** Only returned if the object has been deleted. */
  deleted?: boolean;
  object: "payment_initiation";
  /** The amount of the payment initiation in the smallest currency unit. */
  amount?: number;
  /** Three-letter ISO currency code, in lowercase. */
  currency?: "gbp" | "sek";
  /** Set of key-value pairs that you can attach to an object. This can be useful for storing additional information about the object in a structured format. */
  metadata?: Record<string, string> | null;
  /** A reference for the payment initiation. */
  reference?: string | null;
  /** The current status of the payment initiation. */
  status?: string;
  type: "inbound_payment";
  /** The inbound payment details */
  inbound_payment: {
    type: "customer";
    /** The customer ID for this inbound payment */
    customer: string;
  };
} | {
  /** Unique identifier for the object. */
  id: string;
  /** Time at which the object was created. Measured in seconds since the Unix epoch. */
  created: number;
  /** The account that the object belongs to. Only returned if the request is made with a valid Yorlet-Context header. */
  account?: string;
  /** Only returned if the object has been deleted. */
  deleted?: boolean;
  object: "payment_initiation";
  /** The amount of the payment initiation in the smallest currency unit. */
  amount?: number;
  /** Three-letter ISO currency code, in lowercase. */
  currency?: "gbp" | "sek";
  /** Set of key-value pairs that you can attach to an object. This can be useful for storing additional information about the object in a structured format. */
  metadata?: Record<string, string> | null;
  /** A reference for the payment initiation. */
  reference?: string | null;
  /** The current status of the payment initiation. */
  status?: string;
  type: "outbound_payment";
  /** The outbound payment details */
  outbound_payment: {
    type: "owner_payout";
    /** The owner payout ID for this outbound payment */
    owner_payout: string;
  };
} | {
  /** Unique identifier for the object. */
  id: string;
  /** Time at which the object was created. Measured in seconds since the Unix epoch. */
  created: number;
  /** The account that the object belongs to. Only returned if the request is made with a valid Yorlet-Context header. */
  account?: string;
  /** Only returned if the object has been deleted. */
  deleted?: boolean;
  object: "payment_initiation";
  /** The amount of the payment initiation in the smallest currency unit. */
  amount?: number;
  /** Three-letter ISO currency code, in lowercase. */
  currency?: "gbp" | "sek";
  /** Set of key-value pairs that you can attach to an object. This can be useful for storing additional information about the object in a structured format. */
  metadata?: Record<string, string> | null;
  /** A reference for the payment initiation. */
  reference?: string | null;
  /** The current status of the payment initiation. */
  status?: string;
  type: "direct_transfer";
  /** The direct transfer details */
  direct_transfer: {
    type: "customer";
    /** The customer ID for this direct transfer */
    customer: string;
  };
  /** Associated transaction ID */
  transaction?: string;
};

export type PaymentMethodSession = {
  /** Unique identifier for the object. */
  id: string;
  /** Time at which the object was created. Measured in seconds since the Unix epoch. */
  created: number;
  /** The account that the object belongs to. Only returned if the request is made with a valid Yorlet-Context header. */
  account?: string;
  /** Only returned if the object has been deleted. */
  deleted?: boolean;
  object: "payment_method_session";
  /** The customer the payment method session is for. */
  customer: string | Record<string, unknown>;
  /** Set of key-value pairs that you can attach to an object. This can be useful for storing additional information about the object in a structured format. */
  metadata?: Record<string, string> | null;
  /** The payment method created or selected during the session. */
  payment_method: string | Record<string, unknown> | null;
  /** The payment method types allowed for this session. */
  payment_method_types: ("autogiro" | "bacs_debit" | "card" | "card_present" | "bank_transfer" | "direct_transfer" | "gbp_credit_transfer" | "pay_by_bank" | "sepa_debit")[];
  /** The URL to return to after the session is complete. */
  return_url: string | null;
  /** The current status of the payment method session. */
  status: "requires_payment_method" | "succeeded";
  /** The subscription associated with the payment method session, if any. */
  subscription: string | Record<string, unknown> | null;
  /** The hosted URL of the payment method session. */
  url: string | null;
};

export type PaymentMethod = {
  /** Unique identifier for the object. */
  id: string;
  /** Time at which the object was created. Measured in seconds since the Unix epoch. */
  created: number;
  /** The account that the object belongs to. Only returned if the request is made with a valid Yorlet-Context header. */
  account?: string;
  /** Only returned if the object has been deleted. */
  deleted?: boolean;
  object: "payment_method";
  /** Billing information associated with the payment method. */
  billing_details: {
    /** Billing address for the payment method. */
    address: {
      line1?: string | null;
      line2?: string | null;
      city?: string | null;
      country?: string | null;
      postal_code?: string | null;
      state?: string | null;
    } | null;
    /** Email address for the payment method. */
    email: string | null;
    /** Full name for the payment method. */
    name: string | null;
    /** Billing phone number associated with the payment method. */
    phone: string | null;
  } | null;
  /** The customer this payment method is attached to. */
  customer: string | Customer | DeletedObject;
  /** The Direct Debit mandate associated with this payment method, if any. */
  mandate: {
    /** The status of the mandate on the underlying payment network. */
    network_status?: string | null;
    /** The unique reference of the mandate. */
    reference?: string | null;
    /** The hosted URL of the mandate document. */
    url?: string | null;
  } | null;
  /** The current status of the payment method. */
  status: "chargeable" | "pending" | "failed";
  /** The type of the payment method. */
  type: "alipay";
} | {
  /** Unique identifier for the object. */
  id: string;
  /** Time at which the object was created. Measured in seconds since the Unix epoch. */
  created: number;
  /** The account that the object belongs to. Only returned if the request is made with a valid Yorlet-Context header. */
  account?: string;
  /** Only returned if the object has been deleted. */
  deleted?: boolean;
  object: "payment_method";
  /** Billing information associated with the payment method. */
  billing_details: {
    /** Billing address for the payment method. */
    address: {
      line1?: string | null;
      line2?: string | null;
      city?: string | null;
      country?: string | null;
      postal_code?: string | null;
      state?: string | null;
    } | null;
    /** Email address for the payment method. */
    email: string | null;
    /** Full name for the payment method. */
    name: string | null;
    /** Billing phone number associated with the payment method. */
    phone: string | null;
  } | null;
  /** The customer this payment method is attached to. */
  customer: string | Customer | DeletedObject;
  /** The Direct Debit mandate associated with this payment method, if any. */
  mandate: {
    /** The status of the mandate on the underlying payment network. */
    network_status?: string | null;
    /** The unique reference of the mandate. */
    reference?: string | null;
    /** The hosted URL of the mandate document. */
    url?: string | null;
  } | null;
  /** The current status of the payment method. */
  status: "chargeable" | "pending" | "failed";
  /** The type of the payment method. */
  type: "autogiro";
} | {
  /** Unique identifier for the object. */
  id: string;
  /** Time at which the object was created. Measured in seconds since the Unix epoch. */
  created: number;
  /** The account that the object belongs to. Only returned if the request is made with a valid Yorlet-Context header. */
  account?: string;
  /** Only returned if the object has been deleted. */
  deleted?: boolean;
  object: "payment_method";
  /** Billing information associated with the payment method. */
  billing_details: {
    /** Billing address for the payment method. */
    address: {
      line1?: string | null;
      line2?: string | null;
      city?: string | null;
      country?: string | null;
      postal_code?: string | null;
      state?: string | null;
    } | null;
    /** Email address for the payment method. */
    email: string | null;
    /** Full name for the payment method. */
    name: string | null;
    /** Billing phone number associated with the payment method. */
    phone: string | null;
  } | null;
  /** The customer this payment method is attached to. */
  customer: string | Customer | DeletedObject;
  /** The Direct Debit mandate associated with this payment method, if any. */
  mandate: {
    /** The status of the mandate on the underlying payment network. */
    network_status?: string | null;
    /** The unique reference of the mandate. */
    reference?: string | null;
    /** The hosted URL of the mandate document. */
    url?: string | null;
  } | null;
  /** The current status of the payment method. */
  status: "chargeable" | "pending" | "failed";
  /** The type of the payment method. */
  type: "bacs_debit";
  /** Information about the Bacs Direct Debit payment method. */
  bacs_debit: {
    /** Uniquely identifies this particular bank account. */
    fingerprint: string | null;
    /** Last four digits of the bank account number. */
    last4: string | null;
    /** Sort code of the bank account. */
    sort_code: string | null;
  };
} | {
  /** Unique identifier for the object. */
  id: string;
  /** Time at which the object was created. Measured in seconds since the Unix epoch. */
  created: number;
  /** The account that the object belongs to. Only returned if the request is made with a valid Yorlet-Context header. */
  account?: string;
  /** Only returned if the object has been deleted. */
  deleted?: boolean;
  object: "payment_method";
  /** Billing information associated with the payment method. */
  billing_details: {
    /** Billing address for the payment method. */
    address: {
      line1?: string | null;
      line2?: string | null;
      city?: string | null;
      country?: string | null;
      postal_code?: string | null;
      state?: string | null;
    } | null;
    /** Email address for the payment method. */
    email: string | null;
    /** Full name for the payment method. */
    name: string | null;
    /** Billing phone number associated with the payment method. */
    phone: string | null;
  } | null;
  /** The customer this payment method is attached to. */
  customer: string | Customer | DeletedObject;
  /** The Direct Debit mandate associated with this payment method, if any. */
  mandate: {
    /** The status of the mandate on the underlying payment network. */
    network_status?: string | null;
    /** The unique reference of the mandate. */
    reference?: string | null;
    /** The hosted URL of the mandate document. */
    url?: string | null;
  } | null;
  /** The current status of the payment method. */
  status: "chargeable" | "pending" | "failed";
  /** The type of the payment method. */
  type: "bank_transfer";
  /** Information about the bank transfer payment method. */
  bank_transfer: {
    /** The available balance on the bank transfer payment method. */
    balance: number | null;
    /** Two-letter ISO code representing the country of the bank account. */
    country: string | null;
    /** Three-letter ISO currency code, in lowercase. Must be a supported currency. */
    currency: string | null;
    /** The financial addresses available for receiving bank transfers. */
    financial_addresses: ({
      /** The type of financial address. */
      type: "sort_code";
      /** UK sort code financial address. */
      sort_code: {
        /** The address of the account holder. */
        account_holder_address?: {
          line1?: string | null;
          line2?: string | null;
          city?: string | null;
          country?: string | null;
          postal_code?: string | null;
          state?: string | null;
        } | null;
        /** The name of the account holder. */
        account_holder_name: string | null;
        /** The bank account number. */
        account_number: string | null;
        /** The address of the bank. */
        bank_address?: {
          line1?: string | null;
          line2?: string | null;
          city?: string | null;
          country?: string | null;
          postal_code?: string | null;
          state?: string | null;
        } | null;
        /** The sort code of the bank account. */
        sort_code: string | null;
      };
      /** The networks supported by this financial address. */
      supported_networks: ("bacs" | "chaps" | "fps")[] | null;
    })[];
    /** The deadline by which the bank transfer must be reconciled. */
    reconciliation_deadline: number | null;
    /** The type of bank transfer or bank account. */
    type: "gb_bank_account" | "eu_bank_account" | "jp_bank_account" | "us_bank_account" | "mx_bank_account" | "gb_bank_transfer" | "eu_bank_transfer" | "jp_bank_transfer" | "us_bank_transfer" | "mx_bank_transfer" | null;
  };
} | {
  /** Unique identifier for the object. */
  id: string;
  /** Time at which the object was created. Measured in seconds since the Unix epoch. */
  created: number;
  /** The account that the object belongs to. Only returned if the request is made with a valid Yorlet-Context header. */
  account?: string;
  /** Only returned if the object has been deleted. */
  deleted?: boolean;
  object: "payment_method";
  /** Billing information associated with the payment method. */
  billing_details: {
    /** Billing address for the payment method. */
    address: {
      line1?: string | null;
      line2?: string | null;
      city?: string | null;
      country?: string | null;
      postal_code?: string | null;
      state?: string | null;
    } | null;
    /** Email address for the payment method. */
    email: string | null;
    /** Full name for the payment method. */
    name: string | null;
    /** Billing phone number associated with the payment method. */
    phone: string | null;
  } | null;
  /** The customer this payment method is attached to. */
  customer: string | Customer | DeletedObject;
  /** The Direct Debit mandate associated with this payment method, if any. */
  mandate: {
    /** The status of the mandate on the underlying payment network. */
    network_status?: string | null;
    /** The unique reference of the mandate. */
    reference?: string | null;
    /** The hosted URL of the mandate document. */
    url?: string | null;
  } | null;
  /** The current status of the payment method. */
  status: "chargeable" | "pending" | "failed";
  /** The type of the payment method. */
  type: "card_present";
  /** Information about the card-present payment method. */
  card_present: {
    /** Card brand. */
    brand: string | null;
    /** The cardholder name as read from the card. */
    cardholder_name: string | null;
    /** Two-letter ISO code representing the country of the card. */
    country: string | null;
    /** Two-digit number representing the card’s expiration month. */
    exp_month: number;
    /** Four-digit number representing the card’s expiration year. */
    exp_year: number;
    /** Uniquely identifies this particular card number. */
    fingerprint: string | null;
    /** Card funding type. */
    funding: "credit" | "debit" | "prepaid" | "unknown" | null;
    /** The last four digits of the card number. */
    last4: string;
    /** How the card details were read by the reader. */
    read_method: string | null;
    /** The terminal reader that captured the card. */
    terminal?: string | null;
  };
} | {
  /** Unique identifier for the object. */
  id: string;
  /** Time at which the object was created. Measured in seconds since the Unix epoch. */
  created: number;
  /** The account that the object belongs to. Only returned if the request is made with a valid Yorlet-Context header. */
  account?: string;
  /** Only returned if the object has been deleted. */
  deleted?: boolean;
  object: "payment_method";
  /** Billing information associated with the payment method. */
  billing_details: {
    /** Billing address for the payment method. */
    address: {
      line1?: string | null;
      line2?: string | null;
      city?: string | null;
      country?: string | null;
      postal_code?: string | null;
      state?: string | null;
    } | null;
    /** Email address for the payment method. */
    email: string | null;
    /** Full name for the payment method. */
    name: string | null;
    /** Billing phone number associated with the payment method. */
    phone: string | null;
  } | null;
  /** The customer this payment method is attached to. */
  customer: string | Customer | DeletedObject;
  /** The Direct Debit mandate associated with this payment method, if any. */
  mandate: {
    /** The status of the mandate on the underlying payment network. */
    network_status?: string | null;
    /** The unique reference of the mandate. */
    reference?: string | null;
    /** The hosted URL of the mandate document. */
    url?: string | null;
  } | null;
  /** The current status of the payment method. */
  status: "chargeable" | "pending" | "failed";
  /** The type of the payment method. */
  type: "card";
  /** Information about the card payment method. */
  card: {
    /** Card brand. */
    brand: string;
    /** Checks on Card address and CVC if provided. */
    checks: {
      /** Result of address line 1 check (`pass`, `fail`, `unavailable`, or `unchecked`). */
      address_line1_check: string | null;
      /** Result of address postal code check (`pass`, `fail`, `unavailable`, or `unchecked`). */
      address_postal_code_check: string | null;
      /** Result of CVC check (`pass`, `fail`, `unavailable`, or `unchecked`). */
      cvc_check: string | null;
    } | null;
    /** Two-letter ISO code representing the country of the card. */
    country: string | null;
    /** Two-digit number representing the card’s expiration month. */
    exp_month: number;
    /** Four-digit number representing the card’s expiration year. */
    exp_year: number;
    /** Uniquely identifies this particular card number. */
    fingerprint: string | null;
    /** Card funding type. */
    funding: "credit" | "debit" | "prepaid" | "unknown";
    /** The last four digits of the card number. */
    last4: string;
    /** Contains information about whether 3D Secure is supported on this card. */
    three_d_secure_usage: {
      /** Whether 3D Secure is supported on this card. */
      supported: boolean;
    } | null;
    /** If this card is part of a wallet (e.g., Apple Pay or Google Pay), contains details about the wallet. */
    wallet: {
      /** Information specific to an Amex Express Checkout wallet. */
      amex_express_checkout?: Record<string, unknown> | null;
      /** Information specific to an Apple Pay wallet. */
      apple_pay?: Record<string, unknown> | null;
      /** Dynamic last 4 digits for wallets that mask the underlying card number. */
      dynamic_last4?: string | null;
      /** Information specific to a Google Pay wallet. */
      google_pay?: Record<string, unknown> | null;
      /** Information specific to a Link wallet. */
      link?: Record<string, unknown> | null;
      /** Information specific to a Masterpass wallet. */
      masterpass?: Record<string, unknown> | null;
      /** Information specific to a Yorlet OneMove wallet. */
      onemove?: {
        /** Which party pays Yorlet's OneMove service fee for this transaction, resolved from the account's OneMove fee election. */
        fees_payer: "account" | "consumer";
      } | null;
      /** Information specific to a Samsung Pay wallet. */
      samsung_pay?: Record<string, unknown> | null;
      /** Information specific to a Visa Checkout wallet. */
      visa_checkout?: Record<string, unknown> | null;
      /** The type of wallet used. */
      type: "amex_express_checkout" | "apple_pay" | "google_pay" | "link" | "masterpass" | "onemove" | "samsung_pay" | "visa_checkout";
    } | null;
  };
} | {
  /** Unique identifier for the object. */
  id: string;
  /** Time at which the object was created. Measured in seconds since the Unix epoch. */
  created: number;
  /** The account that the object belongs to. Only returned if the request is made with a valid Yorlet-Context header. */
  account?: string;
  /** Only returned if the object has been deleted. */
  deleted?: boolean;
  object: "payment_method";
  /** Billing information associated with the payment method. */
  billing_details: {
    /** Billing address for the payment method. */
    address: {
      line1?: string | null;
      line2?: string | null;
      city?: string | null;
      country?: string | null;
      postal_code?: string | null;
      state?: string | null;
    } | null;
    /** Email address for the payment method. */
    email: string | null;
    /** Full name for the payment method. */
    name: string | null;
    /** Billing phone number associated with the payment method. */
    phone: string | null;
  } | null;
  /** The customer this payment method is attached to. */
  customer: string | Customer | DeletedObject;
  /** The Direct Debit mandate associated with this payment method, if any. */
  mandate: {
    /** The status of the mandate on the underlying payment network. */
    network_status?: string | null;
    /** The unique reference of the mandate. */
    reference?: string | null;
    /** The hosted URL of the mandate document. */
    url?: string | null;
  } | null;
  /** The current status of the payment method. */
  status: "chargeable" | "pending" | "failed";
  /** The type of the payment method. */
  type: "direct_transfer";
  /** Information about the direct transfer payment method. */
  direct_transfer: {
    /** Free-text instructions describing how to make the manual transfer. */
    manual_transfer_details: string | null;
  };
} | {
  /** Unique identifier for the object. */
  id: string;
  /** Time at which the object was created. Measured in seconds since the Unix epoch. */
  created: number;
  /** The account that the object belongs to. Only returned if the request is made with a valid Yorlet-Context header. */
  account?: string;
  /** Only returned if the object has been deleted. */
  deleted?: boolean;
  object: "payment_method";
  /** Billing information associated with the payment method. */
  billing_details: {
    /** Billing address for the payment method. */
    address: {
      line1?: string | null;
      line2?: string | null;
      city?: string | null;
      country?: string | null;
      postal_code?: string | null;
      state?: string | null;
    } | null;
    /** Email address for the payment method. */
    email: string | null;
    /** Full name for the payment method. */
    name: string | null;
    /** Billing phone number associated with the payment method. */
    phone: string | null;
  } | null;
  /** The customer this payment method is attached to. */
  customer: string | Customer | DeletedObject;
  /** The Direct Debit mandate associated with this payment method, if any. */
  mandate: {
    /** The status of the mandate on the underlying payment network. */
    network_status?: string | null;
    /** The unique reference of the mandate. */
    reference?: string | null;
    /** The hosted URL of the mandate document. */
    url?: string | null;
  } | null;
  /** The current status of the payment method. */
  status: "chargeable" | "pending" | "failed";
  /** The type of the payment method. */
  type: "gbp_credit_transfer";
} | {
  /** Unique identifier for the object. */
  id: string;
  /** Time at which the object was created. Measured in seconds since the Unix epoch. */
  created: number;
  /** The account that the object belongs to. Only returned if the request is made with a valid Yorlet-Context header. */
  account?: string;
  /** Only returned if the object has been deleted. */
  deleted?: boolean;
  object: "payment_method";
  /** Billing information associated with the payment method. */
  billing_details: {
    /** Billing address for the payment method. */
    address: {
      line1?: string | null;
      line2?: string | null;
      city?: string | null;
      country?: string | null;
      postal_code?: string | null;
      state?: string | null;
    } | null;
    /** Email address for the payment method. */
    email: string | null;
    /** Full name for the payment method. */
    name: string | null;
    /** Billing phone number associated with the payment method. */
    phone: string | null;
  } | null;
  /** The customer this payment method is attached to. */
  customer: string | Customer | DeletedObject;
  /** The Direct Debit mandate associated with this payment method, if any. */
  mandate: {
    /** The status of the mandate on the underlying payment network. */
    network_status?: string | null;
    /** The unique reference of the mandate. */
    reference?: string | null;
    /** The hosted URL of the mandate document. */
    url?: string | null;
  } | null;
  /** The current status of the payment method. */
  status: "chargeable" | "pending" | "failed";
  /** The type of the payment method. */
  type: "pay_by_bank";
} | {
  /** Unique identifier for the object. */
  id: string;
  /** Time at which the object was created. Measured in seconds since the Unix epoch. */
  created: number;
  /** The account that the object belongs to. Only returned if the request is made with a valid Yorlet-Context header. */
  account?: string;
  /** Only returned if the object has been deleted. */
  deleted?: boolean;
  object: "payment_method";
  /** Billing information associated with the payment method. */
  billing_details: {
    /** Billing address for the payment method. */
    address: {
      line1?: string | null;
      line2?: string | null;
      city?: string | null;
      country?: string | null;
      postal_code?: string | null;
      state?: string | null;
    } | null;
    /** Email address for the payment method. */
    email: string | null;
    /** Full name for the payment method. */
    name: string | null;
    /** Billing phone number associated with the payment method. */
    phone: string | null;
  } | null;
  /** The customer this payment method is attached to. */
  customer: string | Customer | DeletedObject;
  /** The Direct Debit mandate associated with this payment method, if any. */
  mandate: {
    /** The status of the mandate on the underlying payment network. */
    network_status?: string | null;
    /** The unique reference of the mandate. */
    reference?: string | null;
    /** The hosted URL of the mandate document. */
    url?: string | null;
  } | null;
  /** The current status of the payment method. */
  status: "chargeable" | "pending" | "failed";
  /** The type of the payment method. */
  type: "sepa_debit";
  /** Information about the SEPA Direct Debit payment method. */
  sepa_debit: {
    /** Bank code of the bank associated with the bank account. */
    bank_code: string | null;
    /** Branch code of the bank associated with the bank account. */
    branch_code: string | null;
    /** Two-letter ISO code representing the country of the bank account. */
    country: string | null;
    /** Uniquely identifies this particular bank account. */
    fingerprint: string | null;
    /** Last four characters of the IBAN. */
    last4: string | null;
  };
} | {
  /** Unique identifier for the object. */
  id: string;
  /** Time at which the object was created. Measured in seconds since the Unix epoch. */
  created: number;
  /** The account that the object belongs to. Only returned if the request is made with a valid Yorlet-Context header. */
  account?: string;
  /** Only returned if the object has been deleted. */
  deleted?: boolean;
  object: "payment_method";
  /** Billing information associated with the payment method. */
  billing_details: {
    /** Billing address for the payment method. */
    address: {
      line1?: string | null;
      line2?: string | null;
      city?: string | null;
      country?: string | null;
      postal_code?: string | null;
      state?: string | null;
    } | null;
    /** Email address for the payment method. */
    email: string | null;
    /** Full name for the payment method. */
    name: string | null;
    /** Billing phone number associated with the payment method. */
    phone: string | null;
  } | null;
  /** The customer this payment method is attached to. */
  customer: string | Customer | DeletedObject;
  /** The Direct Debit mandate associated with this payment method, if any. */
  mandate: {
    /** The status of the mandate on the underlying payment network. */
    network_status?: string | null;
    /** The unique reference of the mandate. */
    reference?: string | null;
    /** The hosted URL of the mandate document. */
    url?: string | null;
  } | null;
  /** The current status of the payment method. */
  status: "chargeable" | "pending" | "failed";
  /** The type of the payment method. */
  type: "wechat_pay";
};

export type PaymentSession = {
  /** Unique identifier for the object. */
  id: string;
  /** Time at which the object was created. Measured in seconds since the Unix epoch. */
  created: number;
  /** The account that the object belongs to. Only returned if the request is made with a valid Yorlet-Context header. */
  account?: string;
  /** Only returned if the object has been deleted. */
  deleted?: boolean;
  object: "payment_session";
  /** The amount of the payment session, in the smallest currency unit. */
  amount: number;
  /** The URL the customer is sent to if they leave the hosted page without paying. Any `{SESSION_ID}` in the URL is replaced with the payment session ID. */
  cancel_url: string | null;
  /** Three-letter ISO currency code, in lowercase. Must be a supported currency. */
  currency: string;
  /** The customer the payment session is for. */
  customer: string | Record<string, unknown>;
  /** An arbitrary string attached to the object. Often useful for displaying to users. */
  description: string | null;
  /** Set of key-value pairs that you can attach to an object. This can be useful for storing additional information about the object in a structured format. */
  metadata?: Record<string, string> | null;
  /** The mode of the payment session. */
  mode: "payment";
  /** The payment method types allowed for this session. */
  payment_method_types: string[];
  /** The reporting type used to categorize this payment session. */
  reporting_type: string | null;
  /** The URL the customer is sent to after paying. Any `{SESSION_ID}` in the URL is replaced with the payment session ID. */
  return_url: string | null;
  /** The status of the payment session. */
  status: "paid" | "unpaid" | "canceled";
  /** The transaction created for this payment session. */
  transaction: string | Record<string, unknown>;
  /** The hosted URL of the payment session. */
  url: string | null;
};

export type Refund = {
  /** Unique identifier for the object. */
  id: string;
  /** Time at which the object was created. Measured in seconds since the Unix epoch. */
  created: number;
  /** The account that the object belongs to. Only returned if the request is made with a valid Yorlet-Context header. */
  account?: string;
  /** Only returned if the object has been deleted. */
  deleted?: boolean;
  object: "refund";
  /** Acquirer reference number (ARN) the card network assigned to the refund. The customer can give it to their bank to trace the refund. Only set for card refunds, once the network makes it available. */
  acquirer_reference_number: string | null;
  /** Amount, in the smallest currency unit, that was refunded. */
  amount: number;
  /** Balance transaction that describes the impact of this refund on your account balance. */
  balance_transaction: {
    /** Unique identifier for the object. */
    id: string;
    /** Time at which the object was created. Measured in seconds since the Unix epoch. */
    created: number;
    /** The account that the object belongs to. Only returned if the request is made with a valid Yorlet-Context header. */
    account?: string;
    /** Only returned if the object has been deleted. */
    deleted?: boolean;
    object: "balance_transaction";
    /** Gross amount of the transaction, in the smallest currency unit (e.g. cents). */
    amount: number;
    /** The date on which the transaction balance becomes available in the Yorlet balance. */
    available_on: number | null;
    /** Three-letter ISO currency code, in lowercase. Must be a supported currency. */
    currency: string;
    /** An arbitrary string attached to the object. Often useful for displaying to users. */
    description: string | null;
    /** The fees paid for this transaction. */
    fee: number;
    /** A breakdown of the fees applied to this transaction. */
    fee_details: {
      /** The amount of the fee, in the smallest currency unit. */
      amount: number;
      /** A description of the fee. */
      description: string;
      /** The amount of tax included in the fee. */
      tax: number;
      /** The tax percentage applied to the fee. */
      tax_percent: number;
      /** The type of the fee. */
      type: string;
    }[];
    /** Net amount of the transaction, in the smallest currency unit. */
    net: number;
    /** The ID of the payout the transaction is associated with. */
    payout: string | null;
    /** The Yorlet object the transaction is associated with. */
    source: string | null;
    /** The type of source object the transaction is associated with. */
    source_object: string | null;
    /** The type of the balance transaction. */
    type: "adjustment" | "charge" | "fee" | "payment" | "payout" | "refund" | "transfer";
  } | string | null;
  /** Three-letter ISO currency code, in lowercase. Must be a supported currency. */
  currency: string;
  /** The customer the refund is for. */
  customer: Customer | string | DeletedObject;
  /** An arbitrary string attached to the object. Often useful for displaying to users. */
  description: string | null;
  /** Set of key-value pairs that you can attach to an object. This can be useful for storing additional information about the object in a structured format. */
  metadata?: Record<string, string> | null;
  /** Reason for the refund. */
  reason: string | null;
  /** Free-text reason description for the refund. */
  reason_description: string | null;
  /** Whether the transfer associated with the original transaction should be reversed. */
  reverse_transfer: boolean;
  /** Status of the refund. */
  status: string;
  /** ID of the transaction that was refunded. */
  transaction: string;
};

export type Transaction = {
  /** Unique identifier for the object. */
  id: string;
  /** Time at which the object was created. Measured in seconds since the Unix epoch. */
  created: number;
  /** The account that the object belongs to. Only returned if the request is made with a valid Yorlet-Context header. */
  account?: string;
  /** Only returned if the object has been deleted. */
  deleted?: boolean;
  object: "transaction";
  /** The amount of the transaction in the smallest currency unit (e.g. cents). */
  amount: number;
  /** The amount that has been refunded for this transaction. */
  amount_refunded: number;
  /** The ID of the application the transaction is associated with. */
  application: string | null;
  /** The balance transaction associated with this transaction. */
  balance_transaction: string | Record<string, unknown> | null;
  /** Controls when the funds will be captured from the customer. */
  capture_method: "automatic" | "manual" | null;
  /** The client secret used to complete the transaction on the client side. */
  client_secret: string | null;
  /** The time at which the transaction was confirmed. */
  confirmed_at: number | null;
  /** Three-letter ISO currency code, in lowercase. Must be a supported currency. */
  currency: string;
  /** The customer the transaction is for. */
  customer: string | Record<string, unknown>;
  /** An arbitrary string attached to the object. Often useful for displaying to users. */
  description: string | null;
  /** The dispute associated with the transaction, if any. */
  dispute: string | Record<string, unknown> | null;
  /** Whether the transaction has been disputed by the customer. */
  disputed?: boolean;
  /** The invoice the transaction was created to pay, if any. */
  invoice: string | Record<string, unknown> | null;
  /** The most recent payment error encountered when attempting the transaction. */
  last_payment_error: {
    /** The code of the latest payment error. */
    code: string | null;
    /** The Unix timestamp of the last payment error. */
    failed_at: number | null;
    /** The message of the latest payment error. */
    message: string | null;
  } | null;
  /** Set of key-value pairs that you can attach to an object. This can be useful for storing additional information about the object in a structured format. */
  metadata?: Record<string, string> | null;
  /** The next action required to complete the transaction, if any. */
  next_action: {
    type: "redirect_to_url";
    /** Information needed to redirect the customer to complete the next action. */
    redirect_to_url: {
      /** The URL to redirect the customer to in order to complete the next action. */
      url: string;
    };
  } | {
    type: "use_yorlet_sdk";
    /** Data used by the Yorlet SDK to complete the next action. */
    use_yorlet_sdk: {
      /** The ID of the payment initiation used to complete the next action. */
      payment_initiation: string;
      /** The kind of Yorlet SDK action required to complete the next step. */
      type: "payment_initiation";
    };
  } | {
    type: "terminal";
    /** Information needed to complete the next action on a terminal. */
    terminal: {
      /** The current status of the terminal next action. */
      status: "awaiting_response";
    };
  } | {
    type: "use_stripe_sdk";
    /** Data used by the Stripe SDK to complete the next action. */
    use_stripe_sdk: Record<string, unknown>;
  } | {
    type: "wechat_pay_display_qr_code";
    /** Data used by the WeChat Pay Display QR Code SDK to complete the next action. */
    wechat_pay_display_qr_code: Record<string, unknown>;
  } | null;
  /** The time at which the transaction was paid. */
  paid_at: number | null;
  /** The payment method used or to be used to complete the transaction. */
  payment_method: string | Record<string, unknown> | null;
  /** The payment method types allowed for this transaction. */
  payment_method_types: string[];
  /** The payment session associated with this transaction, if any. */
  payment_session: string | Record<string, unknown> | null;
  /** Details about the processing state of the transaction. */
  processing: {
    /** The payment method type that is currently processing. */
    type: "bacs_debit";
    /** Processing details specific to a Bacs Direct Debit transaction. */
    bacs_debit: {
      /** Timings related to the Bacs Direct Debit processing. */
      timings: {
        /** The time at which the customer will be debited. */
        customer_debit_at: number;
        /** The time at which the funds will be settled. */
        settlement_at: number;
      };
    };
  } | null;
  /** The URL of the hosted receipt for this transaction. */
  receipt_url: string | null;
  /** Whether the transaction has been fully refunded. */
  refunded?: boolean;
  /** The reporting type used to categorize this transaction. */
  reporting_type: string;
  /** The status of the transaction. */
  status: "requires_payment_method" | "requires_confirmation" | "requires_action" | "processing" | "canceled" | "succeeded";
  /** A string identifier that groups together transactions for a single transfer. */
  transfer_group: string | null;
};

export type TerminalLocation = {
  /** Unique identifier for the object. */
  id: string;
  /** Time at which the object was created. Measured in seconds since the Unix epoch. */
  created: number;
  /** The account that the object belongs to. Only returned if the request is made with a valid Yorlet-Context header. */
  account?: string;
  /** Only returned if the object has been deleted. */
  deleted?: boolean;
  object: "terminal.location";
  /** The physical address of the location. */
  address: {
    line1?: string | null;
    line2?: string | null;
    city?: string | null;
    country?: string | null;
    postal_code?: string | null;
    state?: string | null;
  };
  /** A name for the location that is displayed to customers. */
  display_name: string;
  /** Marketing details displayed for the location. */
  marketing: {
    /** The location's brand details. */
    brand: {
      /** The brand color for the location, as a hex code. */
      color: string | null;
      /** The ID of the file used as the brand icon for the location. */
      icon: string | null;
    };
    /** A marketing description for the location. */
    description: string | null;
    /** The ID of the file used as the featured photo for the location. */
    featured_photo: string | null;
    /** IDs of additional photos used to market the location. */
    photos: string[];
  };
  /** Set of key-value pairs that you can attach to an object. This can be useful for storing additional information about the object in a structured format. */
  metadata?: Record<string, string> | null;
  /** A more specific subtype categorisation for the location. */
  subtype: "bar" | "brewery" | "coffee_shop" | "quick_service" | "restaurant" | "food_court" | "bakery" | "clothing" | "home" | "grocery" | "event_venue" | "nightclub" | "professional_services" | "reception" | null;
  /** The category of the location. */
  type: "food_and_beverage" | "retail" | "entertainment" | "services" | "building_services";
};

export type TerminalOffer = {
  /** Unique identifier for the object. */
  id: string;
  /** Time at which the object was created. Measured in seconds since the Unix epoch. */
  created: number;
  /** The account that the object belongs to. Only returned if the request is made with a valid Yorlet-Context header. */
  account?: string;
  /** Only returned if the object has been deleted. */
  deleted?: boolean;
  object: "terminal.offer";
  /** Details about the complimentary item offered. Required when `type` is `complimentary_item`. */
  complimentary_item: {
    /** The type of complimentary item that is being offered. */
    type: "drink" | "menu_item";
  } | null;
  /** Details about the discount offered. Required when `type` is `discount`. */
  discount: {
    /** The amount, in cents, that will be discounted from the customer’s spend. */
    amount_off?: number;
    /** The minimum spend, in cents, required to redeem the discount. */
    min_spend?: number;
    /** The percentage discount to apply to the customer’s spend. */
    percent_off?: number;
  } | null;
  /** The date and time at which the offer expires. */
  expires_at: number | null;
  /** The location the offer applies to. */
  location: string | Record<string, unknown>;
  /** The maximum number of times the offer can be redeemed. */
  max_redemptions: number | null;
  /** A name for the offer. */
  name: string;
  /** The status of the offer. */
  status: "active" | "inactive" | "expired";
  /** The terms of service that apply to the offer. */
  terms_of_service: {
    /** The terms of service text shown to customers redeeming the offer. */
    text: string | null;
  };
  /** A trigger that automatically grants the offer when an event occurs. */
  trigger: {
    /** The event that triggers the offer becoming available. */
    type: "move_in";
  } | null;
  /** The type of the offer. */
  type: "complimentary_item" | "discount";
};

/** An object that has been deleted. */
export type DeletedObject = {
  /** Unique identifier for the deleted object. */
  id: string;
  /** The type of the deleted object, when returned. */
  object?: string;
  /** Always `true`. */
  deleted: true;
};

/** Returned with a 4xx or 5xx status when a request fails. */
export type Error = {
  error: {
    /** The type of error. Each type maps to one HTTP status code. */
    type: "bad_request" | "invalid_request" | "not_found" | "internal_server_error" | "unauthorized" | "payment_error" | "forbidden" | "lock_timeout" | "rate_limit_exceeded" | "invite_expired" | "invite_pending" | "exceeded_limit" | "conflict" | "unprocessable_entity" | "provider_error";
    /** For some errors, a short string that says more about what went wrong, such as `ai_plan_required`, `ai_premium_required`, `ai_usage_limit`. */
    code?: string;
    /** A human-readable message with more details about the error. */
    message: string;
    /** For validation errors, the parameter the error relates to. */
    path?: string;
  };
};

/** Cancel an account collection subscription */
export type AccountCollectionSubscriptionsCancelParams = {
  /** The identifier of the object. */
  id: string;
};
export type AccountCollectionSubscriptionsCancelResponse = AccountCollectionSubscription;

/** Create an account collection subscription */
export type AccountCollectionSubscriptionsCreateParams = {
  /** The data used to create account collections on each billing cycle. */
  account_collection_data: {
    /** A positive integer representing the amount of the account collection, in the smallest currency unit. */
    amount: number;
    /** Three-letter ISO currency code, in lowercase. Must be a supported currency. */
    currency: "gbp" | "usd" | "eur" | "sek";
    /** An arbitrary string attached to the object. Often useful for displaying to users. */
    description: string;
    /** The ID of the destination owner the collected funds are sent to. */
    destination?: string;
    /** Details about the expense being collected. Required when `type` is `expense`. */
    expense?: {
      /** The category code for the expense. */
      code: "compliance" | "council_tax" | "ground_rent" | "insurance" | "maintenance" | "utilities" | "other";
      /** Further description of the expense. */
      description?: string;
    };
    /** Details about the fee being collected. Required when `type` is `fee`. */
    fee?: {
      /** The category code for the fee. */
      code: "management_fee" | "tenant_find_fee" | "renewal_fee" | "rent_review_fee";
      /** The discount applied to the fee. */
      discount?: {
        /** The timestamp at which the fee discount ends. */
        end?: number | null;
        /** The percentage discount applied to the fee. */
        percent_off: number;
      } | null;
    };
    /** How the tax is computed in relation to the amount. */
    tax_behavior?: "exclusive" | "inclusive";
    /** The tax percentage to apply to the account collection. */
    tax_percent?: number;
    /** The type of the account collection. */
    type: "expense" | "fee" | "service_charge" | "non_resident_tax";
    /** The ID of the unit the account collection is for. */
    unit?: string;
    /** The workspace the resulting collection should belong to. */
    workspace?: string;
  };
  /** The total number of billing cycles the subscription runs for. Use 0 for unlimited. */
  billing_cycles: number;
  /** The billing interval for the subscription. */
  interval: "month" | "week";
  /** The number of intervals between each billing cycle. */
  interval_count: number;
  /** Set of key-value pairs that you can attach to an object. This can be useful for storing additional information about the object in a structured format. */
  metadata?: Record<string, string> | null;
  /** The ID of the owner to create the subscription for. */
  owner: string;
  /** The start date of the subscription. */
  start_date?: number;
};
export type AccountCollectionSubscriptionsCreateResponse = AccountCollectionSubscription;

/** List all account collection subscriptions */
export type AccountCollectionSubscriptionsListParams = {
  /** A limit on the number of objects to be returned, between 1 and 50. Defaults to 20. */
  limit?: number;
  /** The page of results to return, starting at 0. The API skips `offset * limit` objects. Use `has_more` on the response to know when to stop. */
  offset?: number;
  /** Specifies which fields in the response should be expanded. */
  expand?: string[];
  /** Fields to include that the object leaves out unless asked for, such as `applicants` on an application. */
  include?: string[];
};
export type AccountCollectionSubscriptionsListResponse = {
  /** Total number of items in the list. */
  count: number;
  /** Whether more items are available. */
  has_more: boolean;
  object: "list";
  data: AccountCollectionSubscription[];
};

/** Retrieve an account collection subscription */
export type AccountCollectionSubscriptionsRetrieveParams = {
  /** The identifier of the object. */
  id: string;
  /** Specifies which fields in the response should be expanded. */
  expand?: string[];
  /** Fields to include that the object leaves out unless asked for, such as `applicants` on an application. */
  include?: string[];
};
export type AccountCollectionSubscriptionsRetrieveResponse = AccountCollectionSubscription | DeletedObject;

/** Approve an account collection */
export type AccountCollectionsApproveParams = {
  /** The identifier of the object. */
  id: string;
};
export type AccountCollectionsApproveResponse = AccountCollection;

/** Cancel an account collection */
export type AccountCollectionsCancelParams = {
  /** The identifier of the object. */
  id: string;
};
export type AccountCollectionsCancelResponse = AccountCollection;

/** Create an account collection */
export type AccountCollectionsCreateParams = {
  /** A positive integer representing the amount of the account collection, in the smallest currency unit. */
  amount: number;
  /** Whether the account collection is automatically progressed through its lifecycle. */
  auto_advance?: boolean;
  /** The date the account collection becomes available for collection. */
  available_on?: number;
  /** Three-letter ISO currency code, in lowercase. Must be a supported currency. */
  currency: "gbp" | "usd" | "eur" | "sek";
  /** An arbitrary string attached to the object. Often useful for displaying to users. */
  description: string;
  /** The ID of the destination owner the collected funds are sent to. */
  destination?: string;
  /** The platform fee percentage applied to the destination payment. */
  destination_platform_fee?: number;
  /** Details about the expense being collected. Required when `type` is `expense`. */
  expense?: {
    /** The category code for the expense. */
    code: "compliance" | "council_tax" | "ground_rent" | "insurance" | "maintenance" | "utilities" | "other";
    /** Further description of the expense. */
    description?: string;
  };
  /** Documents to attach to the account collection. */
  documents?: {
    /** The ID of the invoice document file to attach to the collection. */
    invoice_file?: string;
  };
  /** Set of key-value pairs that you can attach to an object. This can be useful for storing additional information about the object in a structured format. */
  metadata?: Record<string, string> | null;
  /** The ID of the owner the account collection is collected from. */
  owner: string;
  /** The ID of the owner payout to settle the collection against. */
  owner_payout?: string;
  /** The period this account collection covers. */
  period?: {
    /** The end of the period this collection covers. */
    end?: number;
    /** The start of the period this collection covers. */
    start?: number;
  };
  /** External references for this account collection. */
  references?: {
    /** External invoice number to reference for this collection. */
    invoice_number?: string;
    /** External purchase order number to reference for this collection. */
    po_number?: string;
  };
  /** How the tax is computed in relation to the amount. */
  tax_behavior?: "exclusive" | "inclusive";
  /** The tax percentage to apply to the account collection. */
  tax_percent?: number;
  /** The ID of the unit the account collection is for. */
  unit?: string;
  /** Details about the fee being collected. Required when `type` is `fee`. */
  fee?: {
    /** The category code for the fee. */
    code: "management_fee" | "tenant_find_fee" | "renewal_fee" | "rent_review_fee";
  };
  /** The type of the account collection. */
  type: "expense" | "fee" | "service_charge";
};
export type AccountCollectionsCreateResponse = AccountCollection;

/** List all account collections */
export type AccountCollectionsListParams = {
  /** A limit on the number of objects to be returned, between 1 and 50. Defaults to 20. */
  limit?: number;
  /** The page of results to return, starting at 0. The API skips `offset * limit` objects. Use `has_more` on the response to know when to stop. */
  offset?: number;
  /** Specifies which fields in the response should be expanded. */
  expand?: string[];
  /** Fields to include that the object leaves out unless asked for, such as `applicants` on an application. */
  include?: string[];
};
export type AccountCollectionsListResponse = {
  /** Total number of items in the list. */
  count: number;
  /** Whether more items are available. */
  has_more: boolean;
  object: "list";
  data: AccountCollection[];
};

/** Retrieve an account collection */
export type AccountCollectionsRetrieveParams = {
  /** The identifier of the object. */
  id: string;
  /** Specifies which fields in the response should be expanded. */
  expand?: string[];
  /** Fields to include that the object leaves out unless asked for, such as `applicants` on an application. */
  include?: string[];
};
export type AccountCollectionsRetrieveResponse = AccountCollection | DeletedObject;

/** Create an application configuration */
export type ApplicationConfigurationsCreateParams = {
  /** The name of the application configuration. */
  name: string;
  /** The steps of the application configuration. */
  steps: ({
    /** The unique identifier of the step. */
    id: string;
    /** The identifier of the next step in the configuration. */
    next_step: string | null;
    /** The type of the step. */
    type: "advance_rent";
  } | {
    /** The unique identifier of the step. */
    id: string;
    /** The identifier of the next step in the configuration. */
    next_step: string | null;
    /** The type of the step. */
    type: "checkout_session";
    /** Applicant-facing copy for the checkout step. Falls back to the default checkout wording when omitted. */
    checkout_session?: {
      /** Applicant-facing name for this step. Replaces "Checkout" in the application menu and step heading. For example, "Gym Membership". */
      name?: string;
      /** Applicant-facing sentence shown before the applicant leaves the application. Replaces "You will be taken to a secure page to complete your checkout, then brought back to this application." */
      message?: string;
    };
  } | {
    /** The unique identifier of the step. */
    id: string;
    /** The type of the step. */
    type: "completion";
    /** The completion settings for the step. */
    completion: {
      /** The completion behavior for the step. */
      behavior: "automatic" | "manual";
      /** The rent collection method for the tenancy. */
      collection_method?: "charge_automatically" | "send_invoice";
      /** The tenancy behaviour at end of term. */
      tenancy_behaviour?: "roll" | "complete";
      /** The credit note behaviour for tenancy revisions. */
      credit_note?: "none" | "out_of_band" | "customer_balance";
    };
  } | {
    /** The unique identifier of the step. */
    id: string;
    /** The identifier of the next step in the configuration. */
    next_step: string | null;
    /** The type of the step. */
    type: "contract";
    /** The contract settings for the application configuration step. */
    contract?: {
      /** The contract template IDs that can be used at this step. */
      contract_templates?: string[];
      /** Whether the owner signature is required when signing the contract. */
      owner_signature_required?: boolean;
      /** Whether to send an email notification to the owner when the contract has been signed. */
      send_owner_contract?: boolean;
      /** The break clause data. */
      break_clause?: {
        /** The break clause terms. */
        terms: string | null;
      };
    };
  } | {
    /** The unique identifier of the step. */
    id: string;
    /** The identifier of the next step in the configuration. */
    next_step: string | null;
    /** The type of the step. */
    type: "deposit";
  } | {
    /** The unique identifier of the step. */
    id: string;
    /** The identifier of the next step in the configuration. */
    next_step: string | null;
    /** The type of the step. */
    type: "holding_fee";
  } | {
    /** The unique identifier of the step. */
    id: string;
    /** The identifier of the next step in the configuration. */
    next_step: string | null;
    /** The type of the step. */
    type: "network_check";
  } | {
    /** The unique identifier of the step. */
    id: string;
    /** The identifier of the next step in the configuration. */
    next_step: string | null;
    /** The type of the step. */
    type: "partial_payment";
  } | {
    /** The unique identifier of the step. */
    id: string;
    /** The identifier of the next step in the configuration. */
    next_step: string | null;
    /** The type of the step. */
    type: "payment_method";
    /** The payment method settings for the application configuration step. */
    payment_method?: {
      /** The rent collection method for the tenancy. */
      collection_method?: "charge_automatically" | "send_invoice";
    };
  } | {
    /** The unique identifier of the step. */
    id: string;
    /** The identifier of the next step in the configuration. */
    next_step: string | null;
    /** The type of the step. */
    type: "pre_qualification";
  } | {
    /** The unique identifier of the step. */
    id: string;
    /** The identifier of the next step in the configuration. */
    next_step: string | null;
    type: "referencing";
    /** The referencing settings for the application configuration step. */
    referencing?: {
      /** The automatic reference settings. */
      automatic_reference?: {
        /** Whether the automatic reference is enabled. */
        enabled: boolean;
        /** The provider to use with automatic referencing. */
        provider: "advance_rent" | "canopy" | "homelet" | "let_alliance";
      };
    };
  } | {
    /** The unique identifier of the step. */
    id: string;
    /** The identifier of the next step in the configuration. */
    next_step: string | null;
    /** The type of the step. */
    type: "verification_session";
    /** Default verification types pre-filled for each applicant when an application is created from this configuration. */
    verification_session?: {
      /** The verification types to pre-fill for each applicant. */
      types: ("identity" | "right_to_rent")[];
    };
  } | {
    /** The unique identifier of the step. */
    id: string;
    /** The identifier of the next step in the configuration. */
    next_step: string | null;
    type: "waitpoint";
    /** The waitpoint settings for the application configuration step. */
    waitpoint?: {
      /** The name of the waitpoint. */
      name: string;
    };
  })[];
  /** Whether the application configuration is active. */
  active?: boolean;
};
export type ApplicationConfigurationsCreateResponse = ApplicationConfiguration;

/** List all application configurations */
export type ApplicationConfigurationsListParams = {
  /** A limit on the number of objects to be returned, between 1 and 50. Defaults to 20. */
  limit?: number;
  /** The page of results to return, starting at 0. The API skips `offset * limit` objects. Use `has_more` on the response to know when to stop. */
  offset?: number;
  /** Specifies which fields in the response should be expanded. */
  expand?: string[];
  /** Fields to include that the object leaves out unless asked for, such as `applicants` on an application. */
  include?: string[];
};
export type ApplicationConfigurationsListResponse = {
  /** Total number of items in the list. */
  count: number;
  /** Whether more items are available. */
  has_more: boolean;
  object: "list";
  data: ApplicationConfiguration[];
};

/** Retrieve an application configuration */
export type ApplicationConfigurationsRetrieveParams = {
  /** The identifier of the object. */
  id: string;
  /** Specifies which fields in the response should be expanded. */
  expand?: string[];
  /** Fields to include that the object leaves out unless asked for, such as `applicants` on an application. */
  include?: string[];
};
export type ApplicationConfigurationsRetrieveResponse = ApplicationConfiguration | DeletedObject;

/** Update an application configuration */
export type ApplicationConfigurationsUpdateParams = {
  /** The identifier of the object. */
  id: string;
  /** Whether the application configuration is active. */
  active?: boolean;
  /** The name of the application configuration. */
  name?: string;
  /** The steps of the application configuration. */
  steps?: ({
    /** The unique identifier of the step. */
    id: string;
    /** The identifier of the next step in the configuration. */
    next_step: string | null;
    /** The type of the step. */
    type: "advance_rent";
  } | {
    /** The unique identifier of the step. */
    id: string;
    /** The identifier of the next step in the configuration. */
    next_step: string | null;
    /** The type of the step. */
    type: "checkout_session";
    /** Applicant-facing copy for the checkout step. Falls back to the default checkout wording when omitted. */
    checkout_session?: {
      /** Applicant-facing name for this step. Replaces "Checkout" in the application menu and step heading. For example, "Gym Membership". */
      name?: string;
      /** Applicant-facing sentence shown before the applicant leaves the application. Replaces "You will be taken to a secure page to complete your checkout, then brought back to this application." */
      message?: string;
    };
  } | {
    /** The unique identifier of the step. */
    id: string;
    /** The type of the step. */
    type: "completion";
    /** The completion settings for the step. */
    completion: {
      /** The completion behavior for the step. */
      behavior: "automatic" | "manual";
      /** The rent collection method for the tenancy. */
      collection_method?: "charge_automatically" | "send_invoice";
      /** The tenancy behaviour at end of term. */
      tenancy_behaviour?: "roll" | "complete";
      /** The credit note behaviour for tenancy revisions. */
      credit_note?: "none" | "out_of_band" | "customer_balance";
    };
  } | {
    /** The unique identifier of the step. */
    id: string;
    /** The identifier of the next step in the configuration. */
    next_step: string | null;
    /** The type of the step. */
    type: "contract";
    /** The contract settings for the application configuration step. */
    contract?: {
      /** The contract template IDs that can be used at this step. */
      contract_templates?: string[];
      /** Whether the owner signature is required when signing the contract. */
      owner_signature_required?: boolean;
      /** Whether to send an email notification to the owner when the contract has been signed. */
      send_owner_contract?: boolean;
      /** The break clause data. */
      break_clause?: {
        /** The break clause terms. */
        terms: string | null;
      };
    };
  } | {
    /** The unique identifier of the step. */
    id: string;
    /** The identifier of the next step in the configuration. */
    next_step: string | null;
    /** The type of the step. */
    type: "deposit";
  } | {
    /** The unique identifier of the step. */
    id: string;
    /** The identifier of the next step in the configuration. */
    next_step: string | null;
    /** The type of the step. */
    type: "holding_fee";
  } | {
    /** The unique identifier of the step. */
    id: string;
    /** The identifier of the next step in the configuration. */
    next_step: string | null;
    /** The type of the step. */
    type: "network_check";
  } | {
    /** The unique identifier of the step. */
    id: string;
    /** The identifier of the next step in the configuration. */
    next_step: string | null;
    /** The type of the step. */
    type: "partial_payment";
  } | {
    /** The unique identifier of the step. */
    id: string;
    /** The identifier of the next step in the configuration. */
    next_step: string | null;
    /** The type of the step. */
    type: "payment_method";
    /** The payment method settings for the application configuration step. */
    payment_method?: {
      /** The rent collection method for the tenancy. */
      collection_method?: "charge_automatically" | "send_invoice";
    };
  } | {
    /** The unique identifier of the step. */
    id: string;
    /** The identifier of the next step in the configuration. */
    next_step: string | null;
    /** The type of the step. */
    type: "pre_qualification";
  } | {
    /** The unique identifier of the step. */
    id: string;
    /** The identifier of the next step in the configuration. */
    next_step: string | null;
    type: "referencing";
    /** The referencing settings for the application configuration step. */
    referencing?: {
      /** The automatic reference settings. */
      automatic_reference?: {
        /** Whether the automatic reference is enabled. */
        enabled: boolean;
        /** The provider to use with automatic referencing. */
        provider: "advance_rent" | "canopy" | "homelet" | "let_alliance";
      };
    };
  } | {
    /** The unique identifier of the step. */
    id: string;
    /** The identifier of the next step in the configuration. */
    next_step: string | null;
    /** The type of the step. */
    type: "verification_session";
    /** Default verification types pre-filled for each applicant when an application is created from this configuration. */
    verification_session?: {
      /** The verification types to pre-fill for each applicant. */
      types: ("identity" | "right_to_rent")[];
    };
  } | {
    /** The unique identifier of the step. */
    id: string;
    /** The identifier of the next step in the configuration. */
    next_step: string | null;
    type: "waitpoint";
    /** The waitpoint settings for the application configuration step. */
    waitpoint?: {
      /** The name of the waitpoint. */
      name: string;
    };
  })[];
  /** Whether the application configuration is archived. */
  archived?: boolean;
};
export type ApplicationConfigurationsUpdateResponse = ApplicationConfiguration;

/** Create an application session */
export type ApplicationSessionsCreateParams = {
  /** The identifier of the application status (applicant) to create the session for. */
  application_status: string;
  /** Whether to send an email to the applicant with the session link. */
  send_email?: boolean;
};
export type ApplicationSessionsCreateResponse = {
  /** Unique identifier for the object. */
  id: string;
  /** Time at which the object was created. Measured in seconds since the Unix epoch. */
  created: number;
  /** The account that the object belongs to. Only returned if the request is made with a valid Yorlet-Context header. */
  account?: string;
  /** Only returned if the object has been deleted. */
  deleted?: boolean;
  object: "application_session";
  /** The identifier of the application for the session. */
  application: string | Record<string, unknown>;
  /** The identifier of the applicant for the session. */
  application_status: string | Record<string, unknown>;
  /** The identifier of the customer for the session. */
  customer: string | Record<string, unknown>;
  /** The mode of the application session. */
  mode: "classic" | "configuration";
  /** The status of the application session. */
  status: "pending" | "complete" | "canceled" | "active" | "expired";
  /** The URL of the application session hosted page. */
  url: string;
};

/** Accept an application */
export type ApplicationsAcceptParams = {
  /** The identifier of the object. */
  id: string;
  /** The IDs of the customers whose applicants must pay a deposit. */
  deposits?: string[];
  /** The IDs of the customers whose applicants must provide a guarantor. */
  guarantors?: string[];
};
export type ApplicationsAcceptResponse = Application;

/** Cancel an application */
export type ApplicationsCancelParams = {
  /** The identifier of the object. */
  id: string;
  /** The reason for canceling the application. */
  cancel_reason?: string;
  /** The description of the reason for canceling the application. */
  cancel_reason_description?: string;
  /** The behavior for the advance rent. */
  advance_rent_behavior?: "none" | "refund";
  /** The behavior for the deposit. */
  deposit_behavior?: "none" | "refund";
  /** The behavior for the holding fee. */
  holding_fee_behavior?: "recognize_revenue" | "refund";
};
export type ApplicationsCancelResponse = Application;

/** Complete an application */
export type ApplicationsCompleteParams = {
  /** The identifier of the object. */
  id: string;
};
export type ApplicationsCompleteResponse = Application;

/** Create an application */
export type ApplicationsCreateParams = {
  /** The identifier of the application configuration to create the application with. */
  application_configuration: string;
  /** The applicants for the application. */
  applicants: ({
    /** The share of rent for the applicant. */
    share_of_rent: number;
    /** The checkout session to create for the applicant when a `checkout_session` configuration step becomes current. The applicant's customer and the application's currency are used. */
    checkout_session_data?: {
      /** The consent collection object. */
      consent_collection?: {
        /** Whether to collect terms of service acceptance. */
        terms_of_service?: boolean;
      };
      /** The custom text object. Used to override the default text for a checkout session. */
      custom_text?: {
        /** The terms of service custom text object. */
        terms_of_service?: {
          /** The terms of service text to display to the customer. Can be up to 1500 characters long. */
          message: string;
        };
      };
      /** The description of the checkout session. This will be displayed to the customer. */
      description: string;
      /** Set of key-value pairs that you can attach to an object. This can be useful for storing additional information about the object in a structured format. */
      metadata?: Record<string, string> | null;
      /** The payment method types allowed for this checkout session. */
      payment_method_types?: ("autogiro" | "bacs_debit" | "card" | "card_present" | "bank_transfer" | "direct_transfer" | "gbp_credit_transfer" | "pay_by_bank" | "sepa_debit")[];
      /** The subscription data hash. */
      subscription_data: {
        /** A list of invoice items to add to invoices created by the subscription. */
        add_invoice_items?: ({
          /** The amount to be charged, represented as a whole integer if possible. */
          amount: number;
          /** Three-letter ISO currency code, in lowercase. Must be a supported currency. */
          currency: string;
          /** The description for the invoice item, to be displayed to the customer. */
          description: string;
          /** Set of key-value pairs that you can attach to an object. This can be useful for storing additional information about the object in a structured format. */
          metadata?: Record<string, string> | null;
          /** The ID of the price object. */
          price?: string;
          /** The tax percentage to use when calculating the tax amount. */
          tax_percent: number;
          /** The ID of the tax rate object. */
          tax_rate?: string;
          /** The invoice item transfer behavior. The default is automatic. */
          transfer_behavior: "automatic" | "owner" | "none";
          /** ID of the owner that will be the transfer destination. Only allowed when the invoice item transfer behavior is owner. */
          transfer_destination?: string;
          /** The type of the invoice item. */
          type: "charge" | "rent" | "product";
          /** The ID of the unit the invoice item is for. */
          unit?: string | null;
        })[] | null;
        /** The reference point that aligns future billing cycle dates. */
        billing_anchor?: number | null;
        /** Configuration for the billing anchor. */
        billing_anchor_config?: {
          /** The day of the month to anchor billing to. */
          day_of_month: number;
        } | null;
        /** The collection method for the subscription. */
        collection_method: "charge_automatically" | "send_invoice";
        /** The identifier of the coupon to apply to the subscription. The discount is included on the upcoming invoice. Pass `null` to remove the current discount. */
        coupon?: string | null;
        /** Custom fields attached to the subscription invoices. */
        custom_fields?: {
          /** The name of the custom field. */
          name: string;
          /** The value of the custom field. */
          value: string;
        }[];
        /** The number of days before the due date to attempt collection. */
        days_before_collection?: number;
        /** The number of days until the invoice is due. */
        days_until_due?: number | null;
        /** The description of the subscription. */
        description?: string;
        /** The end date of the subscription. */
        end_date?: number | null;
        /** Configuration to compute the end date of the subscription. */
        end_date_config?: {
          /** The day of the month for the end date. */
          day: number;
          /** The month for the end date. */
          month: number;
          /** The year for the end date. */
          year: number;
        } | null;
        /** Set of key-value pairs to attach to the subscription. */
        metadata?: Record<string, string> | null;
        /** The phases of the subscription. Required when interval is custom. */
        phases?: ({
          /** The start date of the phase. */
          start_date: number;
          /** The items in the phase. */
          items: ({
            /** The description of the subscription item. */
            description?: string;
            /** Set of key-value pairs to attach to the subscription item. */
            metadata?: Record<string, string> | null;
            /** The identifier of the price to use for the subscription item. */
            price?: string;
            /** The price data for the subscription item. */
            price_data: {
              /** The amount of the price. */
              amount: number;
              /** The currency of the price. */
              currency: "gbp" | "usd" | "eur" | "sek";
              /** The tax percentage to apply to the price. */
              tax_percent?: number;
            };
            /** Whether to create prorations when creating the subscription item. */
            proration_behavior?: "create_prorations" | "none";
            /** The schedule for the subscription item. */
            schedule?: {
              /** The amount for the scheduled change. */
              amount: number;
              /** The date the scheduled change takes effect. */
              effective_at?: number;
              /** Configuration to compute the effective date of the scheduled change. */
              effective_at_config?: {
                /** The day of the month the scheduled change takes effect. */
                day: number;
                /** The month the scheduled change takes effect. */
                month: number;
                /** The year the scheduled change takes effect. */
                year: number;
              };
            }[] | null;
            /** The identifier of the tax rate for the subscription item. */
            tax_rate?: string;
            /** The transfer behavior for the subscription item. */
            transfer_behavior?: "automatic" | "owner" | "none";
            /** The identifier of the connected account to transfer funds to. */
            transfer_destination?: string;
            /** The type of the subscription item. */
            type: "charge" | "rent" | "product";
            /** The identifier of the unit associated with the subscription item. */
            unit?: string | null;
          })[];
        })[] | null;
        /** The start date of the subscription. */
        start_date?: number | null;
        /** Configuration to compute the start date of the subscription. */
        start_date_config?: {
          /** The day of the month for the start date. */
          day: number;
          /** The month for the start date. */
          month: number;
          /** The year for the start date. */
          year: number;
        } | null;
        /** The identifier of the application to associate with the subscription. */
        application?: string | null;
        /** The billing interval for the subscription. Use `upfront` to bill the whole term as a single payment. */
        interval: "month" | "week" | "custom" | "upfront";
        /** The number of intervals between each billing cycle. Required when interval is not custom. */
        interval_count?: number;
        /** The invoice settings for the subscription. */
        invoice_settings?: {
          /** Custom fields to include on invoices. */
          custom_fields?: {
            /** The name of the custom field. */
            name: string;
            /** The value of the custom field. */
            value: string;
          }[] | null;
        };
        /** The items for the subscription. Required when interval is not custom. */
        items?: ({
          /** The description of the subscription item. */
          description?: string;
          /** Set of key-value pairs to attach to the subscription item. */
          metadata?: Record<string, string> | null;
          /** The identifier of the price to use for the subscription item. */
          price?: string;
          /** The price data for the subscription item. */
          price_data: {
            /** The amount of the price. */
            amount: number;
            /** The currency of the price. */
            currency: "gbp" | "usd" | "eur" | "sek";
            /** The tax percentage to apply to the price. */
            tax_percent?: number;
          };
          /** Whether to create prorations when creating the subscription item. */
          proration_behavior?: "create_prorations" | "none";
          /** The schedule for the subscription item. */
          schedule?: {
            /** The amount for the scheduled change. */
            amount: number;
            /** The date the scheduled change takes effect. */
            effective_at?: number;
            /** Configuration to compute the effective date of the scheduled change. */
            effective_at_config?: {
              /** The day of the month the scheduled change takes effect. */
              day: number;
              /** The month the scheduled change takes effect. */
              month: number;
              /** The year the scheduled change takes effect. */
              year: number;
            };
          }[] | null;
          /** The identifier of the tax rate for the subscription item. */
          tax_rate?: string;
          /** The transfer behavior for the subscription item. */
          transfer_behavior?: "automatic" | "owner" | "none";
          /** The identifier of the connected account to transfer funds to. */
          transfer_destination?: string;
          /** The type of the subscription item. */
          type: "charge" | "rent" | "product";
          /** The identifier of the unit associated with the subscription item. */
          unit?: string | null;
        })[] | null;
        /** Whether to use a future billing date for the first invoice. */
        use_future_billing_date?: boolean;
      };
      /** The account to create the checkout session in. Must be the application's account or another account in the same organisation, and defaults to the application's account. The prices and coupons in `subscription_data` must belong to this account. The checkout session, the subscription it creates, the subscription's invoices and payments, and their webhook events all belong to this account. */
      account?: string;
    } | null;
    /** The identifier of the customer to create the applicant for. */
    customer?: string;
    /** The customer data of the applicant. Must be supplied if customer is not provided. */
    customer_data?: {
      /** The customer's address. */
      address?: {
        line1?: string | null;
        line2?: string | null;
        city?: string | null;
        country?: string | null;
        postal_code?: string | null;
        state?: string | null;
      };
      /** The customer's email address. */
      email: string;
      /** The customer's full name. */
      name?: string;
      /** Legal information about the customer. */
      legal?: {
        /** The customer's date of birth. */
        dob?: {
          day: number;
          month: number;
          year: number;
        };
        /** The customer's legal first name. */
        first_name?: string;
        /** The customer's legal last name. */
        last_name?: string;
      };
      /** Set of key-value pairs that you can attach to an object. This can be useful for storing additional information about the object in a structured format. */
      metadata?: Record<string, string> | null;
      /** The customer's phone number. */
      phone?: string;
    };
    /** Whether the applicant is the lead tenant. */
    lead_tenant?: boolean;
    /** Whether the applicant is a permitted occupier. */
    permitted_occupier?: boolean;
    /** The reference data for the applicant. */
    reference_data?: {
      /** Automatic reference settings for this reference. */
      automatic_reference?: {
        /** Enabled automatic reference will automatically reference the customer with a provider. */
        enabled: boolean;
        /** The provider to use with automatic referencing. */
        provider?: "advance_rent" | "canopy" | "homelet" | "let_alliance";
      };
    };
    /** The requirements for the applicant. */
    requirements?: {
      /** Whether to collect a deposit from the applicant. */
      deposit?: boolean;
      /** Whether the applicant needs a guarantor. */
      guarantor?: boolean;
      /** Whether the applicant needs to complete pre-qualification. */
      pre_qualification?: boolean;
    };
    /** The verification session data for the applicant. */
    verification_session_data?: {
      /** The types of verifications to perform for the applicant. */
      types: ("identity" | "right_to_rent")[];
    } | null;
  })[];
  /** The subscription data for the application. */
  subscription_data: {
    /** A list of invoice items to add to invoices created by the subscription. */
    add_invoice_items?: ({
      /** The amount to be charged, represented as a whole integer if possible. */
      amount: number;
      /** Three-letter ISO currency code, in lowercase. Must be a supported currency. */
      currency: string;
      /** The description for the invoice item, to be displayed to the customer. */
      description: string;
      /** Set of key-value pairs that you can attach to an object. This can be useful for storing additional information about the object in a structured format. */
      metadata?: Record<string, string> | null;
      /** The ID of the price object. */
      price?: string;
      /** The tax percentage to use when calculating the tax amount. */
      tax_percent: number;
      /** The ID of the tax rate object. */
      tax_rate?: string;
      /** The invoice item transfer behavior. The default is automatic. */
      transfer_behavior: "automatic" | "owner" | "none";
      /** ID of the owner that will be the transfer destination. Only allowed when the invoice item transfer behavior is owner. */
      transfer_destination?: string;
      /** The type of the invoice item. */
      type: "charge" | "rent" | "product";
      /** The ID of the unit the invoice item is for. */
      unit?: string | null;
    })[] | null;
    /** The reference point that aligns future billing cycle dates. */
    billing_anchor?: number | null;
    /** Configuration for the billing anchor. */
    billing_anchor_config?: {
      /** The day of the month to anchor billing to. */
      day_of_month: number;
    } | null;
    /** The collection method for the subscription. */
    collection_method: "charge_automatically" | "send_invoice";
    /** The identifier of the coupon to apply to the subscription. The discount is included on the upcoming invoice. Pass `null` to remove the current discount. */
    coupon?: string | null;
    /** Custom fields attached to the subscription invoices. */
    custom_fields?: {
      /** The name of the custom field. */
      name: string;
      /** The value of the custom field. */
      value: string;
    }[];
    /** The number of days before the due date to attempt collection. */
    days_before_collection?: number;
    /** The number of days until the invoice is due. */
    days_until_due?: number | null;
    /** The end date of the subscription. */
    end_date?: number | null;
    /** Configuration to compute the end date of the subscription. */
    end_date_config?: {
      /** The day of the month for the end date. */
      day: number;
      /** The month for the end date. */
      month: number;
      /** The year for the end date. */
      year: number;
    } | null;
    /** Whether to create the first invoice immediately. */
    first_invoice_creation?: "immediately" | null;
    /** The number of intervals between each billing cycle. Required when interval is not custom. */
    interval_count?: number;
    /** The items for the subscription. Required when interval is not custom. */
    items?: ({
      /** The description of the subscription item. */
      description?: string;
      /** Set of key-value pairs to attach to the subscription item. */
      metadata?: Record<string, string> | null;
      /** The identifier of the price to use for the subscription item. */
      price?: string;
      /** The price data for the subscription item. */
      price_data: {
        /** The amount of the price. */
        amount: number;
        /** The currency of the price. */
        currency: "gbp" | "usd" | "eur" | "sek";
        /** The tax percentage to apply to the price. */
        tax_percent?: number;
      };
      /** Whether to create prorations when creating the subscription item. */
      proration_behavior?: "create_prorations" | "none";
      /** The schedule for the subscription item. */
      schedule?: {
        /** The amount for the scheduled change. */
        amount: number;
        /** The date the scheduled change takes effect. */
        effective_at?: number;
        /** Configuration to compute the effective date of the scheduled change. */
        effective_at_config?: {
          /** The day of the month the scheduled change takes effect. */
          day: number;
          /** The month the scheduled change takes effect. */
          month: number;
          /** The year the scheduled change takes effect. */
          year: number;
        };
      }[] | null;
      /** The identifier of the tax rate for the subscription item. */
      tax_rate?: string;
      /** The transfer behavior for the subscription item. */
      transfer_behavior?: "automatic" | "owner" | "none";
      /** The identifier of the connected account to transfer funds to. */
      transfer_destination?: string;
      /** The type of the subscription item. */
      type: "charge" | "rent" | "product";
      /** The identifier of the unit associated with the subscription item. */
      unit?: string | null;
    })[] | null;
    /** The phases of the subscription. Required when interval is custom. */
    phases?: ({
      /** The start date of the phase. */
      start_date: number;
      /** The items in the phase. */
      items: ({
        /** The description of the subscription item. */
        description?: string;
        /** Set of key-value pairs to attach to the subscription item. */
        metadata?: Record<string, string> | null;
        /** The identifier of the price to use for the subscription item. */
        price?: string;
        /** The price data for the subscription item. */
        price_data: {
          /** The amount of the price. */
          amount: number;
          /** The currency of the price. */
          currency: "gbp" | "usd" | "eur" | "sek";
          /** The tax percentage to apply to the price. */
          tax_percent?: number;
        };
        /** Whether to create prorations when creating the subscription item. */
        proration_behavior?: "create_prorations" | "none";
        /** The schedule for the subscription item. */
        schedule?: {
          /** The amount for the scheduled change. */
          amount: number;
          /** The date the scheduled change takes effect. */
          effective_at?: number;
          /** Configuration to compute the effective date of the scheduled change. */
          effective_at_config?: {
            /** The day of the month the scheduled change takes effect. */
            day: number;
            /** The month the scheduled change takes effect. */
            month: number;
            /** The year the scheduled change takes effect. */
            year: number;
          };
        }[] | null;
        /** The identifier of the tax rate for the subscription item. */
        tax_rate?: string;
        /** The transfer behavior for the subscription item. */
        transfer_behavior?: "automatic" | "owner" | "none";
        /** The identifier of the connected account to transfer funds to. */
        transfer_destination?: string;
        /** The type of the subscription item. */
        type: "charge" | "rent" | "product";
        /** The identifier of the unit associated with the subscription item. */
        unit?: string | null;
      })[];
    })[] | null;
    /** The start date of the subscription. */
    start_date?: number | null;
    /** Configuration to compute the start date of the subscription. */
    start_date_config?: {
      /** The day of the month for the start date. */
      day: number;
      /** The month for the start date. */
      month: number;
      /** The year for the start date. */
      year: number;
    } | null;
    /** The billing interval for the subscription. */
    interval: "month" | "week" | "custom" | "upfront";
  };
  /** The type of the application. */
  type: "active_tenancy" | "let_only" | "renewal" | "standard";
  /** The identifier of the unit to create the application with. */
  unit: string;
  /** Set to true to attempt to accept this application immediately. The parameter defaults to false and is only allowed when type=active_tenancy. */
  accept?: boolean;
  /** The advance rent amount for the application. */
  advance_rent_amount?: number | null;
  /** The identifier of the assignee for the application. */
  assignee?: string | null;
  /** The contract options for the application. */
  contract_options?: {
    /** Whether to automatically counter sign the contract. */
    automatic_counter_signature?: boolean;
    /** The legal entity for the contract. */
    legal_entity?: string | null;
    /** Whether the owner signature is required. */
    owner_signature_required?: boolean;
    /** Whether to send an email to the applicant. */
    send_applicant_email?: boolean;
    /** Whether to send the owner a completion email. */
    send_owner_completion_email?: boolean;
  };
  /** The contract template to use for the application. Required if type is one of standard, renewal or let_only. */
  contract_template?: string;
  /** Whether to create subscriptions for this application. Defaults to true. Set to false to skip all subscription creation. */
  create_subscriptions?: boolean;
  /** The identifier of the deal assignee for the application. */
  deal_assignee?: string | null;
  /** The deposit amount for the application. */
  deposit_amount?: number | null;
  /** The end behavior for the application. Can only be set to complete when an end date is provided. If not provided, defaults to roll. */
  end_behavior?: "roll" | "complete";
  /** The end date of the application. */
  end_date?: number | null;
  /** The end date configuration for the application. */
  end_date_config?: {
    day: number;
    month: number;
    year: number;
  } | null;
  /** The identifier of the lead enquiry this application is being created for. The enquiry moves to `application`, and to `won` once the application completes. */
  enquiry?: string | null;
  /** Create an application from an existing application. */
  from_application?: {
    /** The action of the application. */
    action: "revision";
    /** The identifier of the source application to create the application from. */
    application: string;
    /** The subscription data to apply to the source application's subscriptions. This will be passed to the subscription cancel flow. */
    subscription_data?: {
      /** The credit note data to apply to the source application's subscriptions. */
      credit_note_data?: {
        /** The type of credit note to apply to the source application's subscriptions. */
        type: "customer_balance" | "out_of_band" | "refund";
      };
    };
  };
  /** The holding fee amount for the application. */
  holding_fee_amount?: number | null;
  /** Whether move-in credits (holding fee and advance rent) are reserved for this application’s own invoices. Defaults to the account setting. */
  restrict_credits_to_application?: boolean;
  /** Set of key-value pairs that you can attach to an object. This can be useful for storing additional information about the object in a structured format. */
  metadata?: Record<string, string> | null;
  /** The date the tenant is expected to move in. Useful for short term lets where the actual move in date may differ from the contractual move in date. */
  move_in_date?: number | null;
  /** The date the tenant is expected to move out. Useful for short term lets where the actual move out date may differ from the contractual move out date. */
  move_out_date?: number | null;
  /** The owner options for the application. */
  owner_options?: {
    /** Whether to apply unit fees to the owner. */
    apply_unit_fees?: boolean;
    /** A custom tenant find or renewal fee amount, in the smallest currency unit, that overrides the unit fee when auto-applying owner fees. */
    custom_fee_amount?: number | null;
  };
  /** The partial payment for the application. */
  partial_payment?: {
    /** The partial payment amount. */
    amount: number;
    /** The description of the partial payment. */
    description: string | null;
  };
  /** The identifier of the renewal intent this application is being created for. When set, completing the application will cancel the source tenancy subscriptions to avoid double billing. */
  renewal_intent?: string | null;
  /** Whether to send an email to the applicant when the application is created. */
  send_email?: boolean;
  /** The start date of the application. */
  start_date?: number | null;
  /** The start date configuration for the application. */
  start_date_config?: {
    day: number;
    month: number;
    year: number;
  } | null;
  /** Whether to release the unit to the market as part of creating this application. Defaults to false. Occupied units that have not been released cannot otherwise be used for a new letting. Only allowed when type is standard or let_only, and not when creating a revision. */
  release_unit?: boolean;
  /** Whether to update the unit rent amount with the pricing used for the application. */
  update_unit_rent?: boolean;
};
export type ApplicationsCreateResponse = Application;

/** Create an application event */
export type ApplicationsEventsCreateParams = {
  /** The identifier of the object. */
  id: string;
  /** The action of the event. */
  action: string;
  /** The type of the event. */
  type: string;
};
export type ApplicationsEventsCreateResponse = {
  /** Unique identifier for the object. */
  id: string;
  /** Time at which the object was created. Measured in seconds since the Unix epoch. */
  created: number;
  /** The account that the object belongs to. Only returned if the request is made with a valid Yorlet-Context header. */
  account?: string;
  /** Only returned if the object has been deleted. */
  deleted?: boolean;
  object: "application.event";
  /** The action of the event. */
  action: string;
  /** The identifier of the application the event belongs to. */
  application: string | Record<string, unknown>;
  /** The identifier of the customer the event belongs to. */
  customer: string | Record<string, unknown>;
  /** The IP address of the event. */
  remote_ip: string;
  /** The location of the event. */
  remote_ip_location: {
    /** The location of the event. */
    city: string | null;
    /** The country of the event. */
    country: string | null;
    /** The geo point of the event. */
    geo_point: number[] | null;
    /** The region of the event. */
    region: string | null;
  } | null;
  /** The type of the event. */
  type: string;
};

/** List all application events */
export type ApplicationsEventsListParams = {
  /** The identifier of the object. */
  id: string;
  /** A limit on the number of objects to be returned, between 1 and 50. Defaults to 20. */
  limit?: number;
  /** The page of results to return, starting at 0. The API skips `offset * limit` objects. Use `has_more` on the response to know when to stop. */
  offset?: number;
  /** Specifies which fields in the response should be expanded. */
  expand?: string[];
  /** Fields to include that the object leaves out unless asked for, such as `applicants` on an application. */
  include?: string[];
};
export type ApplicationsEventsListResponse = {
  /** Total number of items in the list. */
  count: number;
  /** Whether more items are available. */
  has_more: boolean;
  object: "list";
  data: ({
    /** Unique identifier for the object. */
    id: string;
    /** Time at which the object was created. Measured in seconds since the Unix epoch. */
    created: number;
    /** The account that the object belongs to. Only returned if the request is made with a valid Yorlet-Context header. */
    account?: string;
    /** Only returned if the object has been deleted. */
    deleted?: boolean;
    object: "application.event";
    /** The action of the event. */
    action: string;
    /** The identifier of the application the event belongs to. */
    application: string | Record<string, unknown>;
    /** The identifier of the customer the event belongs to. */
    customer: string | Record<string, unknown>;
    /** The IP address of the event. */
    remote_ip: string;
    /** The location of the event. */
    remote_ip_location: {
      /** The location of the event. */
      city: string | null;
      /** The country of the event. */
      country: string | null;
      /** The geo point of the event. */
      geo_point: number[] | null;
      /** The region of the event. */
      region: string | null;
    } | null;
    /** The type of the event. */
    type: string;
  })[];
};

/** List all applications */
export type ApplicationsListParams = {
  /** A limit on the number of objects to be returned, between 1 and 50. Defaults to 20. */
  limit?: number;
  /** The page of results to return, starting at 0. The API skips `offset * limit` objects. Use `has_more` on the response to know when to stop. */
  offset?: number;
  /** Specifies which fields in the response should be expanded. */
  expand?: string[];
  /** Fields to include that the object leaves out unless asked for, such as `applicants` on an application. */
  include?: string[];
};
export type ApplicationsListResponse = {
  /** Total number of items in the list. */
  count: number;
  /** Whether more items are available. */
  has_more: boolean;
  object: "list";
  data: Application[];
};

/** List all applicants for an application */
export type ApplicationsListApplicantsParams = {
  /** The identifier of the object. */
  id: string;
  /** A limit on the number of objects to be returned, between 1 and 50. Defaults to 20. */
  limit?: number;
  /** The page of results to return, starting at 0. The API skips `offset * limit` objects. Use `has_more` on the response to know when to stop. */
  offset?: number;
  /** Specifies which fields in the response should be expanded. */
  expand?: string[];
  /** Fields to include that the object leaves out unless asked for, such as `applicants` on an application. */
  include?: string[];
};
export type ApplicationsListApplicantsResponse = {
  /** Total number of items in the list. */
  count: number;
  /** Whether more items are available. */
  has_more: boolean;
  object: "list";
  data: ({
    /** Unique identifier for the object. */
    id: string;
    /** Time at which the object was created. Measured in seconds since the Unix epoch. */
    created: number;
    /** The account that the object belongs to. Only returned if the request is made with a valid Yorlet-Context header. */
    account?: string;
    /** Only returned if the object has been deleted. */
    deleted?: boolean;
    object: "application.applicant";
    /** The identifier of the application the applicant belongs to. */
    application: string;
    /** The advance rent details for the applicant. */
    advance_rent: {
      /** The advance rent amount for the applicant. */
      amount?: number;
      /** Whether the advance rent has been paid. */
      paid?: boolean;
      /** Whether the advance rent was paid off platform. */
      paid_off_platform?: boolean;
      /** The identifier of the advance rent transaction. */
      transaction?: string | null;
    };
    /** The currency for the applicant. */
    currency: "gbp" | "usd" | "eur" | "sek";
    /** The customer associated with the applicant. */
    customer: string | Record<string, unknown>;
    /** The deposit details for the applicant. */
    deposit: {
      /** The deposit amount for the applicant. */
      amount: number;
      /** Whether the deposit has been paid. */
      paid: boolean;
      /** Whether the deposit was paid off platform. */
      paid_off_platform: boolean;
      /** The identifier of the deposit transaction. */
      transaction: string | null;
    };
    /** The identifier of the guarantor for the applicant. */
    guarantor: string | null;
    /** The identifier of the guarantor contract for the applicant. */
    guarantor_contract: string | null;
    /** The holding fee details for the applicant. */
    holding_fee: {
      /** The holding fee amount for the applicant. */
      amount?: number;
      /** Whether the holding fee has been paid. */
      paid?: boolean;
      /** Whether the holding fee was paid off platform. */
      paid_off_platform?: boolean;
      /** The identifier of the holding fee transaction. */
      transaction?: string | null;
    };
    /** Whether the applicant is the lead tenant. */
    lead_tenant: boolean;
    /** The pets of the applicant. */
    pets?: ({
      /** The age of the pet. */
      age: number | null;
      /** The name of the pet. */
      name: string | null;
      /** The species of the pet. */
      type: "dog" | "cat" | "small_animal" | "bird" | "fish" | "other";
    })[];
    /** Whether the applicant is a permitted occupier. */
    permitted_occupier: boolean;
    /** The pre-qualification details for the applicant. */
    pre_qualification?: {
      /** The affordability details for the applicant. Null when the applicant is not employed. */
      affordability?: {
        /** The name of the company the applicant works for. */
        company_name?: string;
        /** The gross annual salary of the applicant. */
        gross_annual_salary?: number;
        /** The role of the applicant. */
        role?: string;
      } | null;
      /** The nationality of the applicant. */
      nationality?: string;
    };
    requirements: {
      /** Whether the applicant needs a guarantor. */
      guarantor: boolean;
    };
    /** The share of rent for the applicant. */
    share_of_rent: number;
    /** The status of the applicant. */
    status: string;
    /** The terms of service acceptance details for the applicant. */
    tos_acceptance: {
      /** The date the terms of service were accepted. */
      date: number | null;
      /** The IP address from which the terms of service were accepted. */
      ip: string | null;
    } | null;
    /** The checkout session created for the applicant by a `checkout_session` configuration step. */
    checkout_session: string | Record<string, unknown> | null;
    /** Whether the applicant is required to complete a checkout session. */
    checkout_session_required: boolean;
    /** The status of the applicant's checkout. `skipped` means dashboard staff skipped checkout for this applicant. Null when no checkout is required. */
    checkout_session_status: "pending" | "complete" | "skipped" | null;
    /** The verification session associated with the applicant. */
    verification_session: string | Record<string, unknown> | null;
    /** Whether the applicant is required to complete a verification session. */
    verification_session_required: boolean;
  })[];
};

/** Mark an applicant as paid */
export type ApplicationsMarkApplicantPaidParams = {
  /** The identifier of the object. */
  id: string;
  /** The identifier of the applicant. */
  applicantId: string;
  /** The type of payment to mark as paid. */
  payment_type: "advance_rent" | "deposit" | "holding_fee";
};
export type ApplicationsMarkApplicantPaidResponse = {
  /** Unique identifier for the object. */
  id: string;
  /** Time at which the object was created. Measured in seconds since the Unix epoch. */
  created: number;
  /** The account that the object belongs to. Only returned if the request is made with a valid Yorlet-Context header. */
  account?: string;
  /** Only returned if the object has been deleted. */
  deleted?: boolean;
  object: "application.applicant";
  /** The identifier of the application the applicant belongs to. */
  application: string;
  /** The advance rent details for the applicant. */
  advance_rent: {
    /** The advance rent amount for the applicant. */
    amount?: number;
    /** Whether the advance rent has been paid. */
    paid?: boolean;
    /** Whether the advance rent was paid off platform. */
    paid_off_platform?: boolean;
    /** The identifier of the advance rent transaction. */
    transaction?: string | null;
  };
  /** The currency for the applicant. */
  currency: "gbp" | "usd" | "eur" | "sek";
  /** The customer associated with the applicant. */
  customer: string | Record<string, unknown>;
  /** The deposit details for the applicant. */
  deposit: {
    /** The deposit amount for the applicant. */
    amount: number;
    /** Whether the deposit has been paid. */
    paid: boolean;
    /** Whether the deposit was paid off platform. */
    paid_off_platform: boolean;
    /** The identifier of the deposit transaction. */
    transaction: string | null;
  };
  /** The identifier of the guarantor for the applicant. */
  guarantor: string | null;
  /** The identifier of the guarantor contract for the applicant. */
  guarantor_contract: string | null;
  /** The holding fee details for the applicant. */
  holding_fee: {
    /** The holding fee amount for the applicant. */
    amount?: number;
    /** Whether the holding fee has been paid. */
    paid?: boolean;
    /** Whether the holding fee was paid off platform. */
    paid_off_platform?: boolean;
    /** The identifier of the holding fee transaction. */
    transaction?: string | null;
  };
  /** Whether the applicant is the lead tenant. */
  lead_tenant: boolean;
  /** The pets of the applicant. */
  pets?: ({
    /** The age of the pet. */
    age: number | null;
    /** The name of the pet. */
    name: string | null;
    /** The species of the pet. */
    type: "dog" | "cat" | "small_animal" | "bird" | "fish" | "other";
  })[];
  /** Whether the applicant is a permitted occupier. */
  permitted_occupier: boolean;
  /** The pre-qualification details for the applicant. */
  pre_qualification?: {
    /** The affordability details for the applicant. Null when the applicant is not employed. */
    affordability?: {
      /** The name of the company the applicant works for. */
      company_name?: string;
      /** The gross annual salary of the applicant. */
      gross_annual_salary?: number;
      /** The role of the applicant. */
      role?: string;
    } | null;
    /** The nationality of the applicant. */
    nationality?: string;
  };
  requirements: {
    /** Whether the applicant needs a guarantor. */
    guarantor: boolean;
  };
  /** The share of rent for the applicant. */
  share_of_rent: number;
  /** The status of the applicant. */
  status: string;
  /** The terms of service acceptance details for the applicant. */
  tos_acceptance: {
    /** The date the terms of service were accepted. */
    date: number | null;
    /** The IP address from which the terms of service were accepted. */
    ip: string | null;
  } | null;
  /** The checkout session created for the applicant by a `checkout_session` configuration step. */
  checkout_session: string | Record<string, unknown> | null;
  /** Whether the applicant is required to complete a checkout session. */
  checkout_session_required: boolean;
  /** The status of the applicant's checkout. `skipped` means dashboard staff skipped checkout for this applicant. Null when no checkout is required. */
  checkout_session_status: "pending" | "complete" | "skipped" | null;
  /** The verification session associated with the applicant. */
  verification_session: string | Record<string, unknown> | null;
  /** Whether the applicant is required to complete a verification session. */
  verification_session_required: boolean;
};

/** Progress an application */
export type ApplicationsProgressParams = {
  /** The identifier of the object. */
  id: string;
  /** Whether to email applicants who have an outstanding action on the step the application progresses to. Only applies when progressing past a waitpoint. Defaults to `true`. */
  send_email?: boolean;
  /** Whether to skip the current step. */
  skip_current_step?: boolean;
};
export type ApplicationsProgressResponse = Application;

/** Retrieve an application */
export type ApplicationsRetrieveParams = {
  /** The identifier of the object. */
  id: string;
  /** Specifies which fields in the response should be expanded. */
  expand?: string[];
  /** Fields to include that the object leaves out unless asked for, such as `applicants` on an application. */
  include?: string[];
};
export type ApplicationsRetrieveResponse = Application | DeletedObject;

/** Retrieve an applicant */
export type ApplicationsRetrieveApplicantParams = {
  /** The identifier of the object. */
  id: string;
  /** The identifier of the applicant. */
  applicantId: string;
};
export type ApplicationsRetrieveApplicantResponse = {
  /** Unique identifier for the object. */
  id: string;
  /** Time at which the object was created. Measured in seconds since the Unix epoch. */
  created: number;
  /** The account that the object belongs to. Only returned if the request is made with a valid Yorlet-Context header. */
  account?: string;
  /** Only returned if the object has been deleted. */
  deleted?: boolean;
  object: "application.applicant";
  /** The identifier of the application the applicant belongs to. */
  application: string;
  /** The advance rent details for the applicant. */
  advance_rent: {
    /** The advance rent amount for the applicant. */
    amount?: number;
    /** Whether the advance rent has been paid. */
    paid?: boolean;
    /** Whether the advance rent was paid off platform. */
    paid_off_platform?: boolean;
    /** The identifier of the advance rent transaction. */
    transaction?: string | null;
  };
  /** The currency for the applicant. */
  currency: "gbp" | "usd" | "eur" | "sek";
  /** The customer associated with the applicant. */
  customer: string | Record<string, unknown>;
  /** The deposit details for the applicant. */
  deposit: {
    /** The deposit amount for the applicant. */
    amount: number;
    /** Whether the deposit has been paid. */
    paid: boolean;
    /** Whether the deposit was paid off platform. */
    paid_off_platform: boolean;
    /** The identifier of the deposit transaction. */
    transaction: string | null;
  };
  /** The identifier of the guarantor for the applicant. */
  guarantor: string | null;
  /** The identifier of the guarantor contract for the applicant. */
  guarantor_contract: string | null;
  /** The holding fee details for the applicant. */
  holding_fee: {
    /** The holding fee amount for the applicant. */
    amount?: number;
    /** Whether the holding fee has been paid. */
    paid?: boolean;
    /** Whether the holding fee was paid off platform. */
    paid_off_platform?: boolean;
    /** The identifier of the holding fee transaction. */
    transaction?: string | null;
  };
  /** Whether the applicant is the lead tenant. */
  lead_tenant: boolean;
  /** The pets of the applicant. */
  pets?: ({
    /** The age of the pet. */
    age: number | null;
    /** The name of the pet. */
    name: string | null;
    /** The species of the pet. */
    type: "dog" | "cat" | "small_animal" | "bird" | "fish" | "other";
  })[];
  /** Whether the applicant is a permitted occupier. */
  permitted_occupier: boolean;
  /** The pre-qualification details for the applicant. */
  pre_qualification?: {
    /** The affordability details for the applicant. Null when the applicant is not employed. */
    affordability?: {
      /** The name of the company the applicant works for. */
      company_name?: string;
      /** The gross annual salary of the applicant. */
      gross_annual_salary?: number;
      /** The role of the applicant. */
      role?: string;
    } | null;
    /** The nationality of the applicant. */
    nationality?: string;
  };
  requirements: {
    /** Whether the applicant needs a guarantor. */
    guarantor: boolean;
  };
  /** The share of rent for the applicant. */
  share_of_rent: number;
  /** The status of the applicant. */
  status: string;
  /** The terms of service acceptance details for the applicant. */
  tos_acceptance: {
    /** The date the terms of service were accepted. */
    date: number | null;
    /** The IP address from which the terms of service were accepted. */
    ip: string | null;
  } | null;
  /** The checkout session created for the applicant by a `checkout_session` configuration step. */
  checkout_session: string | Record<string, unknown> | null;
  /** Whether the applicant is required to complete a checkout session. */
  checkout_session_required: boolean;
  /** The status of the applicant's checkout. `skipped` means dashboard staff skipped checkout for this applicant. Null when no checkout is required. */
  checkout_session_status: "pending" | "complete" | "skipped" | null;
  /** The verification session associated with the applicant. */
  verification_session: string | Record<string, unknown> | null;
  /** Whether the applicant is required to complete a verification session. */
  verification_session_required: boolean;
};

/** Revert a step */
export type ApplicationsRevertStepParams = {
  /** The identifier of the object. */
  id: string;
  /** The identifier of the step. */
  stepId: string;
};
export type ApplicationsRevertStepResponse = Application;

/** Skip an applicant's checkout */
export type ApplicationsSkipApplicantCheckoutParams = {
  /** The identifier of the object. */
  id: string;
  /** The identifier of the applicant. */
  applicantId: string;
};
export type ApplicationsSkipApplicantCheckoutResponse = {
  /** Unique identifier for the object. */
  id: string;
  /** Time at which the object was created. Measured in seconds since the Unix epoch. */
  created: number;
  /** The account that the object belongs to. Only returned if the request is made with a valid Yorlet-Context header. */
  account?: string;
  /** Only returned if the object has been deleted. */
  deleted?: boolean;
  object: "application.applicant";
  /** The identifier of the application the applicant belongs to. */
  application: string;
  /** The advance rent details for the applicant. */
  advance_rent: {
    /** The advance rent amount for the applicant. */
    amount?: number;
    /** Whether the advance rent has been paid. */
    paid?: boolean;
    /** Whether the advance rent was paid off platform. */
    paid_off_platform?: boolean;
    /** The identifier of the advance rent transaction. */
    transaction?: string | null;
  };
  /** The currency for the applicant. */
  currency: "gbp" | "usd" | "eur" | "sek";
  /** The customer associated with the applicant. */
  customer: string | Record<string, unknown>;
  /** The deposit details for the applicant. */
  deposit: {
    /** The deposit amount for the applicant. */
    amount: number;
    /** Whether the deposit has been paid. */
    paid: boolean;
    /** Whether the deposit was paid off platform. */
    paid_off_platform: boolean;
    /** The identifier of the deposit transaction. */
    transaction: string | null;
  };
  /** The identifier of the guarantor for the applicant. */
  guarantor: string | null;
  /** The identifier of the guarantor contract for the applicant. */
  guarantor_contract: string | null;
  /** The holding fee details for the applicant. */
  holding_fee: {
    /** The holding fee amount for the applicant. */
    amount?: number;
    /** Whether the holding fee has been paid. */
    paid?: boolean;
    /** Whether the holding fee was paid off platform. */
    paid_off_platform?: boolean;
    /** The identifier of the holding fee transaction. */
    transaction?: string | null;
  };
  /** Whether the applicant is the lead tenant. */
  lead_tenant: boolean;
  /** The pets of the applicant. */
  pets?: ({
    /** The age of the pet. */
    age: number | null;
    /** The name of the pet. */
    name: string | null;
    /** The species of the pet. */
    type: "dog" | "cat" | "small_animal" | "bird" | "fish" | "other";
  })[];
  /** Whether the applicant is a permitted occupier. */
  permitted_occupier: boolean;
  /** The pre-qualification details for the applicant. */
  pre_qualification?: {
    /** The affordability details for the applicant. Null when the applicant is not employed. */
    affordability?: {
      /** The name of the company the applicant works for. */
      company_name?: string;
      /** The gross annual salary of the applicant. */
      gross_annual_salary?: number;
      /** The role of the applicant. */
      role?: string;
    } | null;
    /** The nationality of the applicant. */
    nationality?: string;
  };
  requirements: {
    /** Whether the applicant needs a guarantor. */
    guarantor: boolean;
  };
  /** The share of rent for the applicant. */
  share_of_rent: number;
  /** The status of the applicant. */
  status: string;
  /** The terms of service acceptance details for the applicant. */
  tos_acceptance: {
    /** The date the terms of service were accepted. */
    date: number | null;
    /** The IP address from which the terms of service were accepted. */
    ip: string | null;
  } | null;
  /** The checkout session created for the applicant by a `checkout_session` configuration step. */
  checkout_session: string | Record<string, unknown> | null;
  /** Whether the applicant is required to complete a checkout session. */
  checkout_session_required: boolean;
  /** The status of the applicant's checkout. `skipped` means dashboard staff skipped checkout for this applicant. Null when no checkout is required. */
  checkout_session_status: "pending" | "complete" | "skipped" | null;
  /** The verification session associated with the applicant. */
  verification_session: string | Record<string, unknown> | null;
  /** Whether the applicant is required to complete a verification session. */
  verification_session_required: boolean;
};

/** Update an application */
export type ApplicationsUpdateParams = {
  /** The identifier of the object. */
  id: string;
  /** The advance rent amount for the application. */
  advance_rent_amount?: number | null;
  /** The identifier of the assignee for the application. */
  assignee?: string | null;
  /** The address to display on the generated contract. */
  contract_address?: string | null;
  /** The contract options for the application. */
  contract_options?: {
    /** Whether to automatically counter sign the contract. */
    automatic_counter_signature?: boolean;
    /** The legal entity for the contract. */
    legal_entity?: string | null;
    /** Whether the owner signature is required. */
    owner_signature_required?: boolean;
    /** Whether to send an email to the applicant. */
    send_applicant_email?: boolean;
    /** Whether to send the owner a completion email. */
    send_owner_completion_email?: boolean;
  };
  /** The contract template to use for the application. */
  contract_template?: string;
  /** The identifier of the deal assignee for the application. */
  deal_assignee?: string | null;
  /** The deposit amount for the application. */
  deposit_amount?: number | null;
  /** The end behavior for the application. Can only be set to complete when an end date is provided. */
  end_behavior?: "roll" | "complete";
  /** The end date of the application. */
  end_date?: number | null;
  /** The holding fee amount for the application. */
  holding_fee_amount?: number | null;
  /** Whether move-in credits (holding fee and advance rent) are reserved for this application’s own invoices. */
  restrict_credits_to_application?: boolean;
  /** The metadata for the application. */
  metadata?: Record<string, string> | null;
  /** The date the tenant is expected to move in. */
  move_in_date?: number | null;
  /** The date the tenant is expected to move out. */
  move_out_date?: number | null;
  /** The partial payment for the application. */
  partial_payment?: {
    /** The partial payment amount. */
    amount: number;
    /** The description of the partial payment. */
    description: string | null;
  } | null;
  /** Update the share of rent for every applicant on the application. The array must include exactly one entry per applicant and the sum of `percentage` must equal 100. Not permitted when the application has a `partial_payment` configured. */
  share_of_rent?: {
    /** The identifier of the applicant to update. */
    applicant: string;
    /** The applicant share of rent percentage. Must be between 0 and 100. */
    percentage: number;
    /** Whether the applicant is the lead tenant. Only one applicant can be the lead tenant. */
    lead_tenant: boolean;
    /** Whether the applicant is a permitted occupier. Permitted occupiers must have a percentage of 0. */
    permitted_occupier: boolean;
    /** Whether the applicant requires a guarantor. */
    guarantor_required?: boolean;
    /** Alias for `guarantor_required`. Accepted for backwards compatibility. */
    requirements_guarantor?: boolean;
  }[];
  /** The start date of the application. */
  start_date?: number | null;
  /** The subscription data for the application. */
  subscription_data?: {
    /** A list of invoice items to add to invoices created by the subscription. */
    add_invoice_items?: ({
      /** The amount to be charged, represented as a whole integer if possible. */
      amount: number;
      /** Three-letter ISO currency code, in lowercase. Must be a supported currency. */
      currency: string;
      /** The description for the invoice item, to be displayed to the customer. */
      description: string;
      /** Set of key-value pairs that you can attach to an object. This can be useful for storing additional information about the object in a structured format. */
      metadata?: Record<string, string> | null;
      /** The ID of the price object. */
      price?: string;
      /** The tax percentage to use when calculating the tax amount. */
      tax_percent: number;
      /** The ID of the tax rate object. */
      tax_rate?: string;
      /** The invoice item transfer behavior. The default is automatic. */
      transfer_behavior: "automatic" | "owner" | "none";
      /** ID of the owner that will be the transfer destination. Only allowed when the invoice item transfer behavior is owner. */
      transfer_destination?: string;
      /** The type of the invoice item. */
      type: "charge" | "rent" | "product";
      /** The ID of the unit the invoice item is for. */
      unit?: string | null;
    })[] | null;
    /** The reference point that aligns future billing cycle dates. */
    billing_anchor?: number | null;
    /** Configuration for the billing anchor. */
    billing_anchor_config?: {
      /** The day of the month to anchor billing to. */
      day_of_month: number;
    } | null;
    /** The collection method for the subscription. */
    collection_method: "charge_automatically" | "send_invoice";
    /** The identifier of the coupon to apply to the subscription. The discount is included on the upcoming invoice. Pass `null` to remove the current discount. */
    coupon?: string | null;
    /** Custom fields attached to the subscription invoices. */
    custom_fields?: {
      /** The name of the custom field. */
      name: string;
      /** The value of the custom field. */
      value: string;
    }[];
    /** The number of days before the due date to attempt collection. */
    days_before_collection?: number;
    /** The number of days until the invoice is due. */
    days_until_due?: number | null;
    /** The end date of the subscription. */
    end_date?: number | null;
    /** Configuration to compute the end date of the subscription. */
    end_date_config?: {
      /** The day of the month for the end date. */
      day: number;
      /** The month for the end date. */
      month: number;
      /** The year for the end date. */
      year: number;
    } | null;
    /** Whether to create the first invoice immediately. */
    first_invoice_creation?: "immediately" | null;
    /** The number of intervals between each billing cycle. Required when interval is not custom. */
    interval_count?: number;
    /** The items for the subscription. Required when interval is not custom. */
    items?: ({
      /** The description of the subscription item. */
      description?: string;
      /** Set of key-value pairs to attach to the subscription item. */
      metadata?: Record<string, string> | null;
      /** The identifier of the price to use for the subscription item. */
      price?: string;
      /** The price data for the subscription item. */
      price_data: {
        /** The amount of the price. */
        amount: number;
        /** The currency of the price. */
        currency: "gbp" | "usd" | "eur" | "sek";
        /** The tax percentage to apply to the price. */
        tax_percent?: number;
      };
      /** Whether to create prorations when creating the subscription item. */
      proration_behavior?: "create_prorations" | "none";
      /** The schedule for the subscription item. */
      schedule?: {
        /** The amount for the scheduled change. */
        amount: number;
        /** The date the scheduled change takes effect. */
        effective_at?: number;
        /** Configuration to compute the effective date of the scheduled change. */
        effective_at_config?: {
          /** The day of the month the scheduled change takes effect. */
          day: number;
          /** The month the scheduled change takes effect. */
          month: number;
          /** The year the scheduled change takes effect. */
          year: number;
        };
      }[] | null;
      /** The identifier of the tax rate for the subscription item. */
      tax_rate?: string;
      /** The transfer behavior for the subscription item. */
      transfer_behavior?: "automatic" | "owner" | "none";
      /** The identifier of the connected account to transfer funds to. */
      transfer_destination?: string;
      /** The type of the subscription item. */
      type: "charge" | "rent" | "product";
      /** The identifier of the unit associated with the subscription item. */
      unit?: string | null;
    })[] | null;
    /** The phases of the subscription. Required when interval is custom. */
    phases?: ({
      /** The start date of the phase. */
      start_date: number;
      /** The items in the phase. */
      items: ({
        /** The description of the subscription item. */
        description?: string;
        /** Set of key-value pairs to attach to the subscription item. */
        metadata?: Record<string, string> | null;
        /** The identifier of the price to use for the subscription item. */
        price?: string;
        /** The price data for the subscription item. */
        price_data: {
          /** The amount of the price. */
          amount: number;
          /** The currency of the price. */
          currency: "gbp" | "usd" | "eur" | "sek";
          /** The tax percentage to apply to the price. */
          tax_percent?: number;
        };
        /** Whether to create prorations when creating the subscription item. */
        proration_behavior?: "create_prorations" | "none";
        /** The schedule for the subscription item. */
        schedule?: {
          /** The amount for the scheduled change. */
          amount: number;
          /** The date the scheduled change takes effect. */
          effective_at?: number;
          /** Configuration to compute the effective date of the scheduled change. */
          effective_at_config?: {
            /** The day of the month the scheduled change takes effect. */
            day: number;
            /** The month the scheduled change takes effect. */
            month: number;
            /** The year the scheduled change takes effect. */
            year: number;
          };
        }[] | null;
        /** The identifier of the tax rate for the subscription item. */
        tax_rate?: string;
        /** The transfer behavior for the subscription item. */
        transfer_behavior?: "automatic" | "owner" | "none";
        /** The identifier of the connected account to transfer funds to. */
        transfer_destination?: string;
        /** The type of the subscription item. */
        type: "charge" | "rent" | "product";
        /** The identifier of the unit associated with the subscription item. */
        unit?: string | null;
      })[];
    })[] | null;
    /** The start date of the subscription. */
    start_date?: number | null;
    /** Configuration to compute the start date of the subscription. */
    start_date_config?: {
      /** The day of the month for the start date. */
      day: number;
      /** The month for the start date. */
      month: number;
      /** The year for the start date. */
      year: number;
    } | null;
    /** The billing interval for the subscription. */
    interval: "month" | "week" | "custom" | "upfront";
  };
  /** The identifier of the unit to update the application with. */
  unit?: string;
  /** Whether to update the unit rent amount with the pricing used for the application. */
  update_unit_rent?: boolean;
};
export type ApplicationsUpdateResponse = Application;

/** Update an applicant */
export type ApplicationsUpdateApplicantParams = {
  /** The identifier of the object. */
  id: string;
  /** The identifier of the applicant. */
  applicantId: string;
  /** The token for the consumer user link. */
  consumer_user_link?: string;
  /** Whether the consumer user link has been skipped. */
  consumer_user_skipped?: boolean;
  /** The identifier of the payment method to set as the default. */
  payment_method?: string;
  /** Whether the applicant has acknowledged that no rent payment method is collected. Only permitted when the application collects rent with `send_invoice`. */
  payment_method_waived?: boolean;
  /** The pets of the applicant. */
  pets?: ({
    /** The age of the pet. */
    age: number | null;
    /** The name of the pet. */
    name: string | null;
    /** The species of the pet. */
    type: "dog" | "cat" | "small_animal" | "bird" | "fish" | "other";
  })[];
  /** The pre-qualification details for the applicant. */
  pre_qualification?: {
    /** The affordability details for the applicant. Null when the applicant is not employed. */
    affordability?: {
      /** The name of the company the applicant works for. */
      company_name?: string;
      /** The gross annual salary of the applicant. */
      gross_annual_salary?: number;
      /** The role of the applicant. */
      role?: string;
    } | null;
    /** The nationality of the applicant. */
    nationality?: string;
  };
  /** Applicant requirements updates. */
  requirements?: {
    /** Whether the applicant needs a guarantor. */
    guarantor?: boolean;
  };
  /** Whether the terms of service have been accepted. */
  tos_acceptance?: boolean;
};
export type ApplicationsUpdateApplicantResponse = {
  /** Unique identifier for the object. */
  id: string;
  /** Time at which the object was created. Measured in seconds since the Unix epoch. */
  created: number;
  /** The account that the object belongs to. Only returned if the request is made with a valid Yorlet-Context header. */
  account?: string;
  /** Only returned if the object has been deleted. */
  deleted?: boolean;
  object: "application.applicant";
  /** The identifier of the application the applicant belongs to. */
  application: string;
  /** The advance rent details for the applicant. */
  advance_rent: {
    /** The advance rent amount for the applicant. */
    amount?: number;
    /** Whether the advance rent has been paid. */
    paid?: boolean;
    /** Whether the advance rent was paid off platform. */
    paid_off_platform?: boolean;
    /** The identifier of the advance rent transaction. */
    transaction?: string | null;
  };
  /** The currency for the applicant. */
  currency: "gbp" | "usd" | "eur" | "sek";
  /** The customer associated with the applicant. */
  customer: string | Record<string, unknown>;
  /** The deposit details for the applicant. */
  deposit: {
    /** The deposit amount for the applicant. */
    amount: number;
    /** Whether the deposit has been paid. */
    paid: boolean;
    /** Whether the deposit was paid off platform. */
    paid_off_platform: boolean;
    /** The identifier of the deposit transaction. */
    transaction: string | null;
  };
  /** The identifier of the guarantor for the applicant. */
  guarantor: string | null;
  /** The identifier of the guarantor contract for the applicant. */
  guarantor_contract: string | null;
  /** The holding fee details for the applicant. */
  holding_fee: {
    /** The holding fee amount for the applicant. */
    amount?: number;
    /** Whether the holding fee has been paid. */
    paid?: boolean;
    /** Whether the holding fee was paid off platform. */
    paid_off_platform?: boolean;
    /** The identifier of the holding fee transaction. */
    transaction?: string | null;
  };
  /** Whether the applicant is the lead tenant. */
  lead_tenant: boolean;
  /** The pets of the applicant. */
  pets?: ({
    /** The age of the pet. */
    age: number | null;
    /** The name of the pet. */
    name: string | null;
    /** The species of the pet. */
    type: "dog" | "cat" | "small_animal" | "bird" | "fish" | "other";
  })[];
  /** Whether the applicant is a permitted occupier. */
  permitted_occupier: boolean;
  /** The pre-qualification details for the applicant. */
  pre_qualification?: {
    /** The affordability details for the applicant. Null when the applicant is not employed. */
    affordability?: {
      /** The name of the company the applicant works for. */
      company_name?: string;
      /** The gross annual salary of the applicant. */
      gross_annual_salary?: number;
      /** The role of the applicant. */
      role?: string;
    } | null;
    /** The nationality of the applicant. */
    nationality?: string;
  };
  requirements: {
    /** Whether the applicant needs a guarantor. */
    guarantor: boolean;
  };
  /** The share of rent for the applicant. */
  share_of_rent: number;
  /** The status of the applicant. */
  status: string;
  /** The terms of service acceptance details for the applicant. */
  tos_acceptance: {
    /** The date the terms of service were accepted. */
    date: number | null;
    /** The IP address from which the terms of service were accepted. */
    ip: string | null;
  } | null;
  /** The checkout session created for the applicant by a `checkout_session` configuration step. */
  checkout_session: string | Record<string, unknown> | null;
  /** Whether the applicant is required to complete a checkout session. */
  checkout_session_required: boolean;
  /** The status of the applicant's checkout. `skipped` means dashboard staff skipped checkout for this applicant. Null when no checkout is required. */
  checkout_session_status: "pending" | "complete" | "skipped" | null;
  /** The verification session associated with the applicant. */
  verification_session: string | Record<string, unknown> | null;
  /** Whether the applicant is required to complete a verification session. */
  verification_session_required: boolean;
};

/** Retrieve balance */
export type BalanceRetrieveParams = {
  /** Specifies which fields in the response should be expanded. */
  expand?: string[];
  /** Fields to include that the object leaves out unless asked for, such as `applicants` on an application. */
  include?: string[];
};
export type BalanceRetrieveResponse = Balance;

/** Retrieve owner balance */
export type BalanceRetrieveOwnersParams = {
  /** The owner to retrieve the balance for. Required unless the key belongs to an owner. */
  owner?: string;
  /** Only count the available and pending balance for this unit. */
  unit?: string;
  /** Break the balance down by unit. */
  facet?: "unit";
};
export type BalanceRetrieveOwnersResponse = {
  object: "balance.owner";
  /** Funds available to pay out to the owner. */
  available: ({
    /** Three-letter ISO currency code, in lowercase. Must be a supported currency. */
    currency: string;
    /** Balance amount, in the smallest currency unit (e.g. cents). */
    amount: number;
    /** The unit this balance amount is associated with, when the balance is faceted by unit. */
    unit?: {
      id: string;
      name: string | null;
    } | null;
  })[];
  /** Funds in transit to the owner's bank account. */
  in_transit: ({
    /** Three-letter ISO currency code, in lowercase. Must be a supported currency. */
    currency: string;
    /** Balance amount, in the smallest currency unit (e.g. cents). */
    amount: number;
    /** The unit this balance amount is associated with, when the balance is faceted by unit. */
    unit?: {
      id: string;
      name: string | null;
    } | null;
  })[];
  /** Funds that are not yet available in the owner balance. */
  pending: ({
    /** Three-letter ISO currency code, in lowercase. Must be a supported currency. */
    currency: string;
    /** Balance amount, in the smallest currency unit (e.g. cents). */
    amount: number;
    /** The unit this balance amount is associated with, when the balance is faceted by unit. */
    unit?: {
      id: string;
      name: string | null;
    } | null;
  })[];
  /** Funds being held as reserve for the owner. */
  reserve: ({
    /** Three-letter ISO currency code, in lowercase. Must be a supported currency. */
    currency: string;
    /** Balance amount, in the smallest currency unit (e.g. cents). */
    amount: number;
    /** The unit this balance amount is associated with, when the balance is faceted by unit. */
    unit?: {
      id: string;
      name: string | null;
    } | null;
  })[];
};

/** List all balance transactions */
export type BalanceTransactionsListParams = {
  /** A limit on the number of objects to be returned, between 1 and 50. Defaults to 20. */
  limit?: number;
  /** The page of results to return, starting at 0. The API skips `offset * limit` objects. Use `has_more` on the response to know when to stop. */
  offset?: number;
  /** Specifies which fields in the response should be expanded. */
  expand?: string[];
  /** Fields to include that the object leaves out unless asked for, such as `applicants` on an application. */
  include?: string[];
};
export type BalanceTransactionsListResponse = {
  /** Total number of items in the list. */
  count: number;
  /** Whether more items are available. */
  has_more: boolean;
  object: "list";
  data: ({
    /** Unique identifier for the object. */
    id: string;
    /** Time at which the object was created. Measured in seconds since the Unix epoch. */
    created: number;
    /** The account that the object belongs to. Only returned if the request is made with a valid Yorlet-Context header. */
    account?: string;
    /** Only returned if the object has been deleted. */
    deleted?: boolean;
    object: "balance_transaction";
    /** Gross amount of the transaction, in the smallest currency unit (e.g. cents). */
    amount: number;
    /** The date on which the transaction balance becomes available in the Yorlet balance. */
    available_on: number | null;
    /** Three-letter ISO currency code, in lowercase. Must be a supported currency. */
    currency: string;
    /** An arbitrary string attached to the object. Often useful for displaying to users. */
    description: string | null;
    /** The fees paid for this transaction. */
    fee: number;
    /** A breakdown of the fees applied to this transaction. */
    fee_details: {
      /** The amount of the fee, in the smallest currency unit. */
      amount: number;
      /** A description of the fee. */
      description: string;
      /** The amount of tax included in the fee. */
      tax: number;
      /** The tax percentage applied to the fee. */
      tax_percent: number;
      /** The type of the fee. */
      type: string;
    }[];
    /** Net amount of the transaction, in the smallest currency unit. */
    net: number;
    /** The ID of the payout the transaction is associated with. */
    payout: string | null;
    /** The Yorlet object the transaction is associated with. */
    source: string | null;
    /** The type of source object the transaction is associated with. */
    source_object: string | null;
    /** The type of the balance transaction. */
    type: "adjustment" | "charge" | "fee" | "payment" | "payout" | "refund" | "transfer";
  })[];
};

/** Create a building viewing booking link */
export type BuildingsBookingLinkParams = {
  /** The identifier of the object. */
  id: string;
};
export type BuildingsBookingLinkResponse = {
  object: "building.viewing_booking_link";
  /** The ID of the building the booking link belongs to. */
  building: string;
  /** The URL of the hosted booking page. */
  url: string;
};

/** Create a building */
export type BuildingsCreateParams = {
  /** Whether the building is currently active. */
  active?: boolean;
  /** The physical address of the building. */
  address: {
    line1?: string;
    line2?: string;
    city?: string;
    /** Two-letter ISO 3166-1 alpha-2 country code. */
    country: string;
    postal_code?: string;
    state?: string | null;
  };
  /** Three-letter ISO currency code, in lowercase. Must be a supported currency. */
  currency: "gbp" | "usd" | "eur" | "sek";
  /** An arbitrary description attached to the building. */
  description?: string | null;
  /** Marketing details displayed for the building. */
  marketing?: {
    /** The ID of the file used as the featured photo for the building. */
    featured_photo?: string | null;
    /** IDs of additional photos used to market the building. */
    photos?: string[];
  };
  /** Set of key-value pairs that you can attach to an object. This can be useful for storing additional information about the object in a structured format. */
  metadata?: Record<string, string> | null;
  /** The name of the building. */
  name: string;
  /** Whether the building is treated as a single unit. */
  single_unit?: boolean;
  /** The type of the building. */
  type?: "block_management" | "commercial" | "residential" | "student";
  /** Default fees applied to units in this building. */
  unit_fees?: {
    /** The default management fee charged to landlords for units in the building. */
    management_fee: number | null;
    /** The fixed management fee amount, in the smallest currency unit, when using a `fixed` fee type. */
    management_fee_amount: number | null;
    /** An optional discount applied to the management fee. `percent_off` is required unless a discount is already set, in which case an omitted field keeps its current value. Set to `null` to remove the discount. */
    management_fee_discount?: {
      /** The timestamp at which the management fee discount ends. Set to `null` for a discount that never ends. */
      end?: number | null;
      /** The percentage discount applied to the management fee. */
      percent_off?: number;
    } | null;
    /** How the management fee is calculated. */
    management_fee_type?: "percentage" | "fixed";
    /** The default renewal fee charged to landlords for units in the building. */
    renewal_fee: number | null;
    /** The default rent review fee charged to landlords for units in the building. */
    rent_review_fee: number | null;
    /** The default tax rate applied to fees charged to landlords for units in the building. */
    tax: number | null;
    /** Whether the default tax rate is inclusive or exclusive of the fee amount. */
    tax_behavior?: "exclusive" | "inclusive";
    /** The default tenant find fee charged to landlords for units in the building. */
    tenant_find_fee: number | null;
  };
  /** Weekly viewing hours for this building. Omit to leave unchanged. `null` inherits the account viewing calendar. */
  viewings_availability?: Record<string, {
    /** The end time of the slot. */
    end_time: string;
    /** The start time of the slot. */
    start_time: string;
  }[]> | null;
  /** Whether bookings from this building's public viewing link need confirmation. Omit to leave unchanged. `null` inherits the account setting. */
  viewings_require_confirmation?: boolean | null;
};
export type BuildingsCreateResponse = Building;

/** Delete a building */
export type BuildingsDeleteParams = {
  /** The identifier of the object. */
  id: string;
};
export type BuildingsDeleteResponse = DeletedObject;

/** List all buildings */
export type BuildingsListParams = {
  /** A limit on the number of objects to be returned, between 1 and 50. Defaults to 20. */
  limit?: number;
  /** The page of results to return, starting at 0. The API skips `offset * limit` objects. Use `has_more` on the response to know when to stop. */
  offset?: number;
  /** Specifies which fields in the response should be expanded. */
  expand?: string[];
  /** Fields to include that the object leaves out unless asked for, such as `applicants` on an application. */
  include?: string[];
};
export type BuildingsListResponse = {
  /** Total number of items in the list. */
  count: number;
  /** Whether more items are available. */
  has_more: boolean;
  object: "list";
  data: Building[];
};

/** Retrieve a building */
export type BuildingsRetrieveParams = {
  /** The identifier of the object. */
  id: string;
  /** Specifies which fields in the response should be expanded. */
  expand?: string[];
  /** Fields to include that the object leaves out unless asked for, such as `applicants` on an application. */
  include?: string[];
};
export type BuildingsRetrieveResponse = Building | DeletedObject;

/** Update a building */
export type BuildingsUpdateParams = {
  /** The identifier of the object. */
  id: string;
  /** Whether the building is currently active. */
  active?: boolean;
  /** The physical address of the building. */
  address?: {
    line1?: string;
    line2?: string;
    city?: string;
    /** Two-letter ISO 3166-1 alpha-2 country code. */
    country: string;
    postal_code?: string;
    state?: string | null;
  };
  /** An arbitrary description attached to the building. */
  description?: string | null;
  /** Marketing details displayed for the building. */
  marketing?: {
    /** The ID of the file used as the featured photo for the building. */
    featured_photo?: string | null;
    /** IDs of additional photos used to market the building. */
    photos?: string[];
  };
  /** Set of key-value pairs that you can attach to an object. This can be useful for storing additional information about the object in a structured format. */
  metadata?: Record<string, string> | null;
  /** The name of the building. */
  name?: string;
  /** The type of the building. */
  type?: "block_management" | "commercial" | "residential" | "student";
  /** Default fees applied to units in this building. */
  unit_fees?: {
    /** The default management fee charged to landlords for units in the building. */
    management_fee: number | null;
    /** The fixed management fee amount, in the smallest currency unit, when using a `fixed` fee type. */
    management_fee_amount: number | null;
    /** An optional discount applied to the management fee. `percent_off` is required unless a discount is already set, in which case an omitted field keeps its current value. Set to `null` to remove the discount. */
    management_fee_discount?: {
      /** The timestamp at which the management fee discount ends. Set to `null` for a discount that never ends. */
      end?: number | null;
      /** The percentage discount applied to the management fee. */
      percent_off?: number;
    } | null;
    /** How the management fee is calculated. */
    management_fee_type?: "percentage" | "fixed";
    /** The default renewal fee charged to landlords for units in the building. */
    renewal_fee: number | null;
    /** The default rent review fee charged to landlords for units in the building. */
    rent_review_fee: number | null;
    /** The default tax rate applied to fees charged to landlords for units in the building. */
    tax: number | null;
    /** Whether the default tax rate is inclusive or exclusive of the fee amount. */
    tax_behavior?: "exclusive" | "inclusive";
    /** The default tenant find fee charged to landlords for units in the building. */
    tenant_find_fee: number | null;
  };
  /** Weekly viewing hours for this building. Omit to leave unchanged. `null` inherits the account viewing calendar. */
  viewings_availability?: Record<string, {
    /** The end time of the slot. */
    end_time: string;
    /** The start time of the slot. */
    start_time: string;
  }[]> | null;
  /** Whether bookings from this building's public viewing link need confirmation. Omit to leave unchanged. `null` inherits the account setting. */
  viewings_require_confirmation?: boolean | null;
};
export type BuildingsUpdateResponse = Building;

/** Cancel a checkout session */
export type CheckoutSessionsCancelParams = {
  /** The identifier of the object. */
  id: string;
};
export type CheckoutSessionsCancelResponse = CheckoutSession;

/** Create a checkout session */
export type CheckoutSessionsCreateParams = {
  /** The description of the checkout session. This will be displayed to the customer. */
  description: string;
  /** Set of key-value pairs that you can attach to an object. This can be useful for storing additional information about the object in a structured format. */
  metadata?: Record<string, string> | null;
  /** The payment method types allowed for this checkout session. */
  payment_method_types?: ("autogiro" | "bacs_debit" | "card" | "card_present" | "bank_transfer" | "direct_transfer" | "gbp_credit_transfer" | "pay_by_bank" | "sepa_debit")[];
  /** The consent collection object. */
  consent_collection?: {
    /** Whether to collect terms of service acceptance. */
    terms_of_service?: boolean;
  };
  /** The currency to use for the checkout session. */
  currency: "gbp" | "usd" | "eur" | "sek";
  /** The custom text object. Used to override the default text for a checkout session. */
  custom_text?: {
    /** The terms of service custom text object. */
    terms_of_service?: {
      /** The terms of service text to display to the customer. Can be up to 1500 characters long. */
      message: string;
    };
  };
  /** The ID of the customer to use for the checkout session. */
  customer: string;
  /** The URL to return to after the checkout session is complete. */
  return_url?: string;
  /** Whether to send an email to the customer with a link to the checkout session. */
  send_email?: boolean;
  /** The subscription data hash. */
  subscription_data: {
    /** A list of invoice items to add to invoices created by the subscription. */
    add_invoice_items?: ({
      /** The amount to be charged, represented as a whole integer if possible. */
      amount: number;
      /** Three-letter ISO currency code, in lowercase. Must be a supported currency. */
      currency: string;
      /** The description for the invoice item, to be displayed to the customer. */
      description: string;
      /** Set of key-value pairs that you can attach to an object. This can be useful for storing additional information about the object in a structured format. */
      metadata?: Record<string, string> | null;
      /** The ID of the price object. */
      price?: string;
      /** The tax percentage to use when calculating the tax amount. */
      tax_percent: number;
      /** The ID of the tax rate object. */
      tax_rate?: string;
      /** The invoice item transfer behavior. The default is automatic. */
      transfer_behavior: "automatic" | "owner" | "none";
      /** ID of the owner that will be the transfer destination. Only allowed when the invoice item transfer behavior is owner. */
      transfer_destination?: string;
      /** The type of the invoice item. */
      type: "charge" | "rent" | "product";
      /** The ID of the unit the invoice item is for. */
      unit?: string | null;
    })[] | null;
    /** The reference point that aligns future billing cycle dates. */
    billing_anchor?: number | null;
    /** Configuration for the billing anchor. */
    billing_anchor_config?: {
      /** The day of the month to anchor billing to. */
      day_of_month: number;
    } | null;
    /** The collection method for the subscription. */
    collection_method: "charge_automatically" | "send_invoice";
    /** The identifier of the coupon to apply to the subscription. The discount is included on the upcoming invoice. Pass `null` to remove the current discount. */
    coupon?: string | null;
    /** Custom fields attached to the subscription invoices. */
    custom_fields?: {
      /** The name of the custom field. */
      name: string;
      /** The value of the custom field. */
      value: string;
    }[];
    /** The number of days before the due date to attempt collection. */
    days_before_collection?: number;
    /** The number of days until the invoice is due. */
    days_until_due?: number | null;
    /** The description of the subscription. */
    description?: string;
    /** The end date of the subscription. */
    end_date?: number | null;
    /** Configuration to compute the end date of the subscription. */
    end_date_config?: {
      /** The day of the month for the end date. */
      day: number;
      /** The month for the end date. */
      month: number;
      /** The year for the end date. */
      year: number;
    } | null;
    /** Set of key-value pairs to attach to the subscription. */
    metadata?: Record<string, string> | null;
    /** The phases of the subscription. Required when interval is custom. */
    phases?: ({
      /** The start date of the phase. */
      start_date: number;
      /** The items in the phase. */
      items: ({
        /** The description of the subscription item. */
        description?: string;
        /** Set of key-value pairs to attach to the subscription item. */
        metadata?: Record<string, string> | null;
        /** The identifier of the price to use for the subscription item. */
        price?: string;
        /** The price data for the subscription item. */
        price_data: {
          /** The amount of the price. */
          amount: number;
          /** The currency of the price. */
          currency: "gbp" | "usd" | "eur" | "sek";
          /** The tax percentage to apply to the price. */
          tax_percent?: number;
        };
        /** Whether to create prorations when creating the subscription item. */
        proration_behavior?: "create_prorations" | "none";
        /** The schedule for the subscription item. */
        schedule?: {
          /** The amount for the scheduled change. */
          amount: number;
          /** The date the scheduled change takes effect. */
          effective_at?: number;
          /** Configuration to compute the effective date of the scheduled change. */
          effective_at_config?: {
            /** The day of the month the scheduled change takes effect. */
            day: number;
            /** The month the scheduled change takes effect. */
            month: number;
            /** The year the scheduled change takes effect. */
            year: number;
          };
        }[] | null;
        /** The identifier of the tax rate for the subscription item. */
        tax_rate?: string;
        /** The transfer behavior for the subscription item. */
        transfer_behavior?: "automatic" | "owner" | "none";
        /** The identifier of the connected account to transfer funds to. */
        transfer_destination?: string;
        /** The type of the subscription item. */
        type: "charge" | "rent" | "product";
        /** The identifier of the unit associated with the subscription item. */
        unit?: string | null;
      })[];
    })[] | null;
    /** The start date of the subscription. */
    start_date?: number | null;
    /** Configuration to compute the start date of the subscription. */
    start_date_config?: {
      /** The day of the month for the start date. */
      day: number;
      /** The month for the start date. */
      month: number;
      /** The year for the start date. */
      year: number;
    } | null;
    /** The identifier of the application to associate with the subscription. */
    application?: string | null;
    /** The billing interval for the subscription. Use `upfront` to bill the whole term as a single payment. */
    interval: "month" | "week" | "custom" | "upfront";
    /** The number of intervals between each billing cycle. Required when interval is not custom. */
    interval_count?: number;
    /** The invoice settings for the subscription. */
    invoice_settings?: {
      /** Custom fields to include on invoices. */
      custom_fields?: {
        /** The name of the custom field. */
        name: string;
        /** The value of the custom field. */
        value: string;
      }[] | null;
    };
    /** The items for the subscription. Required when interval is not custom. */
    items?: ({
      /** The description of the subscription item. */
      description?: string;
      /** Set of key-value pairs to attach to the subscription item. */
      metadata?: Record<string, string> | null;
      /** The identifier of the price to use for the subscription item. */
      price?: string;
      /** The price data for the subscription item. */
      price_data: {
        /** The amount of the price. */
        amount: number;
        /** The currency of the price. */
        currency: "gbp" | "usd" | "eur" | "sek";
        /** The tax percentage to apply to the price. */
        tax_percent?: number;
      };
      /** Whether to create prorations when creating the subscription item. */
      proration_behavior?: "create_prorations" | "none";
      /** The schedule for the subscription item. */
      schedule?: {
        /** The amount for the scheduled change. */
        amount: number;
        /** The date the scheduled change takes effect. */
        effective_at?: number;
        /** Configuration to compute the effective date of the scheduled change. */
        effective_at_config?: {
          /** The day of the month the scheduled change takes effect. */
          day: number;
          /** The month the scheduled change takes effect. */
          month: number;
          /** The year the scheduled change takes effect. */
          year: number;
        };
      }[] | null;
      /** The identifier of the tax rate for the subscription item. */
      tax_rate?: string;
      /** The transfer behavior for the subscription item. */
      transfer_behavior?: "automatic" | "owner" | "none";
      /** The identifier of the connected account to transfer funds to. */
      transfer_destination?: string;
      /** The type of the subscription item. */
      type: "charge" | "rent" | "product";
      /** The identifier of the unit associated with the subscription item. */
      unit?: string | null;
    })[] | null;
    /** Whether to use a future billing date for the first invoice. */
    use_future_billing_date?: boolean;
  };
};
export type CheckoutSessionsCreateResponse = CheckoutSession;

/** List all checkout sessions */
export type CheckoutSessionsListParams = {
  /** A limit on the number of objects to be returned, between 1 and 50. Defaults to 20. */
  limit?: number;
  /** The page of results to return, starting at 0. The API skips `offset * limit` objects. Use `has_more` on the response to know when to stop. */
  offset?: number;
  /** Specifies which fields in the response should be expanded. */
  expand?: string[];
  /** Fields to include that the object leaves out unless asked for, such as `applicants` on an application. */
  include?: string[];
};
export type CheckoutSessionsListResponse = {
  /** Total number of items in the list. */
  count: number;
  /** Whether more items are available. */
  has_more: boolean;
  object: "list";
  data: CheckoutSession[];
};

/** Retrieve a checkout session */
export type CheckoutSessionsRetrieveParams = {
  /** The identifier of the object. */
  id: string;
  /** Specifies which fields in the response should be expanded. */
  expand?: string[];
  /** Fields to include that the object leaves out unless asked for, such as `applicants` on an application. */
  include?: string[];
};
export type CheckoutSessionsRetrieveResponse = CheckoutSession | DeletedObject;

/** Update a checkout session */
export type CheckoutSessionsUpdateParams = {
  /** The identifier of the object. */
  id: string;
  /** The description of the checkout session. This will be displayed to the customer. */
  description?: string;
  /** Set of key-value pairs that you can attach to an object. This can be useful for storing additional information about the object in a structured format. */
  metadata?: Record<string, string> | null;
  /** The payment method types allowed for this checkout session. */
  payment_method_types?: ("autogiro" | "bacs_debit" | "card" | "card_present" | "bank_transfer" | "direct_transfer" | "gbp_credit_transfer" | "pay_by_bank" | "sepa_debit")[];
};
export type CheckoutSessionsUpdateResponse = CheckoutSession;

/** Create a coupon */
export type CouponsCreateParams = {
  /** A positive integer representing the amount to subtract from an invoice total (required if `percent_off` is not passed). */
  amount_off?: number;
  /** A hash containing directions for what this coupon will apply discounts to. */
  applies_to?: {
    /** The types of invoice items the coupon can be applied to. */
    invoice_item_types?: ("rent" | "charge" | "product")[];
  };
  /** Three-letter ISO code for the currency of the `amount_off` parameter (required if `amount_off` is passed). */
  currency?: string;
  /** Specifies how long the discount will be in effect if used on a subscription. */
  duration?: "repeating" | "once" | "forever";
  /** Required only if `duration` is `repeating`, in which case it must be a positive integer that specifies the number of months the discount will be in effect. */
  duration_in_months?: number;
  /** A positive integer specifying the number of times the coupon can be redeemed before it is no longer valid. */
  max_redemptions?: number;
  /** Set of key-value pairs that you can attach to an object. This can be useful for storing additional information about the object in a structured format. */
  metadata?: Record<string, string> | null;
  /** Name of the coupon displayed to customers on, for instance, invoices or receipts. */
  name: string;
  /** A positive float larger than 0, and smaller or equal to 100, that represents the discount the coupon will apply (required if `amount_off` is not passed). */
  percent_off?: number;
  /** Unix timestamp specifying the last time at which the coupon can be redeemed. */
  redeem_by?: number;
};
export type CouponsCreateResponse = Coupon;

/** Delete a coupon */
export type CouponsDeleteParams = {
  /** The identifier of the object. */
  id: string;
};
export type CouponsDeleteResponse = DeletedObject;

/** List all coupons */
export type CouponsListParams = {
  /** A limit on the number of objects to be returned, between 1 and 50. Defaults to 20. */
  limit?: number;
  /** The page of results to return, starting at 0. The API skips `offset * limit` objects. Use `has_more` on the response to know when to stop. */
  offset?: number;
  /** Specifies which fields in the response should be expanded. */
  expand?: string[];
  /** Fields to include that the object leaves out unless asked for, such as `applicants` on an application. */
  include?: string[];
};
export type CouponsListResponse = {
  /** Total number of items in the list. */
  count: number;
  /** Whether more items are available. */
  has_more: boolean;
  object: "list";
  data: Coupon[];
};

/** Retrieve a coupon */
export type CouponsRetrieveParams = {
  /** The identifier of the object. */
  id: string;
  /** Specifies which fields in the response should be expanded. */
  expand?: string[];
  /** Fields to include that the object leaves out unless asked for, such as `applicants` on an application. */
  include?: string[];
};
export type CouponsRetrieveResponse = Coupon | DeletedObject;

/** Update a coupon */
export type CouponsUpdateParams = {
  /** The identifier of the object. */
  id: string;
  /** Name of the coupon displayed to customers on, for instance, invoices or receipts. */
  name: string;
};
export type CouponsUpdateResponse = Coupon;

/** Create a credit grant */
export type CreditGrantsCreateParams = {
  /** The amount to be charged, represented as a whole integer if possible. */
  amount: number;
  /** Configuration that controls when and how the credit grant can be applied. */
  applicability_config?: {
    /** The limits that apply to the credit grant. */
    limits?: {
      /** The maximum amount of credit per invoice item. */
      max_credit_per_invoice_item?: number;
    };
    /** The scope that the credit grant can be applied to. */
    scope?: {
      /** The application ID that must match the invoice application ID. */
      application?: string;
      /** The type of invoice item that the credit grant can be applied to. */
      invoice_item_type?: "rent";
    };
  };
  /** Three-letter ISO currency code, in lowercase. Must be a supported currency. */
  currency: string;
  /** The ID of the customer the credit grant is for. */
  customer: string;
  /** Set of key-value pairs that you can attach to an object. This can be useful for storing additional information about the object in a structured format. */
  metadata?: Record<string, string> | null;
  /** The name of the credit grant. This will be displayed to the customer. */
  name: string;
};
export type CreditGrantsCreateResponse = CreditGrant;

/** List all credit grants */
export type CreditGrantsListParams = {
  /** A limit on the number of objects to be returned, between 1 and 50. Defaults to 20. */
  limit?: number;
  /** The page of results to return, starting at 0. The API skips `offset * limit` objects. Use `has_more` on the response to know when to stop. */
  offset?: number;
  /** Specifies which fields in the response should be expanded. */
  expand?: string[];
  /** Fields to include that the object leaves out unless asked for, such as `applicants` on an application. */
  include?: string[];
};
export type CreditGrantsListResponse = {
  /** Total number of items in the list. */
  count: number;
  /** Whether more items are available. */
  has_more: boolean;
  object: "list";
  data: CreditGrant[];
};

/** Retrieve a credit grant */
export type CreditGrantsRetrieveParams = {
  /** The identifier of the object. */
  id: string;
  /** Specifies which fields in the response should be expanded. */
  expand?: string[];
  /** Fields to include that the object leaves out unless asked for, such as `applicants` on an application. */
  include?: string[];
};
export type CreditGrantsRetrieveResponse = CreditGrant | DeletedObject;

/** Update a credit grant */
export type CreditGrantsUpdateParams = {
  /** The identifier of the object. */
  id: string;
  /** The name of the credit grant. This will be displayed to the customer. */
  name?: string | null;
  /** The metadata for the credit grant. */
  metadata?: Record<string, string> | null;
};
export type CreditGrantsUpdateResponse = CreditGrant;

/** Void a credit grant */
export type CreditGrantsVoidParams = {
  /** The identifier of the object. */
  id: string;
};
export type CreditGrantsVoidResponse = CreditGrant;

/** Create a credit note */
export type CreditNotesCreateParams = {
  /** The ID of the invoice the credit note is for. */
  invoice: string;
  /** The integer amount in cents representing the amount to credit the customer’s balance, which will be automatically applied to their next invoice. */
  credit_amount?: number;
  /** The credit note’s memo appears on the credit note PDF. */
  memo?: string | null;
  /** The metadata for the credit note. */
  metadata?: Record<string, string> | null;
  /** The data for the new invoice. */
  new_invoice_data?: {
    /** The ID of the account the new invoice is for. */
    account: string;
    /** The ID of the application the new invoice is for. */
    application: string;
    /** The end date of the period for the new invoice. */
    period_end: number | null;
    /** The start date of the period for the new invoice. */
    period_start: number;
  };
  /** The credit note amount that was paid out of band. */
  out_of_band_amount?: number;
  /** The reason for issuing the credit note. */
  reason?: "discount" | "duplicate" | "fraudulent" | "order_change" | "product_unsatisfactory" | "other";
  /** The behavior for returning the credit note amount. */
  return_behavior?: "customer_balance" | "out_of_band" | "new_invoice" | "refund";
  /** A list of up to 10 line items to issue credit for. */
  lines: {
    /** The amount of the credit note line item. */
    amount: number;
    /** The ID of the invoice item the credit note line item is for. */
    invoice_item: string;
    /** The type of the credit note line item. */
    type: "invoice_item";
  }[];
};
export type CreditNotesCreateResponse = CreditNote;

/** Retrieve a credit note's line items */
export type CreditNotesLinesParams = {
  /** The identifier of the object. */
  id: string;
  /** A limit on the number of objects to be returned, between 1 and 50. Defaults to 20. */
  limit?: number;
  /** The page of results to return, starting at 0. The API skips `offset * limit` objects. Use `has_more` on the response to know when to stop. */
  offset?: number;
  /** Specifies which fields in the response should be expanded. */
  expand?: string[];
  /** Fields to include that the object leaves out unless asked for, such as `applicants` on an application. */
  include?: string[];
  /** Only return lines with this status. */
  status?: string;
};
export type CreditNotesLinesResponse = {
  /** Total number of items in the list. */
  count: number;
  /** Whether more items are available. */
  has_more: boolean;
  object: "list";
  data: ({
    /** Unique identifier for the object. */
    id: string;
    /** Time at which the object was created. Measured in seconds since the Unix epoch. */
    created: number;
    /** The account that the object belongs to. Only returned if the request is made with a valid Yorlet-Context header. */
    account?: string;
    /** Only returned if the object has been deleted. */
    deleted?: boolean;
    object: "credit_note_line_item";
    /** The amount of the credit note line item. */
    amount: number;
    /** The amount of the credit note line item excluding tax. */
    amount_excluding_tax: number;
    /** The ID of the credit note the credit note line item is for. May be null when returned from the preview endpoint, where the parent credit note has not yet been created. */
    credit_note: string | null;
    /** Three-letter ISO currency code, in lowercase. Must be a supported currency. */
    currency: "gbp" | "usd" | "eur" | "sek";
    /** The description of the credit note line item. */
    description: string;
    /** The ID of the invoice item the credit note line item is for. */
    invoice_item: string;
    /** The pretax credit amounts for the credit note line item. */
    pretax_credit_amounts: {
      /** The amount of the pretax credit for the credit note line item. */
      amount: number;
      /** The ID of the credit grant the pretax credit is for. */
      credit_grant: string;
      /** The display name of the pretax credit for the credit note line item. */
      display_name: string;
      /** The ID of the invoice item the pretax credit is for. */
      invoice_item: string;
      /** The type of the pretax credit for the credit note line item. */
      type: "credit_grant";
    }[];
    /** The tax amounts for the credit note line item. */
    tax_amounts: {
      /** The amount of the tax for the credit note line item. */
      amount: number;
      /** The rate of the tax for the credit note line item. */
      tax_rate: number;
      /** The taxable amount of the tax for the credit note line item. */
      taxable_amount: number;
    }[];
    /** The type of the credit note line item. */
    type: "invoice_item";
  })[];
};

/** List all credit notes */
export type CreditNotesListParams = {
  /** A limit on the number of objects to be returned, between 1 and 50. Defaults to 20. */
  limit?: number;
  /** The page of results to return, starting at 0. The API skips `offset * limit` objects. Use `has_more` on the response to know when to stop. */
  offset?: number;
  /** Specifies which fields in the response should be expanded. */
  expand?: string[];
  /** Fields to include that the object leaves out unless asked for, such as `applicants` on an application. */
  include?: string[];
};
export type CreditNotesListResponse = {
  /** Total number of items in the list. */
  count: number;
  /** Whether more items are available. */
  has_more: boolean;
  object: "list";
  data: CreditNote[];
};

/** Preview a credit note */
export type CreditNotesPreviewParams = {
  /** The ID of the invoice the credit note is for. */
  invoice: string;
  /** The integer amount in cents representing the amount to credit the customer’s balance, which will be automatically applied to their next invoice. */
  credit_amount?: number;
  /** The credit note’s memo appears on the credit note PDF. */
  memo?: string | null;
  /** The metadata for the credit note. */
  metadata?: Record<string, string> | null;
  /** The data for the new invoice. */
  new_invoice_data?: {
    /** The ID of the account the new invoice is for. */
    account: string;
    /** The ID of the application the new invoice is for. */
    application: string;
    /** The end date of the period for the new invoice. */
    period_end: number | null;
    /** The start date of the period for the new invoice. */
    period_start: number;
  };
  /** The credit note amount that was paid out of band. */
  out_of_band_amount?: number;
  /** The reason for issuing the credit note. */
  reason?: "discount" | "duplicate" | "fraudulent" | "order_change" | "product_unsatisfactory" | "other";
  /** The behavior for returning the credit note amount. */
  return_behavior?: "customer_balance" | "out_of_band" | "new_invoice" | "refund";
  /** A list of up to 10 line items to issue credit for. */
  lines: {
    /** The amount of the credit note line item. */
    amount: number;
    /** The ID of the invoice item the credit note line item is for. */
    invoice_item: string;
    /** The type of the credit note line item. */
    type: "invoice_item";
  }[];
};
export type CreditNotesPreviewResponse = CreditNote;

/** Retrieve a credit note */
export type CreditNotesRetrieveParams = {
  /** The identifier of the object. */
  id: string;
  /** Specifies which fields in the response should be expanded. */
  expand?: string[];
  /** Fields to include that the object leaves out unless asked for, such as `applicants` on an application. */
  include?: string[];
};
export type CreditNotesRetrieveResponse = CreditNote | DeletedObject;

/** Update a credit note */
export type CreditNotesUpdateParams = {
  /** The identifier of the object. */
  id: string;
  /** The credit note’s memo appears on the credit note PDF. */
  memo?: string | null;
  /** The metadata for the credit note. */
  metadata?: Record<string, string> | null;
};
export type CreditNotesUpdateResponse = CreditNote;

/** Void a credit note */
export type CreditNotesVoidParams = {
  /** The identifier of the object. */
  id: string;
};
export type CreditNotesVoidResponse = CreditNote;

/** Create a customer balance transaction */
export type CustomerBalanceTransactionsCreateParams = {
  /** The amount of the transaction. */
  amount: number;
  /** The ID of the application the customer balance transaction is for. */
  application?: string | null;
  /** The currency of the transaction. */
  currency: string;
  /** The ID of the customer the customer balance transaction is for. */
  customer: string;
  /** An arbitrary string attached to the object. Often useful for displaying to users. */
  description: string | null;
};
export type CustomerBalanceTransactionsCreateResponse = {
  /** Unique identifier for the object. */
  id: string;
  /** Time at which the object was created. Measured in seconds since the Unix epoch. */
  created: number;
  /** The account that the object belongs to. Only returned if the request is made with a valid Yorlet-Context header. */
  account?: string;
  /** Only returned if the object has been deleted. */
  deleted?: boolean;
  object: "customer_balance_transaction";
  /** The amount of the transaction. */
  amount: number;
  /** The ID of the application this balance is reserved for, if scoped. */
  application?: string | null;
  /** The currency of the transaction. */
  currency: string;
  /** The customer this transaction is for. */
  customer: string | Record<string, unknown>;
  /** An arbitrary string attached to the object. Often useful for displaying to users. */
  description: string | null;
  /** The ending balance of the transaction. */
  ending_balance: number;
  /** The invoice attached to the transaction. */
  invoice: string | null;
  /** The type of the transaction. */
  type: "adjustment" | "advance_rent" | "applied_to_invoice" | "credit_note" | "holding_fee" | "payment" | "refund" | "rent" | "unapplied_from_invoice" | null;
};

/** List all customer balance transactions */
export type CustomerBalanceTransactionsListParams = {
  /** A limit on the number of objects to be returned, between 1 and 50. Defaults to 20. */
  limit?: number;
  /** The page of results to return, starting at 0. The API skips `offset * limit` objects. Use `has_more` on the response to know when to stop. */
  offset?: number;
  /** Specifies which fields in the response should be expanded. */
  expand?: string[];
  /** Fields to include that the object leaves out unless asked for, such as `applicants` on an application. */
  include?: string[];
};
export type CustomerBalanceTransactionsListResponse = {
  /** Total number of items in the list. */
  count: number;
  /** Whether more items are available. */
  has_more: boolean;
  object: "list";
  data: ({
    /** Unique identifier for the object. */
    id: string;
    /** Time at which the object was created. Measured in seconds since the Unix epoch. */
    created: number;
    /** The account that the object belongs to. Only returned if the request is made with a valid Yorlet-Context header. */
    account?: string;
    /** Only returned if the object has been deleted. */
    deleted?: boolean;
    object: "customer_balance_transaction";
    /** The amount of the transaction. */
    amount: number;
    /** The ID of the application this balance is reserved for, if scoped. */
    application?: string | null;
    /** The currency of the transaction. */
    currency: string;
    /** The customer this transaction is for. */
    customer: string | Record<string, unknown>;
    /** An arbitrary string attached to the object. Often useful for displaying to users. */
    description: string | null;
    /** The ending balance of the transaction. */
    ending_balance: number;
    /** The invoice attached to the transaction. */
    invoice: string | null;
    /** The type of the transaction. */
    type: "adjustment" | "advance_rent" | "applied_to_invoice" | "credit_note" | "holding_fee" | "payment" | "refund" | "rent" | "unapplied_from_invoice" | null;
  })[];
};

/** Update a customer balance transaction */
export type CustomerBalanceTransactionsUpdateParams = {
  /** The identifier of the object. */
  id: string;
  /** The ID of the application to reserve this balance for, or null to make it unscoped. */
  application?: string | null;
};
export type CustomerBalanceTransactionsUpdateResponse = {
  /** Unique identifier for the object. */
  id: string;
  /** Time at which the object was created. Measured in seconds since the Unix epoch. */
  created: number;
  /** The account that the object belongs to. Only returned if the request is made with a valid Yorlet-Context header. */
  account?: string;
  /** Only returned if the object has been deleted. */
  deleted?: boolean;
  object: "customer_balance_transaction";
  /** The amount of the transaction. */
  amount: number;
  /** The ID of the application this balance is reserved for, if scoped. */
  application?: string | null;
  /** The currency of the transaction. */
  currency: string;
  /** The customer this transaction is for. */
  customer: string | Record<string, unknown>;
  /** An arbitrary string attached to the object. Often useful for displaying to users. */
  description: string | null;
  /** The ending balance of the transaction. */
  ending_balance: number;
  /** The invoice attached to the transaction. */
  invoice: string | null;
  /** The type of the transaction. */
  type: "adjustment" | "advance_rent" | "applied_to_invoice" | "credit_note" | "holding_fee" | "payment" | "refund" | "rent" | "unapplied_from_invoice" | null;
};

/** Create a customer */
export type CustomersCreateParams = {
  /** The customer's email address. */
  email: string;
  /** The customer's address. */
  address?: {
    line1?: string | null;
    line2?: string | null;
    city?: string | null;
    country?: string | null;
    postal_code?: string | null;
    state?: string | null;
  };
  /** An arbitrary description attached to the customer. */
  description?: string;
  /** The prefix for the customer used to generate unique invoice numbers. */
  invoice_prefix?: string;
  /** Invoicing preferences for the customer. */
  invoicing?: {
    /** Whether the customer should receive arrears emails. */
    arrears_emails?: boolean;
    /** Email addresses to CC on invoice emails. */
    email_cc?: string[];
    /** The primary email address to send invoices to. Defaults to the customer email when not set. */
    email_to?: string;
  };
  /** Legal information about the customer. */
  legal?: {
    /** The customer's date of birth. */
    dob?: {
      day: number;
      month: number;
      year: number;
    };
    /** The customer's legal first name. */
    first_name?: string;
    /** The customer's legal last name. */
    last_name?: string;
  };
  /** Set of key-value pairs that you can attach to an object. This can be useful for storing additional information about the object in a structured format. */
  metadata?: Record<string, string> | null;
  /** The customer's full name. */
  name?: string;
  /** The sequence to be used for the next invoice issued to this customer. */
  next_invoice_sequence?: number;
  /** The customer's phone number. */
  phone?: string;
};
export type CustomersCreateResponse = Customer;

/** Delete a customer */
export type CustomersDeleteParams = {
  /** The identifier of the object. */
  id: string;
};
export type CustomersDeleteResponse = DeletedObject;

/** List all customers */
export type CustomersListParams = {
  /** A limit on the number of objects to be returned, between 1 and 50. Defaults to 20. */
  limit?: number;
  /** The page of results to return, starting at 0. The API skips `offset * limit` objects. Use `has_more` on the response to know when to stop. */
  offset?: number;
  /** Specifies which fields in the response should be expanded. */
  expand?: string[];
  /** Fields to include that the object leaves out unless asked for, such as `applicants` on an application. */
  include?: string[];
  /** Only return customers whose active tenancy is this one. */
  active_tenancy?: string;
  /** Only return archived (`true`) or unarchived (`false`) customers. Defaults to unarchived. */
  archived?: boolean;
  /** Only return delinquent, or current, customers. */
  delinquent?: boolean;
  /** Only return customers with this email address. */
  email?: string;
  /** Only return residents, or non-residents. */
  resident?: boolean;
  /** Only return customers with this risk level, or any of these risk levels. */
  risk_level?: string | string[];
  /** Only return customers of this type. */
  type?: string;
};
export type CustomersListResponse = {
  /** Total number of items in the list. */
  count: number;
  /** Whether more items are available. */
  has_more: boolean;
  object: "list";
  data: Customer[];
};

/** Retrieve a customer */
export type CustomersRetrieveParams = {
  /** The identifier of the object. */
  id: string;
  /** Specifies which fields in the response should be expanded. */
  expand?: string[];
  /** Fields to include that the object leaves out unless asked for, such as `applicants` on an application. */
  include?: string[];
};
export type CustomersRetrieveResponse = Customer | DeletedObject;

/** Update a customer */
export type CustomersUpdateParams = {
  /** The identifier of the object. */
  id: string;
  /** The customer's email address. */
  email?: string;
  /** The customer's address. */
  address?: {
    line1?: string | null;
    line2?: string | null;
    city?: string | null;
    country?: string | null;
    postal_code?: string | null;
    state?: string | null;
  };
  /** An arbitrary description attached to the customer. */
  description?: string;
  /** The prefix for the customer used to generate unique invoice numbers. */
  invoice_prefix?: string;
  /** Invoicing preferences for the customer. */
  invoicing?: {
    /** Whether the customer should receive arrears emails. */
    arrears_emails?: boolean;
    /** Email addresses to CC on invoice emails. */
    email_cc?: string[];
    /** The primary email address to send invoices to. Defaults to the customer email when not set. */
    email_to?: string;
  };
  /** Legal information about the customer. */
  legal?: {
    /** The customer's date of birth. */
    dob?: {
      day: number;
      month: number;
      year: number;
    };
    /** The customer's legal first name. */
    first_name?: string;
    /** The customer's legal last name. */
    last_name?: string;
  };
  /** Set of key-value pairs that you can attach to an object. This can be useful for storing additional information about the object in a structured format. */
  metadata?: Record<string, string> | null;
  /** The customer's full name. */
  name?: string;
  /** The sequence to be used for the next invoice issued to this customer. */
  next_invoice_sequence?: number;
  /** The customer's phone number. */
  phone?: string;
  /** Whether the customer is archived. */
  archived?: boolean;
};
export type CustomersUpdateResponse = Customer;

/** Activate a deposit */
export type DepositsActivateParams = {
  /** The identifier of the object. */
  id: string;
  /** The amount of the deposit. */
  amount?: number;
  assignee?: string | null;
  /** An arbitrary string attached to the object. Often useful for displaying to users. */
  description?: string;
  /** Whether the deposit is handled externally or not. Usually this means the landlord or a third party has registered the deposit and will handle it. */
  handled_externally?: boolean;
  /** Set of key-value pairs that you can attach to an object. This can be useful for storing additional information about the object in a structured format. */
  metadata?: Record<string, string> | null;
  /** A hash containing details of the deposit scheme. */
  scheme?: {
    /** The certificate ID of the deposit scheme. */
    certificate?: string | null;
    /** The provider of the deposit scheme. */
    provider?: "dps" | "mydeposits" | "tds";
    /** The registration number of the deposit scheme. */
    registration_number?: string | null;
    /** The type of deposit scheme. */
    type?: "custodial" | "insured";
  };
  /** A hash containing details of the automatic deposit. */
  automatic_deposit?: {
    /** The ID of the branch to automatically deposit the funds to. */
    branch_id?: string | null;
    /** Whether to automatically deposit the funds. */
    enabled: boolean;
    scheme_provider?: "dps" | "mydeposits" | "tds" | null;
    scheme_type?: "custodial" | "insured" | null;
  };
  /** Whether to automatically transfer the deposit to the owner accounts. */
  automatic_transfers?: boolean;
  /** Whether to send an email to the tenant. */
  send_email?: boolean;
};
export type DepositsActivateResponse = Deposit;

/** Accept a deposit charge */
export type DepositsChargesAcceptParams = {
  /** The identifier of the object. */
  id: string;
  /** The identifier of the charge. */
  chargeId: string;
  /** The customer declaration hash. */
  customer_declaration: {
    /** The date of the customer declaration. */
    date: number;
    /** The IP address of the customer declaration. */
    ip: string;
  };
};
export type DepositsChargesAcceptResponse = DepositCharge;

/** Cancel a deposit charge */
export type DepositsChargesCancelParams = {
  /** The identifier of the object. */
  id: string;
  /** The identifier of the charge. */
  chargeId: string;
};
export type DepositsChargesCancelResponse = DepositCharge;

/** Create a deposit charge */
export type DepositsChargesCreateParams = {
  /** The identifier of the object. */
  id: string;
  /** The description of the deposit charge. */
  description?: string;
  /** Set of key-value pairs that you can attach to an object. This can be useful for storing additional information about the object in a structured format. */
  metadata?: Record<string, string> | null;
  /** The amount of the deposit charge. */
  amount: number;
  /** The ID of an owner to allocate the funds to. */
  destination?: string | null;
  /** The type of the deposit charge. */
  type: "arrears" | "charge" | "dilapidation" | "other";
};
export type DepositsChargesCreateResponse = DepositCharge;

/** Delete a deposit charge */
export type DepositsChargesDeleteParams = {
  /** The identifier of the object. */
  id: string;
  /** The identifier of the charge. */
  chargeId: string;
};
export type DepositsChargesDeleteResponse = DeletedObject;

/** Dispute a deposit charge */
export type DepositsChargesDisputeParams = {
  /** The identifier of the object. */
  id: string;
  /** The identifier of the charge. */
  chargeId: string;
  /** Comments explaining the reason for the dispute. */
  comments: string;
  /** The counter amount that the customer is willing to accept. */
  counter_amount: number;
};
export type DepositsChargesDisputeResponse = DepositCharge;

/** List all deposit charges */
export type DepositsChargesListParams = {
  /** The identifier of the object. */
  id: string;
  /** A limit on the number of objects to be returned, between 1 and 50. Defaults to 20. */
  limit?: number;
  /** The page of results to return, starting at 0. The API skips `offset * limit` objects. Use `has_more` on the response to know when to stop. */
  offset?: number;
  /** Specifies which fields in the response should be expanded. */
  expand?: string[];
  /** Fields to include that the object leaves out unless asked for, such as `applicants` on an application. */
  include?: string[];
};
export type DepositsChargesListResponse = {
  /** Total number of items in the list. */
  count: number;
  /** Whether more items are available. */
  has_more: boolean;
  object: "list";
  data: DepositCharge[];
};

/** Retrieve a deposit charge */
export type DepositsChargesRetrieveParams = {
  /** The identifier of the object. */
  id: string;
  /** The identifier of the charge. */
  chargeId: string;
  /** Specifies which fields in the response should be expanded. */
  expand?: string[];
  /** Fields to include that the object leaves out unless asked for, such as `applicants` on an application. */
  include?: string[];
};
export type DepositsChargesRetrieveResponse = DepositCharge | DeletedObject;

/** Update a deposit charge */
export type DepositsChargesUpdateParams = {
  /** The identifier of the object. */
  id: string;
  /** The identifier of the charge. */
  chargeId: string;
  /** The description of the deposit charge. */
  description?: string;
  /** Set of key-value pairs that you can attach to an object. This can be useful for storing additional information about the object in a structured format. */
  metadata?: Record<string, string> | null;
};
export type DepositsChargesUpdateResponse = DepositCharge;

/** Create a deposit */
export type DepositsCreateParams = {
  /** The amount of the deposit. */
  amount?: number;
  assignee?: string | null;
  /** An arbitrary string attached to the object. Often useful for displaying to users. */
  description?: string;
  /** Whether the deposit is handled externally or not. Usually this means the landlord or a third party has registered the deposit and will handle it. */
  handled_externally?: boolean;
  /** Set of key-value pairs that you can attach to an object. This can be useful for storing additional information about the object in a structured format. */
  metadata?: Record<string, string> | null;
  /** A hash containing details of the deposit scheme. */
  scheme?: {
    /** The certificate ID of the deposit scheme. */
    certificate?: string | null;
    /** The provider of the deposit scheme. */
    provider?: "dps" | "mydeposits" | "tds";
    /** The registration number of the deposit scheme. */
    registration_number?: string | null;
    /** The type of deposit scheme. */
    type?: "custodial" | "insured";
  };
  /** The ID of the application this deposit is for. */
  application: string;
  /** A hash containing details of the automatic deposit. */
  automatic_deposit?: {
    /** The ID of the branch to automatically deposit the funds to. */
    branch_id?: string | null;
    /** Whether to automatically deposit the funds. */
    enabled: boolean;
    scheme_provider?: "dps" | "mydeposits" | "tds" | null;
    scheme_type?: "custodial" | "insured" | null;
  } | null;
  /** The ISO 3166-1 alpha-2 country code of the deposit. */
  country?: string;
  workspace?: string;
};
export type DepositsCreateResponse = Deposit;

/** Delete a deposit */
export type DepositsDeleteParams = {
  /** The identifier of the object. */
  id: string;
};
export type DepositsDeleteResponse = DeletedObject;

/** List all deposits */
export type DepositsListParams = {
  /** A limit on the number of objects to be returned, between 1 and 50. Defaults to 20. */
  limit?: number;
  /** The page of results to return, starting at 0. The API skips `offset * limit` objects. Use `has_more` on the response to know when to stop. */
  offset?: number;
  /** Specifies which fields in the response should be expanded. */
  expand?: string[];
  /** Fields to include that the object leaves out unless asked for, such as `applicants` on an application. */
  include?: string[];
};
export type DepositsListResponse = {
  /** Total number of items in the list. */
  count: number;
  /** Whether more items are available. */
  has_more: boolean;
  object: "list";
  data: Deposit[];
};

/** Mark a deposit as returned */
export type DepositsMarkReturnedParams = {
  /** The identifier of the object. */
  id: string;
  /** The date the deposit was returned. */
  returned_at?: number | null;
};
export type DepositsMarkReturnedResponse = Deposit;

/** Retrieve a deposit */
export type DepositsRetrieveParams = {
  /** The identifier of the object. */
  id: string;
  /** Specifies which fields in the response should be expanded. */
  expand?: string[];
  /** Fields to include that the object leaves out unless asked for, such as `applicants` on an application. */
  include?: string[];
};
export type DepositsRetrieveResponse = Deposit | DeletedObject;

/** Return a deposit */
export type DepositsReturnParams = {
  /** The identifier of the object. */
  id: string;
  /** Whether to automatically transfer the deposit to the owner accounts. */
  automatic_transfers?: boolean;
};
export type DepositsReturnResponse = Deposit;

/** Mark a deposit as transferred */
export type DepositsTransferParams = {
  /** The identifier of the object. */
  id: string;
  /** The date the deposit was transferred. */
  transferred_at?: number | null;
};
export type DepositsTransferResponse = Deposit;

/** Update a deposit */
export type DepositsUpdateParams = {
  /** The identifier of the object. */
  id: string;
  /** The amount of the deposit. */
  amount?: number;
  assignee?: string | null;
  /** An arbitrary string attached to the object. Often useful for displaying to users. */
  description?: string;
  /** Whether the deposit is handled externally or not. Usually this means the landlord or a third party has registered the deposit and will handle it. */
  handled_externally?: boolean;
  /** Set of key-value pairs that you can attach to an object. This can be useful for storing additional information about the object in a structured format. */
  metadata?: Record<string, string> | null;
  /** A hash containing details of the deposit scheme. */
  scheme?: {
    /** The certificate ID of the deposit scheme. */
    certificate?: string | null;
    /** The provider of the deposit scheme. */
    provider?: "dps" | "mydeposits" | "tds";
    /** The registration number of the deposit scheme. */
    registration_number?: string | null;
    /** The type of deposit scheme. */
    type?: "custodial" | "insured";
  };
};
export type DepositsUpdateResponse = Deposit;

/** List all disputes */
export type DisputesListParams = {
  /** A limit on the number of objects to be returned, between 1 and 50. Defaults to 20. */
  limit?: number;
  /** The page of results to return, starting at 0. The API skips `offset * limit` objects. Use `has_more` on the response to know when to stop. */
  offset?: number;
  /** Specifies which fields in the response should be expanded. */
  expand?: string[];
  /** Fields to include that the object leaves out unless asked for, such as `applicants` on an application. */
  include?: string[];
};
export type DisputesListResponse = {
  /** Total number of items in the list. */
  count: number;
  /** Whether more items are available. */
  has_more: boolean;
  object: "list";
  data: Dispute[];
};

/** Mark a dispute as resolved */
export type DisputesMarkResolvedParams = {
  /** The identifier of the object. */
  id: string;
};
export type DisputesMarkResolvedResponse = Dispute;

/** Retrieve a dispute */
export type DisputesRetrieveParams = {
  /** The identifier of the object. */
  id: string;
  /** Specifies which fields in the response should be expanded. */
  expand?: string[];
  /** Fields to include that the object leaves out unless asked for, such as `applicants` on an application. */
  include?: string[];
};
export type DisputesRetrieveResponse = Dispute | DeletedObject;

/** Submit dispute evidence */
export type DisputesSubmitEvidenceParams = {
  /** The identifier of the object. */
  id: string;
  /** Whether to immediately submit the evidence to the bank. If `false`, the evidence is staged on the dispute and can be submitted later. Defaults to `true`. */
  submit?: boolean;
};
export type DisputesSubmitEvidenceResponse = Dispute;

/** Update a dispute */
export type DisputesUpdateParams = {
  /** The identifier of the object. */
  id: string;
  /** The identifier of the user the dispute is assigned to. */
  assignee?: string | null;
  /** Evidence to upload to support the dispute. */
  evidence?: {
    /** Any communication with the customer that you feel is relevant to your case. */
    customer_communication?: string | null;
    /** A description of the product or service that was sold. */
    product_description?: string | null;
    /** Your refund policy, as shown to the customer. */
    refund_policy?: string | null;
    /** Documentation demonstrating that the customer was shown your refund policy prior to purchase. */
    refund_policy_disclosure?: string | null;
    /** A justification for why the customer is not entitled to a refund. */
    refund_refusal_explanation?: string | null;
    /** The date on which the service was provided. */
    service_date?: number | null;
    /** Documentation showing proof that a service was provided to the customer. */
    service_documentation?: string | null;
    /** Any additional evidence or statements, such as why you should win the dispute. */
    uncategorized_text?: string | null;
  };
};
export type DisputesUpdateResponse = Dispute;

/** Create a document */
export type DocumentsCreateParams = {
  /** The ID of the application the document is associated with. */
  application?: string;
  /** The ID of the customer the document is associated with. */
  customer?: string;
  /** The ID of the enquiry the document is associated with. */
  enquiry?: string;
  /** The ID of the file the document references. */
  file: string;
  /** The ID of the maintenance issue the document is associated with. */
  maintenance_issue?: string;
  /** The name of the document. */
  name: string;
  /** The ID of the owner the document is associated with. */
  owner?: string;
  /** The ID of the renewal intent the document is associated with. */
  renewal_intent?: string;
  /** Whether the document is visible to the associated customer. */
  visible?: boolean;
  /** The ID of the workspace to attach the document to. */
  workspace?: string;
};
export type DocumentsCreateResponse = Document;

/** Delete a document */
export type DocumentsDeleteParams = {
  /** The identifier of the object. */
  id: string;
};
export type DocumentsDeleteResponse = DeletedObject;

/** List all documents */
export type DocumentsListParams = {
  /** A limit on the number of objects to be returned, between 1 and 50. Defaults to 20. */
  limit?: number;
  /** The page of results to return, starting at 0. The API skips `offset * limit` objects. Use `has_more` on the response to know when to stop. */
  offset?: number;
  /** Specifies which fields in the response should be expanded. */
  expand?: string[];
  /** Fields to include that the object leaves out unless asked for, such as `applicants` on an application. */
  include?: string[];
};
export type DocumentsListResponse = {
  /** Total number of items in the list. */
  count: number;
  /** Whether more items are available. */
  has_more: boolean;
  object: "list";
  data: Document[];
};

/** Retrieve a document */
export type DocumentsRetrieveParams = {
  /** The identifier of the object. */
  id: string;
  /** Specifies which fields in the response should be expanded. */
  expand?: string[];
  /** Fields to include that the object leaves out unless asked for, such as `applicants` on an application. */
  include?: string[];
};
export type DocumentsRetrieveResponse = Document | DeletedObject;

/** Update a document */
export type DocumentsUpdateParams = {
  /** The identifier of the object. */
  id: string;
  /** The name of the document. */
  name?: string;
};
export type DocumentsUpdateResponse = Document;

/** Check address availability */
export type EmailAddressesAvailabilityParams = {
  /** The part of the address before the `@`. */
  local_part: string;
  /** The domain. Defaults to the managed email domain. */
  domain?: string;
};
export type EmailAddressesAvailabilityResponse = {
  object: "email_address_availability";
  available: boolean;
  address: string;
  reason: string | null;
};

/** Create an email address */
export type EmailAddressesCreateParams = {
  /** The local-part to provision, e.g. `vita` for vita@yorlet.email. */
  local_part: string;
  /** The domain to use. Defaults to the Yorlet-managed domain. Must be a verified custom domain when set. */
  domain?: string;
  /** The display name used in the From header. */
  display_name?: string;
  /** Set this address as the agent’s sending identity. Defaults to true when it is the account’s first address. */
  agent?: boolean;
  /** Which party to match first when an inbound sender could be a customer or an owner. Defaults to `customer`. */
  match_priority?: "customer" | "owner";
};
export type EmailAddressesCreateResponse = {
  /** Unique identifier for the object. */
  id: string;
  /** Time at which the object was created. Measured in seconds since the Unix epoch. */
  created: number;
  /** The account that the object belongs to. Only returned if the request is made with a valid Yorlet-Context header. */
  account?: string;
  /** Only returned if the object has been deleted. */
  deleted?: boolean;
  object: "email_address";
  /** The full email address, lowercase. */
  address: string;
  /** Whether this is the address the agent sends from. At most one address per account may be flagged. */
  agent: boolean;
  /** The display name used in the From header. */
  display_name: string | null;
  /** The domain portion of the address. */
  domain: string;
  /** The local-part portion of the address. */
  local_part: string;
  /** Which party to match first when an inbound sender could be a customer or an owner. Defaults to `customer`. */
  match_priority: "customer" | "owner";
};

/** Delete an email address */
export type EmailAddressesDeleteParams = {
  /** The identifier of the object. */
  id: string;
};
export type EmailAddressesDeleteResponse = DeletedObject;

/** List email addresses */
export type EmailAddressesListParams = {
  /** A limit on the number of objects to be returned, between 1 and 50. Defaults to 20. */
  limit?: number;
  /** The page of results to return, starting at 0. The API skips `offset * limit` objects. Use `has_more` on the response to know when to stop. */
  offset?: number;
  /** Specifies which fields in the response should be expanded. */
  expand?: string[];
  /** Fields to include that the object leaves out unless asked for, such as `applicants` on an application. */
  include?: string[];
};
export type EmailAddressesListResponse = {
  /** Total number of items in the list. */
  count: number;
  /** Whether more items are available. */
  has_more: boolean;
  object: "list";
  data: ({
    /** Unique identifier for the object. */
    id: string;
    /** Time at which the object was created. Measured in seconds since the Unix epoch. */
    created: number;
    /** The account that the object belongs to. Only returned if the request is made with a valid Yorlet-Context header. */
    account?: string;
    /** Only returned if the object has been deleted. */
    deleted?: boolean;
    object: "email_address";
    /** The full email address, lowercase. */
    address: string;
    /** Whether this is the address the agent sends from. At most one address per account may be flagged. */
    agent: boolean;
    /** The display name used in the From header. */
    display_name: string | null;
    /** The domain portion of the address. */
    domain: string;
    /** The local-part portion of the address. */
    local_part: string;
    /** Which party to match first when an inbound sender could be a customer or an owner. Defaults to `customer`. */
    match_priority: "customer" | "owner";
  })[];
};

/** Update an email address */
export type EmailAddressesUpdateParams = {
  /** The identifier of the object. */
  id: string;
  /** The display name used in the From header. */
  display_name?: string | null;
  /** Set this address as the agent’s sending identity. */
  agent?: boolean;
  /** Which party to match first when an inbound sender could be a customer or an owner. Defaults to `customer`. */
  match_priority?: "customer" | "owner";
};
export type EmailAddressesUpdateResponse = {
  /** Unique identifier for the object. */
  id: string;
  /** Time at which the object was created. Measured in seconds since the Unix epoch. */
  created: number;
  /** The account that the object belongs to. Only returned if the request is made with a valid Yorlet-Context header. */
  account?: string;
  /** Only returned if the object has been deleted. */
  deleted?: boolean;
  object: "email_address";
  /** The full email address, lowercase. */
  address: string;
  /** Whether this is the address the agent sends from. At most one address per account may be flagged. */
  agent: boolean;
  /** The display name used in the From header. */
  display_name: string | null;
  /** The domain portion of the address. */
  domain: string;
  /** The local-part portion of the address. */
  local_part: string;
  /** Which party to match first when an inbound sender could be a customer or an owner. Defaults to `customer`. */
  match_priority: "customer" | "owner";
};

/** Add a custom domain */
export type EmailDomainsCreateParams = {
  /** The domain to add, e.g. `mail.acme.com`. A subdomain is recommended to avoid MX conflicts. */
  domain: string;
};
export type EmailDomainsCreateResponse = {
  /** Unique identifier for the object. */
  id: string;
  /** Time at which the object was created. Measured in seconds since the Unix epoch. */
  created: number;
  /** The account that the object belongs to. Only returned if the request is made with a valid Yorlet-Context header. */
  account?: string;
  /** Only returned if the object has been deleted. */
  deleted?: boolean;
  object: "email_domain";
  /** The custom domain name. */
  domain: string;
  /** DNS records that must be added at the domain’s DNS provider. */
  records: ({
    record?: string | null;
    name: string;
    type: string;
    value: string;
    ttl?: string;
    status?: string;
    priority?: number;
  })[];
  /** Whether the domain has been verified. */
  status: "pending" | "verified" | "failed";
};

/** Delete a custom domain */
export type EmailDomainsDeleteParams = {
  /** The identifier of the object. */
  id: string;
};
export type EmailDomainsDeleteResponse = DeletedObject;

/** List custom domains */
export type EmailDomainsListParams = {
  /** A limit on the number of objects to be returned, between 1 and 50. Defaults to 20. */
  limit?: number;
  /** The page of results to return, starting at 0. The API skips `offset * limit` objects. Use `has_more` on the response to know when to stop. */
  offset?: number;
  /** Specifies which fields in the response should be expanded. */
  expand?: string[];
  /** Fields to include that the object leaves out unless asked for, such as `applicants` on an application. */
  include?: string[];
};
export type EmailDomainsListResponse = {
  /** Total number of items in the list. */
  count: number;
  /** Whether more items are available. */
  has_more: boolean;
  object: "list";
  data: ({
    /** Unique identifier for the object. */
    id: string;
    /** Time at which the object was created. Measured in seconds since the Unix epoch. */
    created: number;
    /** The account that the object belongs to. Only returned if the request is made with a valid Yorlet-Context header. */
    account?: string;
    /** Only returned if the object has been deleted. */
    deleted?: boolean;
    object: "email_domain";
    /** The custom domain name. */
    domain: string;
    /** DNS records that must be added at the domain’s DNS provider. */
    records: ({
      record?: string | null;
      name: string;
      type: string;
      value: string;
      ttl?: string;
      status?: string;
      priority?: number;
    })[];
    /** Whether the domain has been verified. */
    status: "pending" | "verified" | "failed";
  })[];
};

/** Verify a custom domain */
export type EmailDomainsVerifyParams = {
  /** The identifier of the object. */
  id: string;
};
export type EmailDomainsVerifyResponse = {
  /** Unique identifier for the object. */
  id: string;
  /** Time at which the object was created. Measured in seconds since the Unix epoch. */
  created: number;
  /** The account that the object belongs to. Only returned if the request is made with a valid Yorlet-Context header. */
  account?: string;
  /** Only returned if the object has been deleted. */
  deleted?: boolean;
  object: "email_domain";
  /** The custom domain name. */
  domain: string;
  /** DNS records that must be added at the domain’s DNS provider. */
  records: ({
    record?: string | null;
    name: string;
    type: string;
    value: string;
    ttl?: string;
    status?: string;
    priority?: number;
  })[];
  /** Whether the domain has been verified. */
  status: "pending" | "verified" | "failed";
};

/** Send an email */
export type EmailsCreateParams = {
  /** The provisioned email address to send from (id or full address). Defaults to the account’s agent address when omitted. */
  from?: string;
  /** The recipient email address. Required when `customer` and `owner` are not set. */
  to?: string;
  /** Send to this customer’s email address. */
  customer?: string;
  /** Send to this owner’s email address. */
  owner?: string;
  /** The email subject. On a thread reply, reuse the existing subject (prefix Re: if it is not already there). Never put this in `body`. */
  subject: string;
  /** The plain-text message body (greeting, content, sign-off). Do not start with "Subject:" — that belongs in `subject`. */
  body: string;
  /** The email template. `plain` sends a text-only email. `branded` wraps the body in the account’s branded HTML template (logo, colours, support details). Defaults to `plain`. Prefer `branded` for standalone official outbound; keep `plain` for thread replies. */
  template?: "plain" | "branded";
  /** Optional CC recipients. */
  cc?: string[];
  /** Optional Reply-To address. Defaults to the From address. */
  reply_to?: string;
  /** The Inbox thread to reply on. Required when drafting a reply — this is how the draft can be placed in the Inbox composer. Sets In-Reply-To / References from the last inbound message. */
  thread?: string;
  /** Optional file attachments. */
  attachments?: {
    /** A file id to attach. */
    id: string;
    /** The filename shown to the recipient. */
    name: string;
  }[];
};
export type EmailsCreateResponse = Message;

/** List emails */
export type EmailsListParams = {
  /** A limit on the number of objects to be returned, between 1 and 50. Defaults to 20. */
  limit?: number;
  /** The page of results to return, starting at 0. The API skips `offset * limit` objects. Use `has_more` on the response to know when to stop. */
  offset?: number;
  /** Specifies which fields in the response should be expanded. */
  expand?: string[];
  /** Fields to include that the object leaves out unless asked for, such as `applicants` on an application. */
  include?: string[];
};
export type EmailsListResponse = {
  /** Total number of items in the list. */
  count: number;
  /** Whether more items are available. */
  has_more: boolean;
  object: "list";
  data: Message[];
};

/** Retrieve an email */
export type EmailsRetrieveParams = {
  /** The identifier of the object. */
  id: string;
  /** Specifies which fields in the response should be expanded. */
  expand?: string[];
  /** Fields to include that the object leaves out unless asked for, such as `applicants` on an application. */
  include?: string[];
};
export type EmailsRetrieveResponse = Message | DeletedObject;

/** Acknowledge the confirmation of payee */
export type ExternalAccountsAcknowledgeConfirmationOfPayeeParams = {
  /** The identifier of the object. */
  id: string;
};
export type ExternalAccountsAcknowledgeConfirmationOfPayeeResponse = ExternalAccount;

/** Create an external account */
export type ExternalAccountsCreateParams = {
  /** The entity to attach the external account to. */
  attach: {
    /** The ID of the owner to attach the external account to. Required when `type` is `owner`. */
    owner?: string;
    /** Whether to attach the external account to the platform account or to an owner. */
    type: "account" | "owner";
  };
  /** Bank account details for the external account. */
  bank_account: {
    /** The name of the person or business that owns the bank account. */
    account_holder_name: string | null;
    /** The type of entity that holds the account. */
    account_holder_type: "individual" | "company" | null;
    /** Two-letter ISO code representing the country the bank account is located in. */
    country: string;
    /** Three-letter ISO code for the currency of the bank account. */
    currency: "aud" | "eur" | "gbp" | "bwp" | "bnd" | "cny" | "hkd" | "kwd" | "ils" | "inr" | "myr" | "mur" | "mxn" | "mad" | "nzd" | "ngn" | "omr" | "qar" | "sar" | "sgd" | "sek" | "thb" | "try" | "usd" | "aed" | "uyu";
    /** The SWIFT/BIC code identifying the bank. */
    swift_bic?: string | null;
    /** The bank account number. */
    account_number: string;
    /** The routing number, sort code or other country-appropriate institution number for the bank account. */
    routing_number?: string | null;
  };
  /** Set of key-value pairs that you can attach to an object. This can be useful for storing additional information about the object in a structured format. */
  metadata?: Record<string, string> | null;
  /** The type of external account to create. */
  type: "bank_account";
};
export type ExternalAccountsCreateResponse = ExternalAccount;

/** Delete an external account */
export type ExternalAccountsDeleteParams = {
  /** The identifier of the object. */
  id: string;
};
export type ExternalAccountsDeleteResponse = DeletedObject;

/** List all external accounts */
export type ExternalAccountsListParams = {
  /** A limit on the number of objects to be returned, between 1 and 50. Defaults to 20. */
  limit?: number;
  /** The page of results to return, starting at 0. The API skips `offset * limit` objects. Use `has_more` on the response to know when to stop. */
  offset?: number;
  /** Specifies which fields in the response should be expanded. */
  expand?: string[];
  /** Fields to include that the object leaves out unless asked for, such as `applicants` on an application. */
  include?: string[];
};
export type ExternalAccountsListResponse = {
  /** Total number of items in the list. */
  count: number;
  /** Whether more items are available. */
  has_more: boolean;
  object: "list";
  data: ExternalAccount[];
};

/** Retrieve an external account */
export type ExternalAccountsRetrieveParams = {
  /** The identifier of the object. */
  id: string;
  /** Specifies which fields in the response should be expanded. */
  expand?: string[];
  /** Fields to include that the object leaves out unless asked for, such as `applicants` on an application. */
  include?: string[];
};
export type ExternalAccountsRetrieveResponse = ExternalAccount | DeletedObject;

/** Create a guarantor */
export type GuarantorsCreateParams = {
  /** The guarantor's address. */
  address?: {
    line1?: string | null;
    line2?: string | null;
    city?: string | null;
    country?: string | null;
    postal_code?: string | null;
    state?: string | null;
  };
  /** The ID of the applicant status to associate the guarantor with. */
  application_status?: string;
  /** The legal type of the guarantor. */
  business_type: "individual" | "company";
  /** Company details. Required when `business_type` is `company`. */
  company?: {
    /** Legal name of the guarantor company. */
    name?: string | null;
    /** The company's registration number. */
    number?: string | null;
  };
  /** The ID of the customer the guarantor is for. */
  customer?: string;
  /** The guarantor's email address. */
  email: string;
  /** The guarantor's first name. */
  first_name?: string;
  /** The guarantor's last name. */
  last_name?: string;
  /** The guarantor's phone number. */
  phone?: string;
};
export type GuarantorsCreateResponse = Guarantor;

/** Detach a guarantor */
export type GuarantorsDetachParams = {
  /** The identifier of the object. */
  id: string;
  /** Whether to remove the application requirement when detaching the guarantor. */
  remove_application_requirement?: boolean;
};
export type GuarantorsDetachResponse = Guarantor;

/** Retrieve a guarantor */
export type GuarantorsRetrieveParams = {
  /** The identifier of the object. */
  id: string;
  /** Specifies which fields in the response should be expanded. */
  expand?: string[];
  /** Fields to include that the object leaves out unless asked for, such as `applicants` on an application. */
  include?: string[];
};
export type GuarantorsRetrieveResponse = Guarantor | DeletedObject;

/** Create a invoice item */
export type InvoiceItemsCreateParams = {
  /** The amount to be charged, represented as a whole integer if possible. */
  amount: number;
  /** The date after which the invoice item will be applied. */
  apply_after?: number;
  /** Three-letter ISO currency code, in lowercase. Must be a supported currency. */
  currency: string;
  /** The ID of the customer the invoice item is for. */
  customer: string;
  /** The description for the invoice item, to be displayed to the customer. */
  description: string;
  /** The ID of the invoice the invoice item is for. */
  invoice?: string;
  /** Set of key-value pairs that you can attach to an object. This can be useful for storing additional information about the object in a structured format. */
  metadata?: Record<string, string> | null;
  /** The end date of the invoice item. */
  period_end?: number;
  /** The start date of the invoice item. */
  period_start?: number;
  /** The ID of the price object. */
  price?: string;
  /** The tax percentage to use when calculating the tax amount. */
  tax_percent: number;
  /** The ID of the tax rate object. */
  tax_rate?: string;
  /** The invoice item transfer behavior. The default is automatic. */
  transfer_behavior: "automatic" | "owner" | "none";
  /** ID of the owner that will be the transfer destination. Only allowed when the invoice item transfer behavior is owner. */
  transfer_destination?: string;
  /** The type of the invoice item. */
  type: "charge" | "rent" | "product";
  /** The ID of the unit the invoice item is for. */
  unit?: string | null;
};
export type InvoiceItemsCreateResponse = InvoiceItem;

/** Delete a invoice item */
export type InvoiceItemsDeleteParams = {
  /** The identifier of the object. */
  id: string;
};
export type InvoiceItemsDeleteResponse = DeletedObject;

/** List all invoice items */
export type InvoiceItemsListParams = {
  /** A limit on the number of objects to be returned, between 1 and 50. Defaults to 20. */
  limit?: number;
  /** The page of results to return, starting at 0. The API skips `offset * limit` objects. Use `has_more` on the response to know when to stop. */
  offset?: number;
  /** Specifies which fields in the response should be expanded. */
  expand?: string[];
  /** Fields to include that the object leaves out unless asked for, such as `applicants` on an application. */
  include?: string[];
};
export type InvoiceItemsListResponse = {
  /** Total number of items in the list. */
  count: number;
  /** Whether more items are available. */
  has_more: boolean;
  object: "list";
  data: InvoiceItem[];
};

/** Retrieve a invoice item */
export type InvoiceItemsRetrieveParams = {
  /** The identifier of the object. */
  id: string;
  /** Specifies which fields in the response should be expanded. */
  expand?: string[];
  /** Fields to include that the object leaves out unless asked for, such as `applicants` on an application. */
  include?: string[];
};
export type InvoiceItemsRetrieveResponse = InvoiceItem | DeletedObject;

/** Update a invoice item */
export type InvoiceItemsUpdateParams = {
  /** The identifier of the object. */
  id: string;
  /** The amount to be charged, represented as a whole integer if possible. */
  amount?: number;
  /** The description for the invoice item, to be displayed to the customer. */
  description?: string;
  /** Set of key-value pairs that you can attach to an object. This can be useful for storing additional information about the object in a structured format. */
  metadata?: Record<string, string> | null;
  /** The tax percentage to use when calculating the tax amount. */
  tax_percent?: number;
  /** The invoice item transfer behavior. */
  transfer_behavior?: "automatic" | "owner" | "none";
  /** ID of the owner that will be the transfer destination. Only allowed when the invoice item transfer behavior is owner. */
  transfer_destination?: string;
};
export type InvoiceItemsUpdateResponse = InvoiceItem;

/** Attach a payment to an invoice */
export type InvoicesAttachPaymentParams = {
  /** The identifier of the object. */
  id: string;
  /** The ID of the transaction to attach to the invoice. */
  transaction: string;
};
export type InvoicesAttachPaymentResponse = Invoice;

/** Create an invoice */
export type InvoicesCreateParams = {
  /** The identifier of the application associated with this invoice. */
  application?: string | null;
  /** Whether to apply any available customer balance to this invoice. */
  apply_customer_balance?: boolean;
  /** The identifier of the user the invoice is assigned to. */
  assignee?: string | null;
  /** Controls whether the invoice is automatically finalized and progressed through its lifecycle. */
  auto_advance?: boolean;
  /** Either `charge_automatically`, or `send_invoice`. Determines how the invoice will be collected. */
  collection_method: "charge_automatically" | "send_invoice";
  /** The ID of the coupon to apply to this invoice. */
  coupon?: string;
  /** Configuration for creating a credit grant when the invoice is paid. */
  credit_grant_creation?: {
    /** Whether a credit grant should be created when the invoice is paid. */
    enabled: boolean;
    /** Data used to create the credit grant when the invoice is paid. */
    credit_grant_data?: {
      /** Configuration that controls when and how the credit grant can be applied. */
      applicability_config: {
        /** Limits that apply to the credit grant. */
        limits: {
          /** The maximum amount of credit per invoice item. */
          max_credit_per_invoice_item: number;
        };
      };
      /** The name of the credit grant. This will be displayed to the customer. */
      name: string;
    };
  };
  /** Three-letter ISO currency code, in lowercase. Must be a supported currency. */
  currency?: "gbp" | "usd" | "eur" | "sek" | null;
  /** Custom fields to display on the invoice (maximum of 4). */
  custom_fields?: {
    /** The name of the custom field. */
    name: string;
    /** The value of the custom field. */
    value: string;
  }[] | null;
  /** The ID of the customer who will be billed. */
  customer?: string;
  /** The number of days from when the invoice is created until it is due. Valid only for invoices where `collection_method=send_invoice`. */
  days_until_due?: number;
  /** ID of the default payment method for the invoice. It must belong to the customer associated with the invoice. */
  default_payment_method?: string | null;
  /** An arbitrary string attached to the object. Often useful for displaying to users. */
  description?: string | null;
  /** The date on which payment for this invoice is due. Valid only for invoices where `collection_method=send_invoice`. */
  due_date?: number | null;
  /** Revise an existing invoice. The new invoice will be created in `status=draft`. */
  from_invoice?: {
    /** The action that derives this invoice from the original invoice. */
    action: "revision";
    /** The ID of the invoice this invoice is derived from. */
    invoice: string;
  };
  /** The party that issues the invoice (the platform itself or an owner). */
  issuer?: {
    /** The ID of the owner issuing the invoice. Required when `type` is `owner`. */
    owner?: string;
    /** Type of the account referenced by the issuer. */
    type: "owner" | "self";
  };
  /** A list of up to 20 line items to include on this invoice. */
  line_items?: ({
    /** The amount to be charged, represented as a whole integer if possible. */
    amount: number;
    /** The date after which the invoice item will be applied. */
    apply_after?: number;
    /** Three-letter ISO currency code, in lowercase. Must be a supported currency. */
    currency: string;
    /** The ID of the customer the invoice item is for. */
    customer: string;
    /** The description for the invoice item, to be displayed to the customer. */
    description: string;
    /** Set of key-value pairs that you can attach to an object. This can be useful for storing additional information about the object in a structured format. */
    metadata?: Record<string, string> | null;
    /** The end date of the invoice item. */
    period_end?: number;
    /** The start date of the invoice item. */
    period_start?: number;
    /** The ID of the price object. */
    price?: string;
    /** The tax percentage to use when calculating the tax amount. */
    tax_percent: number;
    /** The ID of the tax rate object. */
    tax_rate?: string;
    /** The invoice item transfer behavior. The default is automatic. */
    transfer_behavior: "automatic" | "owner" | "none";
    /** ID of the owner that will be the transfer destination. Only allowed when the invoice item transfer behavior is owner. */
    transfer_destination?: string;
    /** The type of the invoice item. */
    type: "charge" | "rent" | "product";
    /** The ID of the unit the invoice item is for. */
    unit?: string | null;
  })[];
  /** Set of key-value pairs that you can attach to an object. This can be useful for storing additional information about the object in a structured format. */
  metadata?: Record<string, string> | null;
  /** Configuration for the payment options available on the invoice. */
  payment_settings?: {
    /** The list of payment method types that the customer can use to pay this invoice. */
    payment_method_types: ("autogiro" | "bacs_debit" | "card" | "card_present" | "bank_transfer" | "direct_transfer" | "gbp_credit_transfer" | "pay_by_bank" | "sepa_debit")[];
  };
  /** The period this invoice covers. */
  period?: {
    /** Start of the usage period during which invoice items were added to this invoice. */
    start: number;
    /** End of the usage period during which invoice items were added to this invoice. */
    end: number;
  };
  /** Whether to send an email notification when the invoice is finalized. */
  send_finalization_email?: boolean;
};
export type InvoicesCreateResponse = Invoice;

/** Delete an invoice */
export type InvoicesDeleteParams = {
  /** The identifier of the object. */
  id: string;
};
export type InvoicesDeleteResponse = DeletedObject;

/** Finalize an invoice */
export type InvoicesFinalizeParams = {
  /** The identifier of the object. */
  id: string;
  /** Whether to send an email notification when the invoice is finalized. */
  send_finalization_email?: boolean;
};
export type InvoicesFinalizeResponse = Invoice;

/** List invoices */
export type InvoicesListParams = {
  /** A limit on the number of objects to be returned, between 1 and 50. Defaults to 20. */
  limit?: number;
  /** The page of results to return, starting at 0. The API skips `offset * limit` objects. Use `has_more` on the response to know when to stop. */
  offset?: number;
  /** Specifies which fields in the response should be expanded. */
  expand?: string[];
  /** Fields to include that the object leaves out unless asked for, such as `applicants` on an application. */
  include?: string[];
  /** Only return invoices for this application. */
  application?: string;
  /** Only return invoices assigned to this user, or `unassigned` for those with no assignee. */
  assignee?: string;
  /** Only return invoices created for this reason. */
  billing_reason?: "manual" | "subscription" | "late_payment_failure" | "late_fee" | "partial_payment";
  /** Only return invoices for this building. */
  building?: string;
  /** Only return invoices with this collection method. */
  collection_method?: "charge_automatically" | "send_invoice";
  /** Only return invoices for this customer. */
  customer?: string;
  /** Only return invoices due in this range. */
  due_date?: number | {
    /** After this Unix timestamp. */
    gt?: number;
    /** At or after this Unix timestamp. */
    gte?: number;
    /** Before this Unix timestamp. */
    lt?: number;
    /** At or before this Unix timestamp. */
    lte?: number;
    /** Anything but this Unix timestamp. */
    ne?: number;
    /** Not between: outside this range. */
    nbt?: {
      /** The start of the range to exclude. */
      gte?: number;
      /** The end of the range to exclude. */
      lte?: number;
    };
  };
  /** Only return finalized, or draft, invoices. */
  finalized?: boolean;
  /** Only return invoices finalized in this range. */
  finalized_at?: number | {
    /** After this Unix timestamp. */
    gt?: number;
    /** At or after this Unix timestamp. */
    gte?: number;
    /** Before this Unix timestamp. */
    lt?: number;
    /** At or before this Unix timestamp. */
    lte?: number;
    /** Anything but this Unix timestamp. */
    ne?: number;
    /** Not between: outside this range. */
    nbt?: {
      /** The start of the range to exclude. */
      gte?: number;
      /** The end of the range to exclude. */
      lte?: number;
    };
  };
  /** Only return invoices created from this invoice. */
  "from_invoice.invoice"?: string;
  /** Only return invoices for this owner. */
  owner?: string;
  /** Only return open invoices that are past due (`true`) or not yet due (`false`). */
  past_due?: boolean;
  /** Only return invoices with, or without, a pending transaction. */
  pending_transaction?: boolean;
  /** Only return invoices in this recovery case. */
  recovery_case?: string;
  /** The order by creation date. Defaults to `descending`. */
  sort?: "ascending" | "descending";
  /** Only return invoices for this dispute. */
  source_dispute?: string;
  /** Only return invoices with this status, or any of these statuses. */
  status?: "draft" | "open" | "paid" | "uncollectible" | "void" | ("draft" | "open" | "paid" | "uncollectible" | "void")[];
  /** Only return invoices for this subscription. */
  subscription?: string;
  /** Only return invoices whose transfer has this status. */
  transfer_status?: string;
  /** Only return invoices for this unit. */
  unit?: string;
  /** Only return invoices in this workspace. */
  workspace?: string;
};
export type InvoicesListResponse = {
  /** Total number of items in the list. */
  count: number;
  /** Whether more items are available. */
  has_more: boolean;
  object: "list";
  data: Invoice[];
};

/** Mark an invoice as paid */
export type InvoicesMarkPaidParams = {
  /** The identifier of the object. */
  id: string;
  /** The time at which the off-platform payment was received. */
  paid_off_platform_at?: number;
  /** An internal reference attached to the payment for reconciliation purposes. */
  internal_reference?: string;
};
export type InvoicesMarkPaidResponse = Invoice;

/** Mark an invoice as uncollectible */
export type InvoicesMarkUncollectibleParams = {
  /** The identifier of the object. */
  id: string;
};
export type InvoicesMarkUncollectibleResponse = Invoice;

/** Void an invoice */
export type InvoicesMarkVoidParams = {
  /** The identifier of the object. */
  id: string;
};
export type InvoicesMarkVoidResponse = Invoice;

/** Retrieve an invoice */
export type InvoicesRetrieveParams = {
  /** The identifier of the object. */
  id: string;
  /** Specifies which fields in the response should be expanded. */
  expand?: string[];
  /** Fields to include that the object leaves out unless asked for, such as `applicants` on an application. */
  include?: string[];
};
export type InvoicesRetrieveResponse = Invoice | DeletedObject;

/** Retrieve an upcoming invoice */
export type InvoicesRetrieveUpcomingParams = {
  /** Specifies which fields in the response should be expanded. */
  expand?: string[];
  /** The subscription to preview the next invoice for. */
  subscription: string;
  /** Preview as if the subscription were cancelled at the end of the day of this Unix timestamp. */
  subscription_cancel_at?: number;
  /** Credit note data to preview the subscription with. */
  subscription_credit_note_data?: Record<string, unknown>;
  /** Changes to the subscription to preview. */
  subscription_details?: {
    /** A new billing anchor to preview. */
    billing_anchor?: string;
    /** Whether to reset the billing cycle. */
    billing_cycle_reset?: boolean;
    /** Subscription items to preview in place of the current ones. */
    items?: Record<string, unknown>[];
    proration_behavior?: "create_prorations" | "none";
  };
};
export type InvoicesRetrieveUpcomingResponse = {
  /** Unique identifier for the object. */
  id: string;
  /** Time at which the object was created. Measured in seconds since the Unix epoch. */
  created: number;
  /** The account that the object belongs to. Only returned if the request is made with a valid Yorlet-Context header. */
  account?: string;
  /** Only returned if the object has been deleted. */
  deleted?: boolean;
  object: "invoice";
  /** Final amount due at this time for this invoice. */
  amount_due?: number;
  /** The amount, in cents, that was paid. */
  amount_paid?: number;
  /** The difference between `amount_due` and `amount_paid`. */
  amount_remaining?: number;
  /** The identifier of the application associated with this invoice. */
  application: string | null;
  /** The amount of customer balance that has been applied to this invoice. */
  applied_balance?: number;
  /** Whether to apply any available customer balance to this invoice. */
  apply_customer_balance?: boolean;
  /** Number of payment attempts made for this invoice. */
  attempt_count?: number;
  /** Whether an attempt has been made to pay the invoice. */
  attempted?: boolean;
  /** Controls whether the invoice is automatically finalized and progressed through its lifecycle. */
  auto_advance?: boolean;
  /** The reason this invoice was created. */
  billing_reason: "manual" | "subscription" | "late_payment_failure" | "late_fee" | "partial_payment" | null;
  /** Either `charge_automatically`, or `send_invoice`. Determines how the invoice will be collected. */
  collection_method: "charge_automatically" | "send_invoice" | null;
  /** The credit grant associated with the invoice. */
  credit_grant: string | Record<string, unknown> | null;
  /** Configuration for creating a credit grant when the invoice is paid. */
  credit_grant_creation: {
    /** Whether a credit grant should be created when the invoice is paid. */
    enabled: boolean;
    /** Data used to create the credit grant when the invoice is paid. */
    credit_grant_data: {
      /** Configuration that controls when and how the credit grant can be applied. */
      applicability_config: {
        /** Limits that apply to the credit grant. */
        limits: {
          /** The maximum amount of credit per invoice item. */
          max_credit_per_invoice_item: number;
        };
      };
      /** The name of the credit grant. This will be displayed to the customer. */
      name: string;
    } | null;
  };
  /** Three-letter ISO currency code, in lowercase. Must be a supported currency. */
  currency: string;
  /** Custom fields displayed on the invoice. */
  custom_fields: {
    /** The name of the custom field. */
    name: string;
    /** The value of the custom field. */
    value: string;
  }[] | null;
  /** The ID of the customer who will be billed. */
  customer: string | Record<string, unknown>;
  /** The customer's address. Used to calculate taxes on the invoice. */
  customer_address: {
    line1?: string | null;
    line2?: string | null;
    city?: string | null;
    country?: string | null;
    postal_code?: string | null;
    state?: string | null;
  } | null;
  /** The customer's email at the time the invoice was created. */
  customer_email: string | null;
  /** The customer's name at the time the invoice was created. */
  customer_name: string | null;
  /** ID of the default payment method for the invoice. It must belong to the customer associated with the invoice. */
  default_payment_method: string | null;
  /** An arbitrary string attached to the object. Often useful for displaying to users. */
  description: string | null;
  /** Describes the current discount applied to this invoice, if any. */
  discount: {
    object?: "discount";
    /** The coupon applied to create this discount. */
    coupon?: {
      /** Unique identifier for the object. */
      id?: string;
      /** Time at which the object was created. Measured in seconds since the Unix epoch. */
      created?: number;
      /** The account that the object belongs to. Only returned if the request is made with a valid Yorlet-Context header. */
      account?: string;
      /** Only returned if the object has been deleted. */
      deleted?: boolean;
      object?: "coupon";
      /** The fixed amount that will be taken off the subtotal of any invoices for this customer. */
      amount_off?: number | null;
      /** Details on what the coupon can be applied to. */
      applies_to?: {
        /** The types of invoice items the coupon can be applied to. */
        invoice_item_types: string[] | null;
      };
      /** Three-letter ISO currency code, in lowercase. Must be a supported currency. */
      currency?: string;
      /** Describes how long a customer who applies this coupon will get the discount. */
      duration?: string | null;
      /** If `duration` is `repeating`, the number of months the coupon applies. Null if coupon does not have a duration in months. */
      duration_in_months?: number | null;
      /** Maximum number of times this coupon can be redeemed, in total, before it is no longer valid. */
      max_redemptions?: number | null;
      /** Set of key-value pairs that you can attach to an object. This can be useful for storing additional information about the object in a structured format. */
      metadata?: Record<string, string> | null;
      /** Name of the coupon displayed to customers on, for instance, invoices or receipts. */
      name?: string | null;
      /** Percent that will be taken off the subtotal of any invoices for this customer for the duration of the coupon. */
      percent_off?: number | null;
      /** Date after which the coupon can no longer be redeemed. */
      redeem_by?: number | null;
      /** Number of times this coupon has been applied to a customer. */
      times_redeemed?: number;
      /** Whether the coupon is currently valid and can still be redeemed. */
      valid?: boolean;
    };
    /** The identifier of the customer associated with this discount. */
    customer?: string | null;
    /** If the coupon has a duration of `repeating`, the date that this discount will end. */
    end?: number | null;
    /** The invoice that the discount was applied to, if it was applied directly to a particular invoice. */
    invoice?: string | null;
    /** Date that the coupon was applied. */
    start?: number | null;
    /** The subscription that this discount is applied to, if it is applied to a particular subscription. */
    subscription?: string | null;
  } | null;
  /** The amount of the discount applied to the invoice. */
  discount_amount: number;
  /** The date on which payment for this invoice is due. This value will be null for invoices where `collection_method=charge_automatically`. */
  due_date: number | null;
  /** Ending customer balance after the invoice is finalized. If the invoice has not been finalized yet, this will be null. */
  ending_balance: number;
  /** The time when the invoice was finalized. */
  finalized_at: number | null;
  /** Footer displayed on the invoice. */
  footer: string | null;
  /** Details of the invoice this invoice was derived from, if any. */
  from_invoice: {
    /** The action that derived this invoice from the original invoice. */
    action: string | null;
    /** The ID of the invoice this invoice was derived from. */
    invoice: string | null;
  };
  /** The URL for the hosted invoice page, which allows customers to view and pay an invoice. */
  hosted_invoice_url: string | null;
  /** The party that issues the invoice (the platform itself or an owner). */
  issuer: {
    /** The ID of the owner issuing the invoice. Required when `type` is `owner`. */
    owner?: string;
    /** Type of the account referenced by the issuer. */
    type: "owner" | "self";
  };
  /** The error encountered during the previous attempt to finalize the invoice. */
  last_finalization_error: {
    /** The error code for the most recent finalization attempt. */
    code: string | null;
    /** The error message for the most recent finalization attempt. */
    message: string | null;
  } | null;
  /** Whether the invoice is in a late payment failure state. */
  late_payment_failure?: boolean;
  /** The ID of the late payment failure invoice generated for this invoice. */
  late_payment_failure_invoice: string | null;
  /** The ID of the latest revision of this invoice. */
  latest_revision: string | null;
  /** The time the invoice was marked uncollectible. */
  marked_uncollectible_at: number | null;
  /** Set of key-value pairs that you can attach to an object. This can be useful for storing additional information about the object in a structured format. */
  metadata?: Record<string, string> | null;
  /** The time at which payment will next be attempted. */
  next_payment_attempt: number | null;
  /** A unique, identifying string that appears on emails sent to the customer for this invoice. */
  number: string | null;
  /** A reference used when the invoice has been paid off platform. */
  off_platform_reference: string | null;
  /** The optimized date at which collection should be attempted. */
  optimized_collection_date: number | null;
  /** The reason the collection date was optimized. */
  optimized_collection_reason: "bacs_debit" | "days_before_collection" | null;
  /** Whether payment was successfully collected for this invoice. */
  paid: boolean;
  /** The time at which payment was collected for this invoice. */
  paid_at: number | null;
  /** Whether the invoice was paid outside of the platform. */
  paid_off_platform: boolean;
  /** The total amount of part payments collected for this invoice. */
  part_payment_amount?: number;
  /** Configuration for the payment options available on the invoice. */
  payment_settings: {
    /** The list of payment method types that the customer can use to pay this invoice. */
    payment_method_types: ("autogiro" | "bacs_debit" | "card" | "card_present" | "bank_transfer" | "direct_transfer" | "gbp_credit_transfer" | "pay_by_bank" | "sepa_debit")[] | null;
  };
  /** Whether a part payment for this invoice is currently pending. */
  pending_part_payment?: boolean;
  /** Whether a payment transaction for this invoice is currently pending. */
  pending_transaction?: boolean;
  /** The period this invoice covers. */
  period: {
    /** End of the usage period during which invoice items were added to this invoice. */
    end: number;
    /** Start of the usage period during which invoice items were added to this invoice. */
    start: number;
  };
  /** Total amount of all post-payment credit notes issued for this invoice. */
  post_payment_credit_notes_amount?: number;
  /** Total amount of all pre-payment credit notes issued for this invoice. */
  pre_payment_credit_notes_amount?: number;
  /** The recovery case this invoice is enrolled in, if any. */
  recovery_case: string | Record<string, unknown> | null;
  /** The ID of the dispute that this invoice was created from, if any. */
  source_dispute: string | null;
  /** Starting customer balance before the invoice is finalized. */
  starting_balance: number;
  /** The status of the invoice. */
  status: "draft" | "open" | "paid" | "uncollectible" | "void";
  /** Total of all subscriptions, invoice items, and prorations on the invoice before any discount or tax is applied. */
  subtotal?: number;
  /** The ID of the subscription that the invoice was created for, if any. */
  subscription: string | null;
  /** The amount of tax on this invoice. */
  tax?: number;
  /** Total after discounts and taxes. */
  total?: number;
  /** The integer amount in cents representing the total amount of the invoice including all discounts but excluding all tax. */
  total_excluding_tax?: number;
  /** Contains pretax credit amounts (ex: discount, credit grants, etc.) that apply to this invoice. */
  total_pretax_credit_amounts?: unknown[];
  /** The aggregate amounts of taxes per tax rate for all line items on this invoice. */
  total_tax_amounts?: {
    /** The amount, in cents, of the tax. */
    amount: number;
    /** The ID of the tax rate associated with this tax amount. */
    tax_rate: string;
    /** The amount on which tax is calculated, in cents. */
    taxable_amount?: number;
  }[];
  /** The transaction object created when the invoice was paid, if any. */
  transaction: string | Record<string, unknown> | null;
  /** The transfers associated with this invoice. */
  transfer_data: ({
    /** The ID of the transfer. */
    id: string;
    /** The object type of the transfer. */
    object: string;
    /** The amount of the transfer. */
    amount: number;
    /** The description of the transfer. */
    description: string | null;
    /** The destination of the transfer. */
    destination: string;
    /** The failure code of the transfer. */
    failure_code: string | null;
    /** The part payment of the transfer. */
    part_payment: string | null;
    /** The source invoice item of the transfer. */
    source_invoice_item: string;
    /** The status of the transfer. */
    status: string;
    /** The tax reporting of the transfer. */
    tax_reporting: {
      /** The tax of the transfer. */
      tax: number;
      /** The tax percent of the transfer. */
      tax_percent: number;
    } | null;
    /** The unit of the transfer. */
    unit: string | null;
  })[];
  /** The error encountered during the last attempt to transfer funds for this invoice. */
  transfer_error: {
    /** The error message for the most recent transfer attempt. */
    message: string | null;
    /** The reason the transfer failed. */
    reason: string | null;
  } | null;
  /** The time at which the invoice was voided. */
  voided_at: number | null;
  /** The line items of the upcoming invoice. */
  line_items: InvoiceItem[] | null;
};

/** Retry failed invoice transfers */
export type InvoicesRetryTransfersParams = {
  /** The identifier of the object. */
  id: string;
};
export type InvoicesRetryTransfersResponse = Invoice;

/** Send an invoice */
export type InvoicesSendParams = {
  /** The identifier of the object. */
  id: string;
};
export type InvoicesSendResponse = Invoice;

/** Update an invoice */
export type InvoicesUpdateParams = {
  /** The identifier of the object. */
  id: string;
  /** Whether to apply any available customer balance to this invoice. */
  apply_customer_balance?: boolean;
  /** The identifier of the user the invoice is assigned to. */
  assignee?: string | null;
  /** Either `charge_automatically`, or `send_invoice`. Determines how the invoice will be collected. */
  collection_method?: "charge_automatically" | "send_invoice";
  /** Controls whether the invoice is automatically finalized and progressed through its lifecycle. */
  auto_advance?: boolean;
  /** The ID of the coupon to apply to this invoice. */
  coupon?: string;
  /** Custom fields to display on the invoice (maximum of 4). */
  custom_fields?: {
    /** The name of the custom field. */
    name: string;
    /** The value of the custom field. */
    value: string;
  }[] | null;
  /** The number of days from when the invoice is created until it is due. Valid only for invoices where `collection_method=send_invoice`. */
  days_until_due?: number;
  /** ID of the default payment method for the invoice. It must belong to the customer associated with the invoice. */
  default_payment_method?: string | null;
  /** An arbitrary string attached to the object. Often useful for displaying to users. */
  description?: string | null;
  /** The date on which payment for this invoice is due. Valid only for invoices where `collection_method=send_invoice`. */
  due_date?: number | null;
  /** Set of key-value pairs that you can attach to an object. This can be useful for storing additional information about the object in a structured format. */
  metadata?: Record<string, string> | null;
  /** Configuration for the payment options available on the invoice. */
  payment_settings?: {
    /** The list of payment method types that the customer can use to pay this invoice. */
    payment_method_types: ("autogiro" | "bacs_debit" | "card" | "card_present" | "bank_transfer" | "direct_transfer" | "gbp_credit_transfer" | "pay_by_bank" | "sepa_debit")[];
  };
  /** The period this invoice covers. */
  period?: {
    /** Start of the usage period during which invoice items were added to this invoice. */
    start: number;
    /** End of the usage period during which invoice items were added to this invoice. */
    end: number;
  };
};
export type InvoicesUpdateResponse = Invoice;

/** Attach a qualification configuration to an enquiry */
export type LeadsEnquiriesAttachParams = {
  /** The identifier of the object. */
  id: string;
  /** Notification preferences when attaching the enquiry. Defaults to no notification. */
  notification?: {
    /** The notification channel to use when sending the qualification form. */
    type: "email" | "none";
  };
  /** The ID of the qualification configuration to attach the enquiry to. */
  qualification_configuration: string;
};
export type LeadsEnquiriesAttachResponse = LeadsEnquiry;

/** Create a viewing booking link for an enquiry */
export type LeadsEnquiriesBookingLinkParams = {
  /** The identifier of the object. */
  id: string;
  /** Notification preferences when creating the booking link. Defaults to no notification. */
  notification?: {
    /** The notification channel to use when sending the booking link to the lead. */
    type: "email" | "none";
  };
};
export type LeadsEnquiriesBookingLinkResponse = {
  object: "leads.viewing_booking_link";
  /** The ID of the enquiry the booking link belongs to. */
  enquiry: string;
  /** The URL of the hosted booking page. */
  url: string;
};

/** Create an enquiry */
export type LeadsEnquiriesCreateParams = {
  /** The ID of the user to assign the enquiry to. */
  assignee?: string;
  /** The ID of the building the lead is booking a viewing against. */
  building?: string;
  /** The ID of the consumer user the enquiry should be linked to. */
  consumer_user_link?: string;
  /** The enquirer's email address. */
  email?: string;
  /** Set of key-value pairs that you can attach to an object. This can be useful for storing additional information about the object in a structured format. */
  metadata?: Record<string, string> | null;
  /** The enquirer's full name. */
  name?: string;
  /** The enquirer's phone number. */
  phone?: string;
  /** Details about the property portal this enquiry originated from. Set when `source` is `portal`. */
  portal?: {
    /** Rightmove-specific details for this enquiry. */
    rightmove: {
      /** The applicant's adverse credit status. */
      adverse_credit?: "HAS_ADVERSE_CREDIT" | "NO_ADVERSE_CREDIT" | "NOT_STATED";
      /** Affordability checks supplied with the lead. */
      affordability_checks?: string[];
      /** Rightmove branch / agent identifier. */
      agent_id: number;
      /** The applicant's address, if supplied. */
      applicant_address?: string;
      /** Appointment request details supplied with the lead. */
      appointment_request?: {
        /** Requested appointment time slot. */
        time_slot?: "AFTERNOON" | "ALLDAY" | "MORNING";
        /** Weekdays the applicant is available for an appointment. */
        weekday_availability?: string[];
      };
      /** The applicant's buyer status. */
      buyer_status?: "CASH_BUYER" | "FIRST_TIME_BUYER" | "INVESTOR" | "PROPERTY_TO_SELL" | "RENTER" | "SOLD_MY_PROPERTY";
      /** Free-text comments submitted with the lead. */
      comments?: string;
      /** The applicant's credit check consent status. */
      credit_check_consent_status?: "EXPIRED" | "NA_OVERSEAS" | "NO" | "NOT_APPLICABLE" | "YES";
      /** Deep link to the listing on Rightmove. */
      deep_link?: string;
      /** The type of commercial enquirer. */
      enquirer_type?: "INVESTOR_DEVELOPER" | "OTHER" | "SURVEYOR_AGENT" | "TENANT_BUYER";
      /** Rightmove enquiry identifier. */
      enquiry_id: string;
      /** Whether the applicant is a first-time renter. */
      first_time_renter?: boolean;
      /** Whether the applicant has savings. */
      has_savings?: boolean;
      /** Whether the applicant indicated their income is satisfactory. */
      income_satisfactory?: "NO" | "NOT_STATED" | "YES";
      /** Who the applicant is moving with. */
      moving_with?: "FAMILY" | "FRIENDS" | "MYSELF" | "OTHER" | "PARTNER";
      /** The property reference supplied by Rightmove. */
      reference?: string;
      /** The applicant's renting situation. */
      renting_situation_type?: "NO" | "PR_RENT_AVAILABLE" | "PR_RENT_AVAILABLE_SOON" | "PR_RENT_OCCUPIED" | "PR_RENT_TO_PURCHASE" | "YES";
      /** Whether the applicant requested property details. */
      request_property_details: boolean;
      /** Whether the applicant requested a viewing. */
      request_viewing: boolean;
      /** The urgency of the applicant's move. */
      urgency?: "ONE_TO_TWO_YEARS" | "SIX_TO_TWELVE_MONTHS" | "THREE_TO_SIX_MONTHS" | "ZERO_TO_THREE_MONTHS";
    };
    /** The portal this enquiry originated from. */
    type: "rightmove";
  };
  /** Qualification data submitted with the enquiry. */
  qualification?: {
    /** The standard qualification answers submitted by the lead. */
    answers?: {
      /** When the lead is planning to move in. */
      move_in_date?: "immediately" | "1_month" | "2_months" | "3_months" | "flexible";
      /** The lead's monthly rent budget, in the smallest currency unit (e.g. pence). */
      budget?: number;
      /** The number of people in the household. */
      household_occupants?: number;
      /** Whether the household includes children. */
      household_has_children?: boolean;
      /** Whether the lead has pets. */
      has_pets?: boolean;
      /** The types of pets the lead has. */
      pet_types?: ("dog" | "cat" | "small_animal" | "bird" | "fish" | "other")[];
      /** Free-form details about the pets the lead has. */
      pet_details?: string;
      /** The lead's employment status. */
      employment_status?: "employed" | "self_employed" | "student" | "retired" | "benefits" | "other";
      /** The lead's employer name. */
      employer_name?: string;
      /** The lead's income range. */
      income_range?: "under_20k" | "20k_30k" | "30k_40k" | "40k_50k" | "50k_75k" | "75k_100k" | "over_100k";
      /** Whether the lead is a smoker. */
      is_smoker?: boolean;
      /** The lead's current living situation. */
      current_situation?: "renting" | "homeowner" | "living_with_family" | "relocating" | "other";
      /** The lead's reason for moving. */
      reason_for_moving?: string;
      /** The lead's current landlord name. */
      current_landlord_name?: string;
      /** The lead's current landlord contact details. */
      current_landlord_contact?: string;
      /** Whether the lead has the right to rent (UK only). */
      has_right_to_rent?: boolean;
      /** Whether the lead can provide a guarantor. */
      has_guarantor?: boolean;
    };
    /** The custom question answers submitted by the lead. */
    custom_answers?: ({
      /** Identifier of the custom question being answered. */
      id: string;
      /** The value submitted for the custom question. */
      value: string | number | boolean | string[] | null;
    })[];
  };
  /** The ID of the qualification configuration the enquiry was submitted against. */
  qualification_configuration?: string;
  /** The channel the enquiry originated from. */
  source?: "email" | "manual" | "phone" | "portal" | "referral" | "web_form" | "widget";
  /** The ID of the unit the lead has expressed interest in. */
  unit?: string;
  /** Cloudflare Turnstile token. Required when creating an enquiry with a qualification configuration key. */
  captcha_token?: string;
  /** Origin of the website embedding the form. Required when the configuration has allowed origins. */
  embed_origin?: string;
};
export type LeadsEnquiriesCreateResponse = LeadsEnquiry;

/** List all enquiries */
export type LeadsEnquiriesListParams = {
  /** A limit on the number of objects to be returned, between 1 and 50. Defaults to 20. */
  limit?: number;
  /** The page of results to return, starting at 0. The API skips `offset * limit` objects. Use `has_more` on the response to know when to stop. */
  offset?: number;
  /** Specifies which fields in the response should be expanded. */
  expand?: string[];
  /** Fields to include that the object leaves out unless asked for, such as `applicants` on an application. */
  include?: string[];
};
export type LeadsEnquiriesListResponse = {
  /** Total number of items in the list. */
  count: number;
  /** Whether more items are available. */
  has_more: boolean;
  object: "list";
  data: LeadsEnquiry[];
};

/** Create a qualification form link for an enquiry */
export type LeadsEnquiriesQualificationLinkParams = {
  /** The identifier of the object. */
  id: string;
  /** Notification preferences when creating the qualification link. Defaults to no notification. */
  notification?: {
    /** The notification channel to use when sending the qualification form to the lead. */
    type: "email" | "none";
  };
};
export type LeadsEnquiriesQualificationLinkResponse = {
  object: "leads.enquiry_qualification_link";
  /** The ID of the enquiry the qualification link belongs to. */
  enquiry: string;
  /** The URL of the hosted qualification form. */
  url: string;
};

/** Submit qualification answers for an enquiry */
export type LeadsEnquiriesQualifyParams = {
  /** The identifier of the object. */
  id: string;
  /** The standard qualification answers submitted by the lead. */
  answers?: {
    /** When the lead is planning to move in. */
    move_in_date?: "immediately" | "1_month" | "2_months" | "3_months" | "flexible";
    /** The lead's monthly rent budget, in the smallest currency unit (e.g. pence). */
    budget?: number;
    /** The number of people in the household. */
    household_occupants?: number;
    /** Whether the household includes children. */
    household_has_children?: boolean;
    /** Whether the lead has pets. */
    has_pets?: boolean;
    /** The types of pets the lead has. */
    pet_types?: ("dog" | "cat" | "small_animal" | "bird" | "fish" | "other")[];
    /** Free-form details about the pets the lead has. */
    pet_details?: string;
    /** The lead's employment status. */
    employment_status?: "employed" | "self_employed" | "student" | "retired" | "benefits" | "other";
    /** The lead's employer name. */
    employer_name?: string;
    /** The lead's income range. */
    income_range?: "under_20k" | "20k_30k" | "30k_40k" | "40k_50k" | "50k_75k" | "75k_100k" | "over_100k";
    /** Whether the lead is a smoker. */
    is_smoker?: boolean;
    /** The lead's current living situation. */
    current_situation?: "renting" | "homeowner" | "living_with_family" | "relocating" | "other";
    /** The lead's reason for moving. */
    reason_for_moving?: string;
    /** The lead's current landlord name. */
    current_landlord_name?: string;
    /** The lead's current landlord contact details. */
    current_landlord_contact?: string;
    /** Whether the lead has the right to rent (UK only). */
    has_right_to_rent?: boolean;
    /** Whether the lead can provide a guarantor. */
    has_guarantor?: boolean;
  };
  /** The custom question answers submitted by the lead. */
  custom_answers?: ({
    /** Identifier of the custom question being answered. */
    id: string;
    /** The value submitted for the custom question. */
    value: string | number | boolean | string[] | null;
  })[];
};
export type LeadsEnquiriesQualifyResponse = LeadsEnquiry;

/** Retrieve an enquiry */
export type LeadsEnquiriesRetrieveParams = {
  /** The identifier of the object. */
  id: string;
  /** Specifies which fields in the response should be expanded. */
  expand?: string[];
  /** Fields to include that the object leaves out unless asked for, such as `applicants` on an application. */
  include?: string[];
};
export type LeadsEnquiriesRetrieveResponse = LeadsEnquiry | DeletedObject;

/** Transition an enquiry status */
export type LeadsEnquiriesStatusParams = {
  /** The identifier of the object. */
  id: string;
  /** An optional reason recorded for the transition (e.g. why a lead was disqualified or lost). */
  reason?: string | null;
  /** The status to transition the enquiry to. */
  status: "new" | "pending" | "contacted" | "qualified" | "viewing" | "application" | "won" | "lost" | "disqualified";
};
export type LeadsEnquiriesStatusResponse = LeadsEnquiry;

/** Update an enquiry */
export type LeadsEnquiriesUpdateParams = {
  /** The identifier of the object. */
  id: string;
  /** The ID of the user to assign the enquiry to. Pass null to unassign. */
  assignee?: string | null;
  /** The enquirer's email address. */
  email?: string | null;
  /** Set of key-value pairs that you can attach to an object. This can be useful for storing additional information about the object in a structured format. */
  metadata?: Record<string, string> | null;
  /** The enquirer's full name. */
  name?: string | null;
  /** The enquirer's phone number. */
  phone?: string | null;
  /** Updated qualification data for the enquiry. */
  qualification?: {
    /** The standard qualification answers submitted by the lead. */
    answers?: {
      /** When the lead is planning to move in. */
      move_in_date?: "immediately" | "1_month" | "2_months" | "3_months" | "flexible";
      /** The lead's monthly rent budget, in the smallest currency unit (e.g. pence). */
      budget?: number;
      /** The number of people in the household. */
      household_occupants?: number;
      /** Whether the household includes children. */
      household_has_children?: boolean;
      /** Whether the lead has pets. */
      has_pets?: boolean;
      /** The types of pets the lead has. */
      pet_types?: ("dog" | "cat" | "small_animal" | "bird" | "fish" | "other")[];
      /** Free-form details about the pets the lead has. */
      pet_details?: string;
      /** The lead's employment status. */
      employment_status?: "employed" | "self_employed" | "student" | "retired" | "benefits" | "other";
      /** The lead's employer name. */
      employer_name?: string;
      /** The lead's income range. */
      income_range?: "under_20k" | "20k_30k" | "30k_40k" | "40k_50k" | "50k_75k" | "75k_100k" | "over_100k";
      /** Whether the lead is a smoker. */
      is_smoker?: boolean;
      /** The lead's current living situation. */
      current_situation?: "renting" | "homeowner" | "living_with_family" | "relocating" | "other";
      /** The lead's reason for moving. */
      reason_for_moving?: string;
      /** The lead's current landlord name. */
      current_landlord_name?: string;
      /** The lead's current landlord contact details. */
      current_landlord_contact?: string;
      /** Whether the lead has the right to rent (UK only). */
      has_right_to_rent?: boolean;
      /** Whether the lead can provide a guarantor. */
      has_guarantor?: boolean;
    };
    /** The custom question answers submitted by the lead. */
    custom_answers?: ({
      /** Identifier of the custom question being answered. */
      id: string;
      /** The value submitted for the custom question. */
      value: string | number | boolean | string[] | null;
    })[];
  };
  /** The channel the enquiry originated from. */
  source?: "email" | "manual" | "phone" | "portal" | "referral" | "web_form" | "widget" | null;
  /** The ID of the unit the lead has expressed interest in. */
  unit?: string | null;
};
export type LeadsEnquiriesUpdateResponse = LeadsEnquiry;

/** Create a leads qualification configuration */
export type LeadsQualificationConfigurationsCreateParams = {
  /** The name of the qualification configuration. */
  name: string;
  /** Whether the qualification configuration is active. */
  active?: boolean;
  /** Configuration for after the qualification is submitted. */
  after_completion?: {
    /** The specific action to take after completion. */
    type: "hosted_confirmation" | "redirect";
    /** Configuration when type=hosted_confirmation. */
    hosted_confirmation?: {
      /** Custom message to display after completion. */
      custom_message?: string;
    };
    /** Configuration when type=redirect. */
    redirect?: {
      /** URL to redirect to after completion. */
      url: string;
    };
  };
  /** Custom freeform questions to ask leads. */
  custom_questions?: ({
    /** Unique identifier for the custom question. */
    id: string;
    /** The label or text shown for the question. */
    label: string;
    /** The input type used for the question. */
    type: "text" | "textarea" | "select" | "multiselect" | "checkbox" | "number";
    /** Whether an answer is required. */
    required?: boolean;
    /** Options for select or multiselect questions. */
    options?: string[] | null;
  })[];
  /** Whether this is the default qualification configuration. */
  default?: boolean;
  /** An arbitrary description attached to the object. */
  description?: string | null;
  /** Set of standard qualification questions to ask leads. */
  questions?: {
    /** Configuration for the move-in timeline question. */
    move_in_date?: {
      /** Whether the move-in date question is asked. */
      enabled: boolean;
      /** Whether the move-in date question is required. */
      required?: boolean;
    };
    /** Configuration for the budget/affordability question. */
    budget?: {
      /** Whether the budget question is asked. */
      enabled: boolean;
      /** Whether the budget question is required. */
      required?: boolean;
      /** Minimum acceptable budget. */
      min_budget?: number | null;
      /** Maximum acceptable budget (used for filtering). */
      max_budget?: number | null;
    };
    /** Configuration for the household composition question. */
    household?: {
      /** Whether the household composition question is asked. */
      enabled: boolean;
      /** Whether the household composition question is required. */
      required?: boolean;
      /** Whether to ask how many people will occupy the unit. */
      ask_occupants?: boolean;
      /** Whether to ask if there will be children in the household. */
      ask_children?: boolean;
      /** The maximum number of occupants allowed. */
      max_occupants?: number | null;
    };
    /** Configuration for the pets question. */
    pets?: {
      /** Whether the pets question is asked. */
      enabled: boolean;
      /** Whether the pets question is required. */
      required?: boolean;
      /** Whether pets are allowed. */
      allowed?: boolean;
      /** The pet types allowed at the property. */
      allowed_types?: ("dog" | "cat" | "small_animal" | "bird" | "fish" | "other")[] | null;
      /** The maximum number of pets allowed. */
      max_pets?: number | null;
    };
    /** Configuration for the employment/income status question. */
    employment?: {
      /** Whether the employment question is asked. */
      enabled: boolean;
      /** Whether the employment question is required. */
      required?: boolean;
      /** Whether to ask for the lead's employer name. */
      ask_employer?: boolean;
      /** Whether to ask for the lead's income range. */
      ask_income?: boolean;
      /** The employment statuses that are accepted. */
      accepted_statuses?: ("employed" | "self_employed" | "student" | "retired" | "benefits" | "other")[] | null;
    };
    /** Configuration for the smoking preference question. */
    smoking?: {
      /** Whether the smoking question is asked. */
      enabled: boolean;
      /** Whether the smoking question is required. */
      required?: boolean;
      /** Whether only non-smokers are accepted. */
      non_smokers_only?: boolean;
    };
    /** Configuration for the current living situation question. */
    current_situation?: {
      /** Whether the current living situation question is asked. */
      enabled: boolean;
      /** Whether the current living situation question is required. */
      required?: boolean;
      /** Whether to ask for the reason for moving. */
      ask_reason_for_moving?: boolean;
      /** Whether to ask for the current landlord (used for references). */
      ask_current_landlord?: boolean;
    };
    /** Configuration for the right to rent question. */
    right_to_rent?: {
      /** Whether the right to rent question is asked. */
      enabled: boolean;
      /** Whether the right to rent question is required. */
      required?: boolean;
    };
    /** Configuration for the guarantor availability question. */
    guarantor?: {
      /** Whether the guarantor availability question is asked. */
      enabled: boolean;
      /** Whether the guarantor availability question is required. */
      required?: boolean;
    };
  };
  /** Website origins allowed to embed this form. Leave empty to allow the form on any website. */
  allowed_origins?: string[];
  /** Set of key-value pairs that you can attach to an object. This can be useful for storing additional information about the object in a structured format. */
  metadata?: Record<string, string> | null;
};
export type LeadsQualificationConfigurationsCreateResponse = LeadsQualificationConfiguration;

/** List all leads qualification configurations */
export type LeadsQualificationConfigurationsListParams = {
  /** A limit on the number of objects to be returned, between 1 and 50. Defaults to 20. */
  limit?: number;
  /** The page of results to return, starting at 0. The API skips `offset * limit` objects. Use `has_more` on the response to know when to stop. */
  offset?: number;
  /** Specifies which fields in the response should be expanded. */
  expand?: string[];
  /** Fields to include that the object leaves out unless asked for, such as `applicants` on an application. */
  include?: string[];
};
export type LeadsQualificationConfigurationsListResponse = {
  /** Total number of items in the list. */
  count: number;
  /** Whether more items are available. */
  has_more: boolean;
  object: "list";
  data: LeadsQualificationConfiguration[];
};

/** Retrieve a leads qualification configuration */
export type LeadsQualificationConfigurationsRetrieveParams = {
  /** The identifier of the object. */
  id: string;
  /** Specifies which fields in the response should be expanded. */
  expand?: string[];
  /** Fields to include that the object leaves out unless asked for, such as `applicants` on an application. */
  include?: string[];
};
export type LeadsQualificationConfigurationsRetrieveResponse = LeadsQualificationConfiguration | DeletedObject;

/** Roll a leads qualification configuration form token */
export type LeadsQualificationConfigurationsRollTokenParams = {
  /** The identifier of the object. */
  id: string;
};
export type LeadsQualificationConfigurationsRollTokenResponse = LeadsQualificationConfiguration;

/** Update a leads qualification configuration */
export type LeadsQualificationConfigurationsUpdateParams = {
  /** The identifier of the object. */
  id: string;
  /** Whether the qualification configuration is active. */
  active?: boolean;
  /** Configuration for after the qualification is submitted. */
  after_completion?: {
    /** The specific action to take after completion. */
    type: "hosted_confirmation" | "redirect";
    /** Configuration when type=hosted_confirmation. */
    hosted_confirmation?: {
      /** Custom message to display after completion. */
      custom_message?: string;
    };
    /** Configuration when type=redirect. */
    redirect?: {
      /** URL to redirect to after completion. */
      url: string;
    };
  };
  /** Custom freeform questions to ask leads. */
  custom_questions?: ({
    /** Unique identifier for the custom question. */
    id: string;
    /** The label or text shown for the question. */
    label: string;
    /** The input type used for the question. */
    type: "text" | "textarea" | "select" | "multiselect" | "checkbox" | "number";
    /** Whether an answer is required. */
    required?: boolean;
    /** Options for select or multiselect questions. */
    options?: string[] | null;
  })[];
  /** Whether this is the default qualification configuration. */
  default?: boolean;
  /** An arbitrary description attached to the object. */
  description?: string | null;
  /** Set of standard qualification questions to ask leads. */
  questions?: {
    /** Configuration for the move-in timeline question. */
    move_in_date?: {
      /** Whether the move-in date question is asked. */
      enabled: boolean;
      /** Whether the move-in date question is required. */
      required?: boolean;
    };
    /** Configuration for the budget/affordability question. */
    budget?: {
      /** Whether the budget question is asked. */
      enabled: boolean;
      /** Whether the budget question is required. */
      required?: boolean;
      /** Minimum acceptable budget. */
      min_budget?: number | null;
      /** Maximum acceptable budget (used for filtering). */
      max_budget?: number | null;
    };
    /** Configuration for the household composition question. */
    household?: {
      /** Whether the household composition question is asked. */
      enabled: boolean;
      /** Whether the household composition question is required. */
      required?: boolean;
      /** Whether to ask how many people will occupy the unit. */
      ask_occupants?: boolean;
      /** Whether to ask if there will be children in the household. */
      ask_children?: boolean;
      /** The maximum number of occupants allowed. */
      max_occupants?: number | null;
    };
    /** Configuration for the pets question. */
    pets?: {
      /** Whether the pets question is asked. */
      enabled: boolean;
      /** Whether the pets question is required. */
      required?: boolean;
      /** Whether pets are allowed. */
      allowed?: boolean;
      /** The pet types allowed at the property. */
      allowed_types?: ("dog" | "cat" | "small_animal" | "bird" | "fish" | "other")[] | null;
      /** The maximum number of pets allowed. */
      max_pets?: number | null;
    };
    /** Configuration for the employment/income status question. */
    employment?: {
      /** Whether the employment question is asked. */
      enabled: boolean;
      /** Whether the employment question is required. */
      required?: boolean;
      /** Whether to ask for the lead's employer name. */
      ask_employer?: boolean;
      /** Whether to ask for the lead's income range. */
      ask_income?: boolean;
      /** The employment statuses that are accepted. */
      accepted_statuses?: ("employed" | "self_employed" | "student" | "retired" | "benefits" | "other")[] | null;
    };
    /** Configuration for the smoking preference question. */
    smoking?: {
      /** Whether the smoking question is asked. */
      enabled: boolean;
      /** Whether the smoking question is required. */
      required?: boolean;
      /** Whether only non-smokers are accepted. */
      non_smokers_only?: boolean;
    };
    /** Configuration for the current living situation question. */
    current_situation?: {
      /** Whether the current living situation question is asked. */
      enabled: boolean;
      /** Whether the current living situation question is required. */
      required?: boolean;
      /** Whether to ask for the reason for moving. */
      ask_reason_for_moving?: boolean;
      /** Whether to ask for the current landlord (used for references). */
      ask_current_landlord?: boolean;
    };
    /** Configuration for the right to rent question. */
    right_to_rent?: {
      /** Whether the right to rent question is asked. */
      enabled: boolean;
      /** Whether the right to rent question is required. */
      required?: boolean;
    };
    /** Configuration for the guarantor availability question. */
    guarantor?: {
      /** Whether the guarantor availability question is asked. */
      enabled: boolean;
      /** Whether the guarantor availability question is required. */
      required?: boolean;
    };
  };
  /** Website origins allowed to embed this form. Leave empty to allow the form on any website. */
  allowed_origins?: string[];
  /** Set of key-value pairs that you can attach to an object. This can be useful for storing additional information about the object in a structured format. */
  metadata?: Record<string, string> | null;
  name?: string;
};
export type LeadsQualificationConfigurationsUpdateResponse = LeadsQualificationConfiguration;

/** Create a qualification route */
export type LeadsQualificationRoutesCreateParams = {
  /** The name of the qualification route. */
  name: string;
  /** The ID of the qualification configuration to attach when this route matches. */
  qualification_configuration: string;
  /** Whether the route is evaluated against new enquiries. */
  active?: boolean;
  /** Match conditions for this route. Unset or empty lists match any value. */
  conditions?: {
    /** Portal types this route matches. Empty or null matches any portal type. */
    portal_types?: "rightmove"[] | null;
    /** Enquiry sources this route matches. Empty or null matches any source. */
    sources?: ("email" | "manual" | "phone" | "portal" | "referral" | "web_form" | "widget")[] | null;
    /** Unit IDs this route matches. Empty or null matches any unit. */
    units?: string[] | null;
  };
  /** An arbitrary description attached to the object. */
  description?: string | null;
  /** Set of key-value pairs that you can attach to an object. This can be useful for storing additional information about the object in a structured format. */
  metadata?: Record<string, string> | null;
  /** Notification preferences applied when this route matches a new enquiry. */
  notification?: {
    /** How to notify the enquirer when this route attaches a qualification form. */
    type: "email" | "none";
  };
  /** Evaluation order. Lower values are matched first. Defaults to 100. */
  priority?: number;
};
export type LeadsQualificationRoutesCreateResponse = LeadsQualificationRoute;

/** List all qualification routes */
export type LeadsQualificationRoutesListParams = {
  /** A limit on the number of objects to be returned, between 1 and 50. Defaults to 20. */
  limit?: number;
  /** The page of results to return, starting at 0. The API skips `offset * limit` objects. Use `has_more` on the response to know when to stop. */
  offset?: number;
  /** Specifies which fields in the response should be expanded. */
  expand?: string[];
  /** Fields to include that the object leaves out unless asked for, such as `applicants` on an application. */
  include?: string[];
};
export type LeadsQualificationRoutesListResponse = {
  /** Total number of items in the list. */
  count: number;
  /** Whether more items are available. */
  has_more: boolean;
  object: "list";
  data: LeadsQualificationRoute[];
};

/** Retrieve a qualification route */
export type LeadsQualificationRoutesRetrieveParams = {
  /** The identifier of the object. */
  id: string;
  /** Specifies which fields in the response should be expanded. */
  expand?: string[];
  /** Fields to include that the object leaves out unless asked for, such as `applicants` on an application. */
  include?: string[];
};
export type LeadsQualificationRoutesRetrieveResponse = LeadsQualificationRoute | DeletedObject;

/** Update a qualification route */
export type LeadsQualificationRoutesUpdateParams = {
  /** The identifier of the object. */
  id: string;
  /** Whether the route is evaluated against new enquiries. */
  active?: boolean;
  /** Match conditions for this route. Unset or empty lists match any value. */
  conditions?: {
    /** Portal types this route matches. Empty or null matches any portal type. */
    portal_types?: "rightmove"[] | null;
    /** Enquiry sources this route matches. Empty or null matches any source. */
    sources?: ("email" | "manual" | "phone" | "portal" | "referral" | "web_form" | "widget")[] | null;
    /** Unit IDs this route matches. Empty or null matches any unit. */
    units?: string[] | null;
  };
  /** An arbitrary description attached to the object. */
  description?: string | null;
  /** Set of key-value pairs that you can attach to an object. This can be useful for storing additional information about the object in a structured format. */
  metadata?: Record<string, string> | null;
  /** Notification preferences applied when this route matches a new enquiry. */
  notification?: {
    /** How to notify the enquirer when this route attaches a qualification form. */
    type: "email" | "none";
  };
  /** Evaluation order. Lower values are matched first. Defaults to 100. */
  priority?: number;
  name?: string;
  /** The ID of the qualification configuration to attach when this route matches. */
  qualification_configuration?: string;
};
export type LeadsQualificationRoutesUpdateResponse = LeadsQualificationRoute;

/** Book a viewing */
export type LeadsViewingsCreateParams = {
  /** The ID of the enquiry to book the viewing for. */
  enquiry: string;
  /** When the viewing starts. Measured in seconds since the Unix epoch. */
  start_time: number;
  /** How long the viewing lasts, in minutes. Defaults to the account viewing duration. */
  duration?: number;
  /** The ID of the user hosting the viewing. */
  assignee?: string;
  /** The ID of the unit being viewed. Defaults to the unit on the enquiry. */
  unit?: string;
  /** Internal notes recorded against the viewing. */
  notes?: string;
  /** Set of key-value pairs that you can attach to an object. This can be useful for storing additional information about the object in a structured format. */
  metadata?: Record<string, string> | null;
};
export type LeadsViewingsCreateResponse = LeadsViewing;

/** List all viewings */
export type LeadsViewingsListParams = {
  /** A limit on the number of objects to be returned, between 1 and 50. Defaults to 20. */
  limit?: number;
  /** The page of results to return, starting at 0. The API skips `offset * limit` objects. Use `has_more` on the response to know when to stop. */
  offset?: number;
  /** Specifies which fields in the response should be expanded. */
  expand?: string[];
  /** Fields to include that the object leaves out unless asked for, such as `applicants` on an application. */
  include?: string[];
};
export type LeadsViewingsListResponse = {
  /** Total number of items in the list. */
  count: number;
  /** Whether more items are available. */
  has_more: boolean;
  object: "list";
  data: LeadsViewing[];
};

/** Retrieve a viewing */
export type LeadsViewingsRetrieveParams = {
  /** The identifier of the object. */
  id: string;
  /** Specifies which fields in the response should be expanded. */
  expand?: string[];
  /** Fields to include that the object leaves out unless asked for, such as `applicants` on an application. */
  include?: string[];
};
export type LeadsViewingsRetrieveResponse = LeadsViewing | DeletedObject;

/** List bookable viewing slots */
export type LeadsViewingsSlotsParams = {
  /** The enquiry to list slots for. Required unless the key is scoped to an enquiry or building. */
  enquiry?: string;
  /** The start of the range, as a Unix timestamp. Defaults to now. */
  from?: number;
  /** The end of the range, as a Unix timestamp. Defaults to a set number of days after `from`. */
  to?: number;
};
export type LeadsViewingsSlotsResponse = {
  /** Total number of items in the list. */
  count: number;
  /** Whether more items are available. */
  has_more: boolean;
  object: "list";
  data: {
    object: "leads.viewing_slot";
    /** How long the slot lasts, in minutes. */
    duration: number;
    /** When the slot ends. Measured in seconds since the Unix epoch. */
    end_time: number;
    /** When the slot starts. Measured in seconds since the Unix epoch. */
    start_time: number;
  }[];
};

/** Transition a viewing status */
export type LeadsViewingsStatusParams = {
  /** The identifier of the object. */
  id: string;
  /** The status to transition the viewing to. */
  status: "pending" | "scheduled" | "completed" | "canceled" | "no_show";
  /** An optional reason recorded for the transition (e.g. why the viewing was canceled). */
  reason?: string | null;
};
export type LeadsViewingsStatusResponse = LeadsViewing;

/** Update a viewing */
export type LeadsViewingsUpdateParams = {
  /** The identifier of the object. */
  id: string;
  /** Reschedule the viewing to this time. Measured in seconds since the Unix epoch. */
  start_time?: number;
  /** How long the viewing lasts, in minutes. */
  duration?: number;
  /** The ID of the user hosting the viewing. Pass null to unassign. */
  assignee?: string | null;
  /** The ID of the unit being viewed. Pass a different unit to swap the viewing to another property, or null to clear. */
  unit?: string | null;
  /** Internal notes recorded against the viewing. */
  notes?: string | null;
  /** Set of key-value pairs that you can attach to an object. This can be useful for storing additional information about the object in a structured format. */
  metadata?: Record<string, string> | null;
};
export type LeadsViewingsUpdateResponse = LeadsViewing;

/** Create a letter template */
export type LetterTemplatesCreateParams = {
  /** Which side of page 1 the recipient address window is printed on. */
  address_position?: "left" | "right";
  /** Ordered content blocks that make up the letter body. */
  blocks: ({
    type: "heading";
    /** Heading text. Supports the same merge fields as text blocks. */
    content: string;
  } | {
    type: "signature";
    /** File ID of a signature image. When omitted, `name` is printed in a signature style. */
    file?: string | null;
    /** Name printed under the signature. Defaults to the account name. */
    name?: string | null;
  } | {
    type: "text";
    /** Body text. Supports merge fields such as `{{customer.name}}` and `{{owner.address}}`. */
    content: string;
  })[];
  /** An optional description of when to use this template. */
  description?: string | null;
  /** The name of the letter template. */
  name: string;
  /** Who this template is intended for. `any` can be used with either customers or owners. */
  recipient_type?: "any" | "customer" | "owner";
  /** Custom variables that can be passed when creating a letter from this template. */
  variables?: {
    /** The merge-field key. Interpolated as `{{variables.<key>}}` in heading and text blocks. */
    key: string;
    /** A human-readable name shown when filling in this variable. */
    label: string;
  }[];
};
export type LetterTemplatesCreateResponse = LetterTemplate;

/** Delete a letter template */
export type LetterTemplatesDeleteParams = {
  /** The identifier of the object. */
  id: string;
};
export type LetterTemplatesDeleteResponse = DeletedObject;

/** List all letter templates */
export type LetterTemplatesListParams = {
  /** A limit on the number of objects to be returned, between 1 and 50. Defaults to 20. */
  limit?: number;
  /** The page of results to return, starting at 0. The API skips `offset * limit` objects. Use `has_more` on the response to know when to stop. */
  offset?: number;
  /** Specifies which fields in the response should be expanded. */
  expand?: string[];
  /** Fields to include that the object leaves out unless asked for, such as `applicants` on an application. */
  include?: string[];
};
export type LetterTemplatesListResponse = {
  /** Total number of items in the list. */
  count: number;
  /** Whether more items are available. */
  has_more: boolean;
  object: "list";
  data: LetterTemplate[];
};

/** Retrieve a letter template */
export type LetterTemplatesRetrieveParams = {
  /** The identifier of the object. */
  id: string;
  /** Specifies which fields in the response should be expanded. */
  expand?: string[];
  /** Fields to include that the object leaves out unless asked for, such as `applicants` on an application. */
  include?: string[];
};
export type LetterTemplatesRetrieveResponse = LetterTemplate | DeletedObject;

/** Update a letter template */
export type LetterTemplatesUpdateParams = {
  /** The identifier of the object. */
  id: string;
  /** Which side of page 1 the recipient address window is printed on. */
  address_position?: "left" | "right";
  /** Ordered content blocks that make up the letter body. */
  blocks?: ({
    type: "heading";
    /** Heading text. Supports the same merge fields as text blocks. */
    content: string;
  } | {
    type: "signature";
    /** File ID of a signature image. When omitted, `name` is printed in a signature style. */
    file?: string | null;
    /** Name printed under the signature. Defaults to the account name. */
    name?: string | null;
  } | {
    type: "text";
    /** Body text. Supports merge fields such as `{{customer.name}}` and `{{owner.address}}`. */
    content: string;
  })[];
  /** An optional description of when to use this template. */
  description?: string | null;
  /** The name of the letter template. */
  name?: string;
  /** Who this template is intended for. `any` can be used with either customers or owners. */
  recipient_type?: "any" | "customer" | "owner";
  /** Custom variables that can be passed when creating a letter from this template. */
  variables?: {
    /** The merge-field key. Interpolated as `{{variables.<key>}}` in heading and text blocks. */
    key: string;
    /** A human-readable name shown when filling in this variable. */
    label: string;
  }[];
};
export type LetterTemplatesUpdateResponse = LetterTemplate;

/** Cancel a letter */
export type LettersCancelParams = {
  /** The identifier of the object. */
  id: string;
};
export type LettersCancelResponse = Letter;

/** Create a letter */
export type LettersCreateParams = {
  /** Which side of page 1 the recipient address window is printed on. */
  address_position?: "left" | "right";
  /** If true, the letter is printed and posted immediately after creation. */
  auto_send?: boolean;
  /** Content blocks. Required when `template` is omitted; otherwise copied from the template. */
  blocks?: ({
    type: "heading";
    /** Heading text. Supports the same merge fields as text blocks. */
    content: string;
  } | {
    type: "signature";
    /** File ID of a signature image. When omitted, `name` is printed in a signature style. */
    file?: string | null;
    /** Name printed under the signature. Defaults to the account name. */
    name?: string | null;
  } | {
    type: "text";
    /** Body text. Supports merge fields such as `{{customer.name}}` and `{{owner.address}}`. */
    content: string;
  })[];
  /** Postage product used when the letter is sent. */
  delivery_product?: "standard" | "premium";
  /** A name for this letter. Defaults to the template name. */
  name?: string;
  /** Who the letter is addressed to. */
  recipient: {
    /** The customer ID. Required when `type` is `customer`. */
    customer?: string;
    /** The owner ID. Required when `type` is `owner`. */
    owner?: string;
    /** Who the letter is addressed to. */
    type: "customer" | "owner";
  };
  /** The ID of a letter template to copy content from. */
  template?: string;
  /** Values for the template custom variables, keyed by variable key. */
  variables?: Record<string, string | null>;
};
export type LettersCreateResponse = Letter;

/** Delete a letter */
export type LettersDeleteParams = {
  /** The identifier of the object. */
  id: string;
};
export type LettersDeleteResponse = DeletedObject;

/** List all letters */
export type LettersListParams = {
  /** A limit on the number of objects to be returned, between 1 and 50. Defaults to 20. */
  limit?: number;
  /** The page of results to return, starting at 0. The API skips `offset * limit` objects. Use `has_more` on the response to know when to stop. */
  offset?: number;
  /** Specifies which fields in the response should be expanded. */
  expand?: string[];
  /** Fields to include that the object leaves out unless asked for, such as `applicants` on an application. */
  include?: string[];
};
export type LettersListResponse = {
  /** Total number of items in the list. */
  count: number;
  /** Whether more items are available. */
  has_more: boolean;
  object: "list";
  data: Letter[];
};

/** Retrieve a letter */
export type LettersRetrieveParams = {
  /** The identifier of the object. */
  id: string;
  /** Specifies which fields in the response should be expanded. */
  expand?: string[];
  /** Fields to include that the object leaves out unless asked for, such as `applicants` on an application. */
  include?: string[];
};
export type LettersRetrieveResponse = Letter | DeletedObject;

/** Send a letter */
export type LettersSendParams = {
  /** The identifier of the object. */
  id: string;
};
export type LettersSendResponse = Letter;

/** Update a letter */
export type LettersUpdateParams = {
  /** The identifier of the object. */
  id: string;
  /** Which side of page 1 the recipient address window is printed on. */
  address_position?: "left" | "right";
  blocks?: ({
    type: "heading";
    /** Heading text. Supports the same merge fields as text blocks. */
    content: string;
  } | {
    type: "signature";
    /** File ID of a signature image. When omitted, `name` is printed in a signature style. */
    file?: string | null;
    /** Name printed under the signature. Defaults to the account name. */
    name?: string | null;
  } | {
    type: "text";
    /** Body text. Supports merge fields such as `{{customer.name}}` and `{{owner.address}}`. */
    content: string;
  })[];
  /** Postage product used when the letter is sent. */
  delivery_product?: "standard" | "premium";
  name?: string;
  /** Values for the template custom variables, keyed by variable key. */
  variables?: Record<string, string | null>;
};
export type LettersUpdateResponse = Letter;

/** Create a message */
export type LoyaltyMessagesCreateParams = {
  /** The body of the message shown to the recipient. */
  body: string;
  /** The category of the message, shown on the building noticeboard in OneMove. */
  category?: "announcement" | "event" | "offer" | "alert" | null;
  /** The delivery channels for the message. `push` sends a OneMove notification. `email` sends to the resident or customer email. Defaults to `["push"]` when omitted. */
  channels?: ("email" | "push")[];
  /** The recipient of the message. Must be a building, or a customer with an active tenancy in the account. */
  recipient: {
    type: "building";
    /** The building ID */
    building: string;
  } | {
    type: "customer";
    /** The customer ID */
    customer: string;
  };
  /** The title of the message shown to the recipient. */
  title: string;
};
export type LoyaltyMessagesCreateResponse = LoyaltyMessage;

/** List all messages */
export type LoyaltyMessagesListParams = {
  /** A limit on the number of objects to be returned, between 1 and 50. Defaults to 20. */
  limit?: number;
  /** The page of results to return, starting at 0. The API skips `offset * limit` objects. Use `has_more` on the response to know when to stop. */
  offset?: number;
  /** Specifies which fields in the response should be expanded. */
  expand?: string[];
  /** Fields to include that the object leaves out unless asked for, such as `applicants` on an application. */
  include?: string[];
};
export type LoyaltyMessagesListResponse = {
  /** Total number of items in the list. */
  count: number;
  /** Whether more items are available. */
  has_more: boolean;
  object: "list";
  data: LoyaltyMessage[];
};

/** Retrieve a message */
export type LoyaltyMessagesRetrieveParams = {
  /** The identifier of the object. */
  id: string;
  /** Specifies which fields in the response should be expanded. */
  expand?: string[];
  /** Fields to include that the object leaves out unless asked for, such as `applicants` on an application. */
  include?: string[];
};
export type LoyaltyMessagesRetrieveResponse = LoyaltyMessage | DeletedObject;

/** Create a loyalty program event adjustment */
export type LoyaltyProgramEventAdjustmentsCreateParams = {
  /** The loyalty program event ID */
  loyalty_program_event: string;
  /** The type of adjustment */
  type: "cancel";
};
export type LoyaltyProgramEventAdjustmentsCreateResponse = {
  /** Unique identifier for the object. */
  id: string;
  /** Time at which the object was created. Measured in seconds since the Unix epoch. */
  created: number;
  /** The account that the object belongs to. Only returned if the request is made with a valid Yorlet-Context header. */
  account?: string;
  /** Only returned if the object has been deleted. */
  deleted?: boolean;
  object: "loyalty.program_event";
  /** The loyalty program event ID */
  loyalty_program_event: string;
  /** The status of the adjustment */
  status: "pending" | "succeeded";
  /** The type of adjustment */
  type: "cancel";
};

/** Create a loyalty program event */
export type LoyaltyProgramEventsCreateParams = {
  /** Spend details used to calculate points earned for an earn-rate reward. */
  earn_rate?: {
    /** The amount spent that will be used to calculate the points earnt. */
    spend_amount: number;
  };
  /** The date and time the points expire. */
  expires_at?: number | null;
  /** The loyalty program ID. */
  loyalty_program: string;
  /** The number of points to award. If provided, this will override the default points set on the loyalty program. */
  loyalty_program_override?: {
    /** The number of points to award. If provided, this will override the default points set on the loyalty program. */
    points: number;
  } | null;
  /** The recipient of the loyalty program event. */
  recipient: {
    type: "customer";
    /** The customer ID */
    customer: string;
  } | {
    type: "email";
    /** The email address */
    email: string;
  } | {
    type: "resident";
    /** The resident ID */
    resident: string;
  };
  /** The statement descriptor. This appears on the customer's statement. If provided, this overrides the statement descriptor set on the loyalty program. */
  statement_descriptor?: string | null;
  /** A unique identifier for this grant on the programme, such as an order id. Creating another event with the same identifier on the same programme returns the original event. */
  identifier?: string;
};
export type LoyaltyProgramEventsCreateResponse = {
  /** Unique identifier for the object. */
  id: string;
  /** Time at which the object was created. Measured in seconds since the Unix epoch. */
  created: number;
  /** The account that the object belongs to. Only returned if the request is made with a valid Yorlet-Context header. */
  account?: string;
  /** Only returned if the object has been deleted. */
  deleted?: boolean;
  object: "loyalty.program_event";
  /** A unique identifier for this grant on the programme, such as an order id. Creating another event with the same identifier on the same programme returns the original event. */
  identifier: string | null;
  /** Spend details used to calculate points earned for an earn-rate reward. */
  earn_rate?: {
    /** The amount spent that will be used to calculate the points earnt. */
    spend_amount: number;
  };
  /** The date and time the points expire. */
  expires_at: number | null;
  /** The loyalty program ID. */
  loyalty_program: string;
  /** The number of points to award. If provided, this will override the default points set on the loyalty program. */
  loyalty_program_override: {
    /** The number of points to award. If provided, this will override the default points set on the loyalty program. */
    points: number;
  } | null;
  /** The recipient of the loyalty program event. */
  recipient: {
    type: "customer";
    /** The customer ID */
    customer: string;
  } | {
    type: "email";
    /** The email address */
    email: string;
  } | {
    type: "resident";
    /** The resident ID */
    resident: string;
  };
  /** The statement descriptor. This appears on the customer's statement. If provided, this overrides the statement descriptor set on the loyalty program. */
  statement_descriptor: string | null;
  /** The status of the event. */
  status: "canceled" | "expired" | "pending" | "succeeded";
  /** The points value of the event. */
  value: number | null;
};

/** List all loyalty program events */
export type LoyaltyProgramEventsListParams = {
  /** A limit on the number of objects to be returned, between 1 and 50. Defaults to 20. */
  limit?: number;
  /** The page of results to return, starting at 0. The API skips `offset * limit` objects. Use `has_more` on the response to know when to stop. */
  offset?: number;
  /** Specifies which fields in the response should be expanded. */
  expand?: string[];
  /** Fields to include that the object leaves out unless asked for, such as `applicants` on an application. */
  include?: string[];
};
export type LoyaltyProgramEventsListResponse = {
  /** Total number of items in the list. */
  count: number;
  /** Whether more items are available. */
  has_more: boolean;
  object: "list";
  data: ({
    /** Unique identifier for the object. */
    id: string;
    /** Time at which the object was created. Measured in seconds since the Unix epoch. */
    created: number;
    /** The account that the object belongs to. Only returned if the request is made with a valid Yorlet-Context header. */
    account?: string;
    /** Only returned if the object has been deleted. */
    deleted?: boolean;
    object: "loyalty.program_event";
    /** A unique identifier for this grant on the programme, such as an order id. Creating another event with the same identifier on the same programme returns the original event. */
    identifier: string | null;
    /** Spend details used to calculate points earned for an earn-rate reward. */
    earn_rate?: {
      /** The amount spent that will be used to calculate the points earnt. */
      spend_amount: number;
    };
    /** The date and time the points expire. */
    expires_at: number | null;
    /** The loyalty program ID. */
    loyalty_program: string;
    /** The number of points to award. If provided, this will override the default points set on the loyalty program. */
    loyalty_program_override: {
      /** The number of points to award. If provided, this will override the default points set on the loyalty program. */
      points: number;
    } | null;
    /** The recipient of the loyalty program event. */
    recipient: {
      type: "customer";
      /** The customer ID */
      customer: string;
    } | {
      type: "email";
      /** The email address */
      email: string;
    } | {
      type: "resident";
      /** The resident ID */
      resident: string;
    };
    /** The statement descriptor. This appears on the customer's statement. If provided, this overrides the statement descriptor set on the loyalty program. */
    statement_descriptor: string | null;
    /** The status of the event. */
    status: "canceled" | "expired" | "pending" | "succeeded";
    /** The points value of the event. */
    value: number | null;
  })[];
};

/** Create a loyalty program */
export type LoyaltyProgramsCreateParams = {
  /** When set and `enabled` is `true`, Yorlet grants this programme automatically. `null` or omit to grant manually, via a workflow, or via the API. */
  automatic_grant?: {
    /** Whether Yorlet grants points for this programme automatically when the occasion happens. `false` is treated the same as omitting `automatic_grant`. */
    enabled: boolean;
    /** Months after the tenancy start date to grant points. Required when `enabled` is `true` and `type` is `tenure_milestone`. Not allowed on other types. */
    after_months?: number;
  } | null;
  /** The points budget for the loyalty program. */
  budget?: {
    /** The maximum number of points that can be earned in the time window. */
    maximum_points: number | null;
    /** The time window for the budget. */
    time_window: "all_time" | "year" | "month" | "week" | "day";
  } | null;
  /** The description of the loyalty program. This will be displayed to customers. */
  description: string;
  /** Whether the program is discoverable by residents in the app. */
  discoverable?: boolean;
  /** The date and time the program expires. */
  expires_at?: number | null;
  /** The maximum number of times the program can be redeemed. */
  max_redemptions?: number;
  /** Set of key-value pairs that you can attach to an object. This can be useful for storing additional information about the object in a structured format. */
  metadata?: Record<string, string> | null;
  /** The name of the loyalty program. Useful for organising your programmes. Not shown to customers. */
  name: string;
  /** The priority of for sorting loyalty programs. If not specified, it will be set to the default value of 50. The highest priority is 0 and the lowest is 100. */
  priority?: number;
  /** Restrictions on who can receive points. Set to "none" for no restrictions (any user in the OneMove network can receive points). Set to "residents" to only allow residents in your account to receive points. */
  recipient_restriction?: "none" | "residents";
  /** The reward configuration for the loyalty program. */
  reward: {
    type: "points";
    /** The number of points to grant when the reward is earned. */
    points: number;
  } | {
    type: "earn_rate";
    /** The number of points earned per `currency_unit` of spend. */
    points_per_unit: number;
    /** The currency unit, in cents, used to calculate the earn rate. */
    currency_unit: number;
    /** The minimum spend, in cents, required to earn any points. */
    minimum_spend?: number;
    /** The maximum number of points that can be earned in a single transaction. */
    maximum_points_per_transaction?: number;
  };
  /** The statement descriptor that will appear on the customer's statement. */
  statement_descriptor: string;
  /** The ID of the loyalty tier the program is associated with. */
  tier?: string;
  /** The type of the loyalty program. */
  type: "rent_on_time" | "tenure_milestone" | "new_lease" | "renewal" | "move_in" | "referral" | "in_person" | "one_time" | "birthday" | "custom";
};
export type LoyaltyProgramsCreateResponse = LoyaltyProgram;

/** List all loyalty programs */
export type LoyaltyProgramsListParams = {
  /** A limit on the number of objects to be returned, between 1 and 50. Defaults to 20. */
  limit?: number;
  /** The page of results to return, starting at 0. The API skips `offset * limit` objects. Use `has_more` on the response to know when to stop. */
  offset?: number;
  /** Specifies which fields in the response should be expanded. */
  expand?: string[];
  /** Fields to include that the object leaves out unless asked for, such as `applicants` on an application. */
  include?: string[];
};
export type LoyaltyProgramsListResponse = {
  /** Total number of items in the list. */
  count: number;
  /** Whether more items are available. */
  has_more: boolean;
  object: "list";
  data: LoyaltyProgram[];
};

/** Retrieve a loyalty program */
export type LoyaltyProgramsRetrieveParams = {
  /** The identifier of the object. */
  id: string;
  /** Specifies which fields in the response should be expanded. */
  expand?: string[];
  /** Fields to include that the object leaves out unless asked for, such as `applicants` on an application. */
  include?: string[];
};
export type LoyaltyProgramsRetrieveResponse = LoyaltyProgram | DeletedObject;

/** Update a loyalty program */
export type LoyaltyProgramsUpdateParams = {
  /** The identifier of the object. */
  id: string;
  /** Whether the program is archived. Archived programs are not visible to customers. */
  archived?: boolean;
  /** When set and `enabled` is `true`, Yorlet grants this programme automatically. Set to `null` to turn automatic grants off. */
  automatic_grant?: {
    /** Whether Yorlet grants points for this programme automatically when the occasion happens. `false` is treated the same as omitting `automatic_grant`. */
    enabled: boolean;
    /** Months after the tenancy start date to grant points. Required when `enabled` is `true` and `type` is `tenure_milestone`. Not allowed on other types. */
    after_months?: number;
  } | null;
  /** The points budget for the loyalty program. */
  budget?: {
    /** The maximum number of points that can be earned in the time window. */
    maximum_points: number | null;
    /** The time window for the budget. */
    time_window: "all_time" | "year" | "month" | "week" | "day";
  } | null;
  /** The description of the loyalty program. This will be displayed to customers. */
  description?: string;
  /** Whether the program is discoverable by residents in the app. */
  discoverable?: boolean;
  /** Set of key-value pairs that you can attach to an object. This can be useful for storing additional information about the object in a structured format. */
  metadata?: Record<string, string> | null;
  /** The name of the loyalty program. Useful for organising your programmes. Not shown to customers. */
  name?: string;
  /** The statement descriptor that will appear on the customer's statement. */
  statement_descriptor?: string | null;
  /** The ID of the loyalty tier the program is associated with. */
  tier?: string | null;
};
export type LoyaltyProgramsUpdateResponse = LoyaltyProgram;

/** Create a resident */
export type LoyaltyResidentsCreateParams = {
  /** The ID of the building to associate the resident with. */
  building: string;
  /** The resident's email address. */
  email: string;
  /** The resident's full name. */
  name?: string;
  /** The ID of the loyalty tier to assign the resident to. */
  tier?: string;
  /** The status of the resident's membership. */
  status?: "active" | "inactive";
};
export type LoyaltyResidentsCreateResponse = Resident;

/** List all residents */
export type LoyaltyResidentsListParams = {
  /** A limit on the number of objects to be returned, between 1 and 50. Defaults to 20. */
  limit?: number;
  /** The page of results to return, starting at 0. The API skips `offset * limit` objects. Use `has_more` on the response to know when to stop. */
  offset?: number;
  /** Specifies which fields in the response should be expanded. */
  expand?: string[];
  /** Fields to include that the object leaves out unless asked for, such as `applicants` on an application. */
  include?: string[];
};
export type LoyaltyResidentsListResponse = {
  /** Total number of items in the list. */
  count: number;
  /** Whether more items are available. */
  has_more: boolean;
  object: "list";
  data: Resident[];
};

/** Retrieve a resident */
export type LoyaltyResidentsRetrieveParams = {
  /** The identifier of the object. */
  id: string;
  /** Specifies which fields in the response should be expanded. */
  expand?: string[];
  /** Fields to include that the object leaves out unless asked for, such as `applicants` on an application. */
  include?: string[];
};
export type LoyaltyResidentsRetrieveResponse = Resident | DeletedObject;

/** Update a resident */
export type LoyaltyResidentsUpdateParams = {
  /** The identifier of the object. */
  id: string;
  /** The ID of the building to associate the resident with. */
  building?: string;
  /** Behaviour to apply when transitioning the resident to inactive status. */
  inactive?: {
    /** Whether to expire the resident’s outstanding points when marking them inactive. */
    expire_points: boolean;
  };
  /** The resident's full name. */
  name?: string;
  /** The ID of the loyalty tier to assign the resident to. */
  tier?: string | null;
  /** The status of the resident's membership. */
  status?: "active" | "inactive";
};
export type LoyaltyResidentsUpdateResponse = Resident;

/** Create a tier */
export type LoyaltyTiersCreateParams = {
  /** The display name of the loyalty tier. */
  display_name: string;
};
export type LoyaltyTiersCreateResponse = LoyaltyTier;

/** List all tiers */
export type LoyaltyTiersListParams = {
  /** A limit on the number of objects to be returned, between 1 and 50. Defaults to 20. */
  limit?: number;
  /** The page of results to return, starting at 0. The API skips `offset * limit` objects. Use `has_more` on the response to know when to stop. */
  offset?: number;
  /** Specifies which fields in the response should be expanded. */
  expand?: string[];
  /** Fields to include that the object leaves out unless asked for, such as `applicants` on an application. */
  include?: string[];
};
export type LoyaltyTiersListResponse = {
  /** Total number of items in the list. */
  count: number;
  /** Whether more items are available. */
  has_more: boolean;
  object: "list";
  data: LoyaltyTier[];
};

/** Retrieve a tier */
export type LoyaltyTiersRetrieveParams = {
  /** The identifier of the object. */
  id: string;
  /** Specifies which fields in the response should be expanded. */
  expand?: string[];
  /** Fields to include that the object leaves out unless asked for, such as `applicants` on an application. */
  include?: string[];
};
export type LoyaltyTiersRetrieveResponse = LoyaltyTier | DeletedObject;

/** Update a tier */
export type LoyaltyTiersUpdateParams = {
  /** The identifier of the object. */
  id: string;
  /** The display name of the loyalty tier. */
  display_name?: string;
};
export type LoyaltyTiersUpdateResponse = LoyaltyTier;

/** List maintenance issue attachments */
export type MaintenanceIssuesAttachmentsParams = {
  /** The identifier of the object. */
  id: string;
};
export type MaintenanceIssuesAttachmentsResponse = {
  /** Total number of items in the list. */
  count: number;
  /** Whether more items are available. */
  has_more: boolean;
  object: "list";
  data: ({
    /** The ID of the file. */
    id: string;
    /** The original filename. */
    filename: string | null;
    /** Whether this file is a photo, a video, or a document on the issue. */
    kind: "photo" | "video" | "document";
    /** The MIME type of the file. */
    mime_type: string | null;
    /** A display name. Set on documents; otherwise the filename. */
    name: string | null;
    /** A short-lived URL that can be opened without a Yorlet session. */
    url: string;
  })[];
};

/** Create a maintenance issue */
export type MaintenanceIssuesCreateParams = {
  /** The name of the maintenance issue. */
  name: string;
  /** How to get into the property for the visit, for example where the key safe is or which buzzer to use. Send `null` to clear it. */
  access_instructions?: string | null;
  /** The ID of the application the issue is associated with. */
  application?: string;
  /** The ID of the user to assign the issue to. */
  assignee?: string;
  /** The availability of the customer for the maintenance visit. */
  availability?: {
    /** Days of the week the customer is available, where 0 is Sunday and 6 is Saturday. */
    days_available: number[] | null;
    /** Whether the customer is available every day. */
    every_day: boolean;
    /** Time slots, keyed by day of week, when the customer is available. */
    time_slots: Record<string, {
      /** The end time of the slot. */
      end_time: string;
      /** The start time of the slot. */
      start_time: string;
    }[]> | null;
  };
  /** Whether the customer's presence is requested during the maintenance visit. */
  customer_presence_requested?: boolean;
  /** A description of the maintenance issue. Send `null` to clear it. */
  description?: string | null;
  /** Whether the issue is in a communal area. */
  is_communal?: boolean;
  /** The high-level category of the issue. */
  issue_category?: "air_conditioning" | "appliance" | "electricity" | "exterior" | "heating_system" | "housekeeping" | "housing" | "locksmith" | "other" | "painting" | "pest_control" | "plumbing";
  /** A more specific sub-category for the issue. */
  issue_sub_category?: string;
  /** Metadata for the maintenance issue. */
  metadata?: Record<string, string> | null;
  /** IDs of files used as photos for the issue. */
  photos?: string[];
  /** The priority of the issue, where higher numbers indicate higher priority. */
  priority?: number;
  /** The status of the maintenance issue. */
  status?: "in_progress" | "open" | "resolved";
  /** Triage configuration for the maintenance issue. */
  triage?: {
    /** Whether triage is enabled for the issue. */
    enabled: boolean;
    /** The session used to complete triage in the portal. */
    portal_completion_session: string | null;
    /** Whether the triage step has been resolved. */
    resolved: boolean | null;
  };
  /** The type of the maintenance issue. */
  type?: "customer_request" | "internal" | "planned";
  /** The ID of the unit the issue is associated with. */
  unit?: string;
  /** IDs of files used as videos for the issue. */
  videos?: string[];
};
export type MaintenanceIssuesCreateResponse = MaintenanceIssue;

/** Delete a maintenance issue */
export type MaintenanceIssuesDeleteParams = {
  /** The identifier of the object. */
  id: string;
};
export type MaintenanceIssuesDeleteResponse = DeletedObject;

/** List all maintenance issues */
export type MaintenanceIssuesListParams = {
  /** A limit on the number of objects to be returned, between 1 and 50. Defaults to 20. */
  limit?: number;
  /** The page of results to return, starting at 0. The API skips `offset * limit` objects. Use `has_more` on the response to know when to stop. */
  offset?: number;
  /** Specifies which fields in the response should be expanded. */
  expand?: string[];
  /** Fields to include that the object leaves out unless asked for, such as `applicants` on an application. */
  include?: string[];
};
export type MaintenanceIssuesListResponse = {
  /** Total number of items in the list. */
  count: number;
  /** Whether more items are available. */
  has_more: boolean;
  object: "list";
  data: MaintenanceIssue[];
};

/** Mark maintenance issue chat as read */
export type MaintenanceIssuesReadParams = {
  /** The identifier of the object. */
  id: string;
};
export type MaintenanceIssuesReadResponse = MaintenanceIssue;

/** Retrieve a maintenance issue */
export type MaintenanceIssuesRetrieveParams = {
  /** The identifier of the object. */
  id: string;
  /** Specifies which fields in the response should be expanded. */
  expand?: string[];
  /** Fields to include that the object leaves out unless asked for, such as `applicants` on an application. */
  include?: string[];
};
export type MaintenanceIssuesRetrieveResponse = MaintenanceIssue | DeletedObject;

/** Update a maintenance issue */
export type MaintenanceIssuesUpdateParams = {
  /** The identifier of the object. */
  id: string;
  /** The name of the maintenance issue. */
  name?: string;
  /** How to get into the property for the visit, for example where the key safe is or which buzzer to use. Send `null` to clear it. */
  access_instructions?: string | null;
  /** The ID of the application the issue is associated with. */
  application?: string;
  /** The ID of the user to assign the issue to. Send `null` to unassign it. */
  assignee?: string | null;
  /** The availability of the customer for the maintenance visit. */
  availability?: {
    /** Days of the week the customer is available, where 0 is Sunday and 6 is Saturday. */
    days_available: number[] | null;
    /** Whether the customer is available every day. */
    every_day: boolean;
    /** Time slots, keyed by day of week, when the customer is available. */
    time_slots: Record<string, {
      /** The end time of the slot. */
      end_time: string;
      /** The start time of the slot. */
      start_time: string;
    }[]> | null;
  };
  /** Whether the customer's presence is requested during the maintenance visit. */
  customer_presence_requested?: boolean;
  /** A description of the maintenance issue. Send `null` to clear it. */
  description?: string | null;
  /** Whether the issue is in a communal area. */
  is_communal?: boolean;
  /** The high-level category of the issue. */
  issue_category?: "air_conditioning" | "appliance" | "electricity" | "exterior" | "heating_system" | "housekeeping" | "housing" | "locksmith" | "other" | "painting" | "pest_control" | "plumbing";
  /** A more specific sub-category for the issue. */
  issue_sub_category?: string;
  /** Metadata for the maintenance issue. */
  metadata?: Record<string, string> | null;
  /** IDs of files used as photos for the issue. */
  photos?: string[];
  /** The priority of the issue, where higher numbers indicate higher priority. */
  priority?: number;
  /** The status of the maintenance issue. */
  status?: "in_progress" | "open" | "resolved";
  /** Triage configuration for the maintenance issue. */
  triage?: {
    /** Whether triage is enabled for the issue. */
    enabled: boolean;
    /** The session used to complete triage in the portal. */
    portal_completion_session: string | null;
    /** Whether the triage step has been resolved. */
    resolved: boolean | null;
  };
  /** The type of the maintenance issue. */
  type?: "customer_request" | "internal" | "planned";
  /** The ID of the unit the issue is associated with. */
  unit?: string;
  /** IDs of files used as videos for the issue. */
  videos?: string[];
  /** Put the issue on hold or lift it. Send an object to hold (with an optional `reason`), or `null` to resume. `at` is set by the server. */
  on_hold?: {
    /** Why the issue is on hold, for example waiting on parts or a contractor. */
    reason?: string | null;
  } | null;
};
export type MaintenanceIssuesUpdateResponse = MaintenanceIssue;

/** Assign a maintenance job */
export type MaintenanceJobsAssignParams = {
  /** The identifier of the object. */
  id: string;
  /** The ID of the user responsible for the job. */
  assignee?: string | null;
  /** What the work will cost, when it is already known. */
  cost?: {
    /** The cost of the job, in the smallest currency unit. */
    amount: number;
    /** Three-letter ISO currency code, in lowercase. Must be a supported currency. */
    currency: "gbp" | "usd" | "eur" | "sek";
  } | null;
  /** Whether the work is being done in house. Defaults to `true` when no supplier is supplied. */
  in_house?: boolean;
  /** The ID of the supplier to give the work to. */
  supplier?: string | null;
};
export type MaintenanceJobsAssignResponse = MaintenanceJob;

/** List attachments for a maintenance job */
export type MaintenanceJobsAttachmentsParams = {
  /** The identifier of the object. */
  id: string;
};
export type MaintenanceJobsAttachmentsResponse = {
  /** Total number of items in the list. */
  count: number;
  /** Whether more items are available. */
  has_more: boolean;
  object: "list";
  data: ({
    /** The ID of the file. */
    id: string;
    /** The original filename. */
    filename: string | null;
    /** Whether this file is a photo, a video, or a document on the issue. */
    kind: "photo" | "video" | "document";
    /** The MIME type of the file. */
    mime_type: string | null;
    /** A display name. Set on documents; otherwise the filename. */
    name: string | null;
    /** A short-lived URL that can be opened without a Yorlet session. */
    url: string;
  })[];
};

/** Cancel a maintenance job */
export type MaintenanceJobsCancelParams = {
  /** The identifier of the object. */
  id: string;
  /** Why the job is being canceled. */
  reason?: string | null;
};
export type MaintenanceJobsCancelResponse = MaintenanceJob;

/** Complete a maintenance job */
export type MaintenanceJobsCompleteParams = {
  /** The identifier of the object. */
  id: string;
  /** Who to charge. Overrides the job’s `billed_to` for this completion. */
  billed_to?: "landlord" | "tenant";
  /** What was done. */
  completion_notes?: string | null;
  /** The final cost of the work, when it differs from the approved cost. */
  cost?: {
    /** The cost of the job, in the smallest currency unit. */
    amount: number;
    /** Three-letter ISO currency code, in lowercase. Must be a supported currency. */
    currency: "gbp" | "usd" | "eur" | "sek";
  } | null;
  /** IDs of files uploaded as invoices for the job. */
  invoices?: string[];
  /** How to charge the tenant. Required when `billed_to` is `tenant`. */
  tenant_charge?: {
    /** How the tenant is charged: a new invoice, or a deduction from their held deposit. */
    method: "invoice" | "deposit_charge";
    /** The customer to invoice. Defaults to the first customer on the issue. */
    customer?: string;
    /** How the invoice is collected. Defaults to `send_invoice`. Ignored for a deposit charge. */
    collection_method?: "send_invoice" | "charge_automatically";
    /** The deposit charge type. Defaults to `charge`. Ignored for an invoice. */
    charge_type?: "charge" | "dilapidation" | "other";
  };
};
export type MaintenanceJobsCompleteResponse = MaintenanceJob;

/** Create a maintenance job */
export type MaintenanceJobsCreateParams = {
  /** The ID of the maintenance issue the job belongs to. */
  issue: string;
  /** The name of the job. */
  name: string;
  /** The ID of the user responsible for the job. */
  assignee?: string | null;
  /** What the job will cost. Usually left unset until a quote is approved. */
  cost?: {
    /** The cost of the job, in the smallest currency unit. */
    amount: number;
    /** Three-letter ISO currency code, in lowercase. Must be a supported currency. */
    currency: "gbp" | "usd" | "eur" | "sek";
  } | null;
  /** A description of the work to be done. Send `null` to clear it. */
  description?: string | null;
  /** Whether the work is being done in house rather than by an external supplier. */
  in_house?: boolean;
  /** The ID of the supplier carrying out the work. */
  supplier?: string | null;
  /** Who is charged when the job is completed. Defaults to `landlord`. Tenant-billed jobs skip the landlord approval gate. */
  billed_to?: "landlord" | "tenant";
};
export type MaintenanceJobsCreateResponse = MaintenanceJob;

/** Delete a maintenance job */
export type MaintenanceJobsDeleteParams = {
  /** The identifier of the object. */
  id: string;
};
export type MaintenanceJobsDeleteResponse = DeletedObject;

/** List all maintenance jobs */
export type MaintenanceJobsListParams = {
  /** A limit on the number of objects to be returned, between 1 and 50. Defaults to 20. */
  limit?: number;
  /** The page of results to return, starting at 0. The API skips `offset * limit` objects. Use `has_more` on the response to know when to stop. */
  offset?: number;
  /** Specifies which fields in the response should be expanded. */
  expand?: string[];
  /** Fields to include that the object leaves out unless asked for, such as `applicants` on an application. */
  include?: string[];
};
export type MaintenanceJobsListResponse = {
  /** Total number of items in the list. */
  count: number;
  /** Whether more items are available. */
  has_more: boolean;
  object: "list";
  data: MaintenanceJob[];
};

/** Record a landlord’s decision on a maintenance job */
export type MaintenanceJobsRecordLandlordApprovalParams = {
  /** The identifier of the object. */
  id: string;
  /** Whether the landlord approved the work. */
  approved: boolean;
  /** How the decision was reached, for example the call it was given on. */
  note?: string | null;
};
export type MaintenanceJobsRecordLandlordApprovalResponse = MaintenanceJob;

/** Request landlord approval for a maintenance job */
export type MaintenanceJobsRequestLandlordApprovalParams = {
  /** The identifier of the object. */
  id: string;
  /** The ID of the owner to ask. Defaults to the unit’s primary owner. */
  owner?: string;
};
export type MaintenanceJobsRequestLandlordApprovalResponse = MaintenanceJob;

/** Retrieve a maintenance job */
export type MaintenanceJobsRetrieveParams = {
  /** The identifier of the object. */
  id: string;
  /** Specifies which fields in the response should be expanded. */
  expand?: string[];
  /** Fields to include that the object leaves out unless asked for, such as `applicants` on an application. */
  include?: string[];
};
export type MaintenanceJobsRetrieveResponse = MaintenanceJob | DeletedObject;

/** Schedule a maintenance job */
export type MaintenanceJobsScheduleParams = {
  /** The identifier of the object. */
  id: string;
  /** When the visit is expected to start. */
  start_at: number;
  /** When the visit is expected to finish. */
  end_at?: number | null;
  /** Whether to tell the tenant about the visit. Defaults to `true`. */
  notify_customer?: boolean;
};
export type MaintenanceJobsScheduleResponse = MaintenanceJob;

/** Update a maintenance job */
export type MaintenanceJobsUpdateParams = {
  /** The identifier of the object. */
  id: string;
  /** The name of the job. */
  name?: string;
  /** The ID of the user responsible for the job. */
  assignee?: string | null;
  /** What the job will cost. Usually left unset until a quote is approved. */
  cost?: {
    /** The cost of the job, in the smallest currency unit. */
    amount: number;
    /** Three-letter ISO currency code, in lowercase. Must be a supported currency. */
    currency: "gbp" | "usd" | "eur" | "sek";
  } | null;
  /** A description of the work to be done. Send `null` to clear it. */
  description?: string | null;
  /** Whether the work is being done in house rather than by an external supplier. */
  in_house?: boolean;
  /** The ID of the supplier carrying out the work. */
  supplier?: string | null;
  /** Who is charged when the job is completed. Defaults to `landlord`. Tenant-billed jobs skip the landlord approval gate. */
  billed_to?: "landlord" | "tenant";
  /** IDs of files uploaded as invoices for the job. */
  invoices?: string[];
  /** The status of the job. Must be a valid move from its current status. Jobs are completed with the complete action, not by setting `completed` here. */
  status?: "draft" | "quoting" | "approved" | "scheduled" | "in_progress" | "completed" | "canceled";
};
export type MaintenanceJobsUpdateResponse = MaintenanceJob;

/** Withdraw a landlord approval request for a maintenance job */
export type MaintenanceJobsWithdrawLandlordApprovalParams = {
  /** The identifier of the object. */
  id: string;
  /** Why the request is being withdrawn, for example that the work was rescoped. */
  note?: string | null;
};
export type MaintenanceJobsWithdrawLandlordApprovalResponse = MaintenanceJob;

/** Send a maintenance message */
export type MaintenanceMessagesCreateParams = {
  /** The ID of the maintenance issue to send the message on. */
  issue: string;
  /** The text content of the message. */
  text: string;
};
export type MaintenanceMessagesCreateResponse = MaintenanceMessage;

/** List maintenance messages */
export type MaintenanceMessagesListParams = {
  /** A limit on the number of objects to be returned, between 1 and 50. Defaults to 20. */
  limit?: number;
  /** The page of results to return, starting at 0. The API skips `offset * limit` objects. Use `has_more` on the response to know when to stop. */
  offset?: number;
  /** Specifies which fields in the response should be expanded. */
  expand?: string[];
  /** Fields to include that the object leaves out unless asked for, such as `applicants` on an application. */
  include?: string[];
};
export type MaintenanceMessagesListResponse = {
  /** Total number of items in the list. */
  count: number;
  /** Whether more items are available. */
  has_more: boolean;
  object: "list";
  data: MaintenanceMessage[];
};

/** Retrieve a maintenance message */
export type MaintenanceMessagesRetrieveParams = {
  /** The identifier of the object. */
  id: string;
  /** Specifies which fields in the response should be expanded. */
  expand?: string[];
  /** Fields to include that the object leaves out unless asked for, such as `applicants` on an application. */
  include?: string[];
};
export type MaintenanceMessagesRetrieveResponse = MaintenanceMessage | DeletedObject;

/** Approve a maintenance quote */
export type MaintenanceQuotesApproveParams = {
  /** The identifier of the object. */
  id: string;
};
export type MaintenanceQuotesApproveResponse = MaintenanceQuote;

/** Create a maintenance quote */
export type MaintenanceQuotesCreateParams = {
  /** The ID of the job the quote is for. */
  job: string;
  /** The ID of the supplier the quote is from. */
  supplier: string;
  /** The quoted amount, in the smallest currency unit. Leave unset to record a quote the supplier has yet to price. */
  amount?: number | null;
  /** The currency of the quote. Defaults to the currency of the unit the work is at. */
  currency?: "gbp" | "usd" | "eur" | "sek";
  /** What the supplier is quoting for. Send `null` to clear it. */
  description?: string | null;
  /** The time after which the quoted price no longer stands. */
  expires_at?: number | null;
  /** IDs of files to attach to the quote. */
  files?: string[];
  /** Whether to email the supplier asking them to price the work. Defaults to `false`. */
  request?: boolean;
};
export type MaintenanceQuotesCreateResponse = MaintenanceQuote;

/** Delete a maintenance quote */
export type MaintenanceQuotesDeleteParams = {
  /** The identifier of the object. */
  id: string;
};
export type MaintenanceQuotesDeleteResponse = DeletedObject;

/** List all maintenance quotes */
export type MaintenanceQuotesListParams = {
  /** A limit on the number of objects to be returned, between 1 and 50. Defaults to 20. */
  limit?: number;
  /** The page of results to return, starting at 0. The API skips `offset * limit` objects. Use `has_more` on the response to know when to stop. */
  offset?: number;
  /** Specifies which fields in the response should be expanded. */
  expand?: string[];
  /** Fields to include that the object leaves out unless asked for, such as `applicants` on an application. */
  include?: string[];
};
export type MaintenanceQuotesListResponse = {
  /** Total number of items in the list. */
  count: number;
  /** Whether more items are available. */
  has_more: boolean;
  object: "list";
  data: MaintenanceQuote[];
};

/** Reject a maintenance quote */
export type MaintenanceQuotesRejectParams = {
  /** The identifier of the object. */
  id: string;
  /** Why the quote is being rejected. */
  reason?: string | null;
};
export type MaintenanceQuotesRejectResponse = MaintenanceQuote;

/** Request a maintenance quote */
export type MaintenanceQuotesRequestParams = {
  /** The identifier of the object. */
  id: string;
};
export type MaintenanceQuotesRequestResponse = MaintenanceQuote;

/** Retrieve a maintenance quote */
export type MaintenanceQuotesRetrieveParams = {
  /** The identifier of the object. */
  id: string;
  /** Specifies which fields in the response should be expanded. */
  expand?: string[];
  /** Fields to include that the object leaves out unless asked for, such as `applicants` on an application. */
  include?: string[];
};
export type MaintenanceQuotesRetrieveResponse = MaintenanceQuote | DeletedObject;

/** Update a maintenance quote */
export type MaintenanceQuotesUpdateParams = {
  /** The identifier of the object. */
  id: string;
  /** The quoted amount, in the smallest currency unit. Leave unset to record a quote the supplier has yet to price. */
  amount?: number | null;
  /** The currency of the quote. Defaults to the currency of the unit the work is at. */
  currency?: "gbp" | "usd" | "eur" | "sek";
  /** What the supplier is quoting for. Send `null` to clear it. */
  description?: string | null;
  /** The time after which the quoted price no longer stands. */
  expires_at?: number | null;
  /** IDs of files to attach to the quote. */
  files?: string[];
};
export type MaintenanceQuotesUpdateResponse = MaintenanceQuote;

/** Triage a maintenance issue */
export type MaintenanceTriageCreateParams = {
  /** The customer description of the issue to triage. */
  description: string;
  /** The category the customer picked, used as a hint. */
  issue_category?: "air_conditioning" | "appliance" | "electricity" | "exterior" | "heating_system" | "housekeeping" | "housing" | "locksmith" | "other" | "painting" | "pest_control" | "plumbing";
};
export type MaintenanceTriageCreateResponse = {
  /** Whether the description is about a property maintenance issue at all. */
  relevant: boolean;
  /** Whether this reads as an emergency — a gas leak, a fire risk, a flood, no water, or no heating in cold weather. An emergency is never self-resolvable. */
  emergency: boolean;
  /** A short, specific title for the issue, suitable for a list of work. No trailing period. */
  name: string;
  /** The category the description best fits. */
  issue_category: "air_conditioning" | "appliance" | "electricity" | "exterior" | "heating_system" | "housekeeping" | "housing" | "locksmith" | "other" | "painting" | "pest_control" | "plumbing";
  /** A suggested priority from 0 to 3, where 0 is low, 1 is medium, 2 is high and 3 is urgent. */
  priority: number;
  /** Safe, practical steps the customer can try themselves, most likely to help first. Empty when nothing can safely be attempted. */
  suggestions: {
    /** A short label for the suggestion, no more than a few words. */
    title: string;
    /** What to do, in plain language, addressed to the customer. */
    detail: string;
  }[];
  object: "maintenance.triage";
  /** The completion session recording the exchange. Pass it back as `triage.portal_completion_session` when creating the issue so the team can see what was suggested. */
  session: string | null;
};

/** Create an owner balance transaction */
export type OwnerBalanceTransactionsCreateParams = {
  /** The amount of the owner balance transaction, in the smallest currency unit. */
  amount: number;
  /** The date the transaction becomes available in the owner balance. */
  available_on?: number | null;
  /** Three-letter ISO currency code, in lowercase. Must be a supported currency. */
  currency: "gbp" | "usd" | "eur" | "sek";
  /** An arbitrary string attached to the object. Often useful for displaying to users. */
  description: string;
  /** Set of key-value pairs that you can attach to an object. This can be useful for storing additional information about the object in a structured format. */
  metadata?: Record<string, string> | null;
  /** The ID of the owner the transaction is for. */
  owner: string;
  /** The ID of the unit the transaction is associated with. */
  unit?: string | null;
};
export type OwnerBalanceTransactionsCreateResponse = OwnerBalanceTransaction;

/** List all owner balance transactions */
export type OwnerBalanceTransactionsListParams = {
  /** A limit on the number of objects to be returned, between 1 and 50. Defaults to 20. */
  limit?: number;
  /** The page of results to return, starting at 0. The API skips `offset * limit` objects. Use `has_more` on the response to know when to stop. */
  offset?: number;
  /** Specifies which fields in the response should be expanded. */
  expand?: string[];
  /** Fields to include that the object leaves out unless asked for, such as `applicants` on an application. */
  include?: string[];
};
export type OwnerBalanceTransactionsListResponse = {
  /** Total number of items in the list. */
  count: number;
  /** Whether more items are available. */
  has_more: boolean;
  object: "list";
  data: OwnerBalanceTransaction[];
};

/** Retrieve an owner balance transaction */
export type OwnerBalanceTransactionsRetrieveParams = {
  /** The identifier of the object. */
  id: string;
  /** Specifies which fields in the response should be expanded. */
  expand?: string[];
  /** Fields to include that the object leaves out unless asked for, such as `applicants` on an application. */
  include?: string[];
};
export type OwnerBalanceTransactionsRetrieveResponse = OwnerBalanceTransaction | DeletedObject;

/** Update an owner balance transaction */
export type OwnerBalanceTransactionsUpdateParams = {
  /** The identifier of the object. */
  id: string;
  /** The date the transaction becomes available in the owner balance. */
  available_on?: number | null;
  /** Set of key-value pairs that you can attach to an object. This can be useful for storing additional information about the object in a structured format. */
  metadata?: Record<string, string> | null;
  /** Whether this transaction is visible in the owner portal. */
  visible_to_owner?: boolean;
};
export type OwnerBalanceTransactionsUpdateResponse = OwnerBalanceTransaction;

/** List all owner payments */
export type OwnerPaymentsListParams = {
  /** A limit on the number of objects to be returned, between 1 and 50. Defaults to 20. */
  limit?: number;
  /** The page of results to return, starting at 0. The API skips `offset * limit` objects. Use `has_more` on the response to know when to stop. */
  offset?: number;
  /** Specifies which fields in the response should be expanded. */
  expand?: string[];
  /** Fields to include that the object leaves out unless asked for, such as `applicants` on an application. */
  include?: string[];
};
export type OwnerPaymentsListResponse = {
  /** Total number of items in the list. */
  count: number;
  /** Whether more items are available. */
  has_more: boolean;
  object: "list";
  data: OwnerPayment[];
};

/** Retrieve an owner payment */
export type OwnerPaymentsRetrieveParams = {
  /** The identifier of the object. */
  id: string;
  /** Specifies which fields in the response should be expanded. */
  expand?: string[];
  /** Fields to include that the object leaves out unless asked for, such as `applicants` on an application. */
  include?: string[];
};
export type OwnerPaymentsRetrieveResponse = OwnerPayment | DeletedObject;

/** Update an owner payment */
export type OwnerPaymentsUpdateParams = {
  /** The identifier of the object. */
  id: string;
  /** An arbitrary string attached to the object. Often useful for displaying to users. */
  description?: string;
  /** Set of key-value pairs that you can attach to an object. This can be useful for storing additional information about the object in a structured format. */
  metadata?: Record<string, string> | null;
  /** The period the payment covers. */
  period?: {
    /** The end of the period the payment covers. */
    end?: number;
    /** The start of the period the payment covers. */
    start?: number;
  };
};
export type OwnerPaymentsUpdateResponse = OwnerPayment;

/** Approve an owner payout */
export type OwnerPayoutsApproveParams = {
  /** The identifier of the object. */
  id: string;
  /** An arbitrary string attached to the object. Often useful for displaying to users. */
  description?: string;
  /** Set of key-value pairs that you can attach to an object. This can be useful for storing additional information about the object in a structured format. */
  metadata?: Record<string, string> | null;
  /** The method used to issue this payout. */
  method?: "automatic" | "manual";
  /** The period this payout covers. */
  period?: {
    /** The end of the period the payout covers. */
    end: number;
    /** The start of the period the payout covers. */
    start: number;
  };
  /** The statement descriptor that will appear on the recipient bank statement. */
  statement_descriptor?: string;
  /** Whether to send an email notification to the owner when the payout is approved. */
  send_email?: boolean;
};
export type OwnerPayoutsApproveResponse = OwnerPayout;

/** Cancel an owner payout */
export type OwnerPayoutsCancelParams = {
  /** The identifier of the object. */
  id: string;
};
export type OwnerPayoutsCancelResponse = OwnerPayout;

/** Create an owner payout */
export type OwnerPayoutsCreateParams = {
  /** An arbitrary string attached to the object. Often useful for displaying to users. */
  description?: string;
  /** Set of key-value pairs that you can attach to an object. This can be useful for storing additional information about the object in a structured format. */
  metadata?: Record<string, string> | null;
  /** The method used to issue this payout. */
  method?: "automatic" | "manual";
  /** The period this payout covers. */
  period?: {
    /** The end of the period the payout covers. */
    end: number;
    /** The start of the period the payout covers. */
    start: number;
  };
  /** The statement descriptor that will appear on the recipient bank statement. */
  statement_descriptor?: string;
  /** Whether to send an email notification to the owner when the payout is approved. */
  send_email?: boolean;
  /** Additional options that control how the payout is computed. */
  options?: {
    /** Whether to limit the payout to transactions belonging to the specified unit. */
    apply_unit_restriction?: boolean;
  };
  /** The ID of the owner the payout is for. */
  owner: string;
  /** The ID of the unit the payout is associated with. */
  unit?: string;
};
export type OwnerPayoutsCreateResponse = OwnerPayout;

/** List all owner payouts */
export type OwnerPayoutsListParams = {
  /** A limit on the number of objects to be returned, between 1 and 50. Defaults to 20. */
  limit?: number;
  /** The page of results to return, starting at 0. The API skips `offset * limit` objects. Use `has_more` on the response to know when to stop. */
  offset?: number;
  /** Specifies which fields in the response should be expanded. */
  expand?: string[];
  /** Fields to include that the object leaves out unless asked for, such as `applicants` on an application. */
  include?: string[];
};
export type OwnerPayoutsListResponse = {
  /** Total number of items in the list. */
  count: number;
  /** Whether more items are available. */
  has_more: boolean;
  object: "list";
  data: OwnerPayout[];
};

/** Mark an owner payout as failed */
export type OwnerPayoutsMarkFailedParams = {
  /** The identifier of the object. */
  id: string;
  /** Error code explaining the reason for payout failure. */
  failure_code?: "no_account";
  /** Message to user further explaining the reason for payout failure. */
  failure_message?: string;
};
export type OwnerPayoutsMarkFailedResponse = OwnerPayout;

/** Mark an owner payout as paid */
export type OwnerPayoutsMarkPaidParams = {
  /** The identifier of the object. */
  id: string;
  /** The time at which the payout was paid. */
  paid_at?: number;
  /** Whether to send the owner a payout receipt. */
  send_receipt?: boolean;
};
export type OwnerPayoutsMarkPaidResponse = OwnerPayout;

/** Pay an owner payout */
export type OwnerPayoutsPayParams = {
  /** The identifier of the object. */
  id: string;
};
export type OwnerPayoutsPayResponse = OwnerPayout;

/** Preview an owner payout */
export type OwnerPayoutsPreviewParams = {
  /** An arbitrary string attached to the object. Often useful for displaying to users. */
  description?: string;
  /** Set of key-value pairs that you can attach to an object. This can be useful for storing additional information about the object in a structured format. */
  metadata?: Record<string, string> | null;
  /** The method used to issue this payout. */
  method?: "automatic" | "manual";
  /** The period this payout covers. */
  period?: {
    /** The end of the period the payout covers. */
    end: number;
    /** The start of the period the payout covers. */
    start: number;
  };
  /** The statement descriptor that will appear on the recipient bank statement. */
  statement_descriptor?: string;
  /** Whether to send an email notification to the owner when the payout is approved. */
  send_email?: boolean;
  /** Additional options that control how the payout is computed. */
  options?: {
    /** Whether to limit the payout to transactions belonging to the specified unit. */
    apply_unit_restriction?: boolean;
  };
  /** The ID of the owner the payout is for. */
  owner: string;
  /** The ID of the unit the payout is associated with. */
  unit?: string;
};
export type OwnerPayoutsPreviewResponse = OwnerPayout;

/** Preview an owner payout approval */
export type OwnerPayoutsPreviewApproveParams = {
  /** The identifier of the object. */
  id: string;
  /** An arbitrary string attached to the object. Often useful for displaying to users. */
  description?: string;
  /** Set of key-value pairs that you can attach to an object. This can be useful for storing additional information about the object in a structured format. */
  metadata?: Record<string, string> | null;
  /** The method used to issue this payout. */
  method?: "automatic" | "manual";
  /** The period this payout covers. */
  period?: {
    /** The end of the period the payout covers. */
    end: number;
    /** The start of the period the payout covers. */
    start: number;
  };
  /** The statement descriptor that will appear on the recipient bank statement. */
  statement_descriptor?: string;
  /** Whether to send an email notification to the owner when the payout is approved. */
  send_email?: boolean;
};
export type OwnerPayoutsPreviewApproveResponse = OwnerPayout;

/** Retrieve an owner payout */
export type OwnerPayoutsRetrieveParams = {
  /** The identifier of the object. */
  id: string;
  /** Specifies which fields in the response should be expanded. */
  expand?: string[];
  /** Fields to include that the object leaves out unless asked for, such as `applicants` on an application. */
  include?: string[];
};
export type OwnerPayoutsRetrieveResponse = OwnerPayout | DeletedObject;

/** Send an owner payout receipt */
export type OwnerPayoutsSendReceiptParams = {
  /** The identifier of the object. */
  id: string;
};
export type OwnerPayoutsSendReceiptResponse = OwnerPayout;

/** Create an owner */
export type OwnersCreateParams = {
  /** Whether the owner has been archived. */
  archived?: boolean;
  /** The identifier of the user the owner is assigned to. */
  assignee?: string | null;
  /** Bank account information to attach to the owner. */
  bank_account?: Record<string, unknown> | null;
  /** The legal type of the owner. */
  business_type?: "individual" | "company";
  /** Information about the company. Required when `business_type` is `company`. */
  company?: {
    /** The company's registered address. */
    address?: {
      line1?: string;
      line2?: string;
      city?: string;
      /** Two-letter ISO 3166-1 alpha-2 country code. */
      country: string;
      postal_code?: string;
      state?: string | null;
    };
    /** The contact email for the company. */
    email?: string | null;
    /** Legal name of the company. */
    name?: string | null;
    /** Contact phone number for the company. */
    phone?: string | null;
    /** The company's tax identification number. */
    tax_id?: string | null;
    /** The company's VAT identification number. */
    vat_id?: string | null;
  };
  /** The name to show for the owner in the Dashboard instead of `name`. Pass an empty string to clear it. */
  display_name?: string | null;
  /** The owner's contact email address. */
  email?: string;
  /** Information about the individual. Required when `business_type` is `individual`. */
  individual?: {
    /** The individual's home address. */
    address?: {
      line1?: string;
      line2?: string;
      city?: string;
      /** Two-letter ISO 3166-1 alpha-2 country code. */
      country: string;
      postal_code?: string;
      state?: string | null;
    };
    /** The individual's date of birth. */
    dob?: {
      day: number | null;
      month: number | null;
      year: number | null;
    };
    /** The individual's email address. */
    email?: string;
    /** The individual's first name. */
    first_name?: string | null;
    /** The individual's last name. */
    last_name?: string | null;
    /** Set of key-value pairs that you can attach to an object. This can be useful for storing additional information about the object in a structured format. */
    metadata?: Record<string, string> | null;
    /** The individual's phone number. */
    phone?: string | null;
    /** The person's relationship to the company. */
    relationship?: {
      /** Whether the person is a director of the company. */
      director?: boolean;
      /** Whether the person is an executive of the company. */
      executive?: boolean;
      /** Whether the person is an owner of the company. */
      owner?: boolean;
      /** The percentage of the company that the person owns. */
      percent_ownership?: number;
      /** Whether the person is the legal representative of the company. */
      representative?: boolean;
      /** The person's title within the company. */
      title?: string | null;
    };
    /** The person's title within the company. */
    title?: string | null;
  };
  /** Labels applied to the owner for organizational purposes. */
  labels?: string[] | null;
  /** Set of key-value pairs that you can attach to an object. This can be useful for storing additional information about the object in a structured format. */
  metadata?: Record<string, string> | null;
  /** The sequence number to use for the next statement. */
  next_statement_sequence?: number;
  /** Non-resident tax details, if applicable. */
  non_resident_tax_details?: {
    /** The non-resident tax certificate identifier. */
    certificate?: string | null;
    /** The date the non-resident tax certificate was issued. */
    certificate_date?: number | null;
    /** Two-letter ISO code representing the country of tax residency. */
    country?: string;
  };
  /** The owner's contact phone number. */
  phone?: string | null;
  /** Configurable settings for the owner. */
  settings?: {
    /** Settings related to account collections. */
    account_collections?: {
      /** The platform fee applied to account collections, in the smallest currency unit. */
      platform_fee?: number;
    };
    /** Maintenance-related settings. */
    maintenance?: {
      /** Maintenance issue categories supported for this owner. */
      issue_categories?: string[];
      /** Preferred maintenance issue categories for this owner. */
      issue_preferred_categories?: string[];
    };
    /** Settings controlling payout receipt emails. */
    payout_receipts?: {
      /** Additional email addresses to CC on payout receipt emails. */
      email_cc?: string[];
      /** The email address that payout receipts are sent to. */
      email_to?: string | null;
      /** The descriptor to display on payout receipt emails. */
      statement_descriptor?: string | null;
      /** Whether to send payout receipt emails. */
      send_email?: boolean;
    };
    /** The payout schedule for the owner. */
    payout_schedule?: {
      /** How often payouts are sent to the owner. */
      interval?: "daily" | "weekly" | "manual" | "monthly" | "quarterly" | "yearly";
      /** The day of the month payouts are sent when `interval` is `monthly`. */
      monthly_anchor?: number;
      /** The day of the week payouts are sent when `interval` is `weekly`. */
      weekly_anchor?: number;
    };
    /** Payout-specific settings. */
    payouts?: {
      /** Whether automatic payouts apply the unit filter. When `false`, a unit whose charges exceed its income is still included, and the payout is the net across all units. Defaults to `true`. */
      apply_unit_restriction?: boolean;
      /** Whether payouts are automatically approved. */
      automatic_approval?: boolean;
      /** Whether instant payouts are enabled. */
      instant_payouts?: boolean;
      /** Whether negative payouts are permitted. */
      negative_payouts?: boolean;
      /** How transactions are grouped on a payout. */
      transaction_grouping?: "all" | "per_unit";
    };
  };
  /** The prefix used on statements generated for this owner. */
  statement_prefix?: string;
  /** Two-letter ISO code representing the owner's tax residency country. */
  tax_residency?: string | null;
  /** Deprecated. Use `display_name` instead; this is ignored when `display_name` is also passed. */
  trading_as_name?: string | null;
  /** The type of the owner. */
  type?: "landlord" | "leaseholder" | "platform" | "supplier";
  /** The workspace the owner belongs to. */
  workspace?: string;
};
export type OwnersCreateResponse = Owner;

/** Delete an owner */
export type OwnersDeleteParams = {
  /** The identifier of the object. */
  id: string;
};
export type OwnersDeleteResponse = DeletedObject;

/** Invite a supplier to the portal */
export type OwnersInviteParams = {
  /** The identifier of the object. */
  id: string;
};
export type OwnersInviteResponse = Owner;

/** List all owners */
export type OwnersListParams = {
  /** A limit on the number of objects to be returned, between 1 and 50. Defaults to 20. */
  limit?: number;
  /** The page of results to return, starting at 0. The API skips `offset * limit` objects. Use `has_more` on the response to know when to stop. */
  offset?: number;
  /** Specifies which fields in the response should be expanded. */
  expand?: string[];
  /** Fields to include that the object leaves out unless asked for, such as `applicants` on an application. */
  include?: string[];
};
export type OwnersListResponse = {
  /** Total number of items in the list. */
  count: number;
  /** Whether more items are available. */
  has_more: boolean;
  object: "list";
  data: Owner[];
};

/** Create an onboarding session */
export type OwnersOnboardingCreateParams = {
  /** The identifier of the object. */
  id: string;
  /** Configuration options that control the onboarding flow. */
  options?: {
    /** Whether identity verification is required during onboarding. */
    require_identity_verification?: boolean;
  };
  /** The URL to redirect to after the onboarding flow completes. */
  return_url?: string;
  /** Whether to send the onboarding link to the owner via email. */
  send_email?: boolean;
  /** The type of the onboarding session. */
  type: "unit_owner_onboarding" | "owner_onboarding";
  /** The ID of the unit owner being onboarded, if applicable. */
  unit_owner?: string;
};
export type OwnersOnboardingCreateResponse = {
  /** Unique identifier for the object. */
  id: string;
  /** Time at which the object was created. Measured in seconds since the Unix epoch. */
  created: number;
  /** The account that the object belongs to. Only returned if the request is made with a valid Yorlet-Context header. */
  account?: string;
  /** Only returned if the object has been deleted. */
  deleted?: boolean;
  object: "onboarding_session";
  /** The time at which the onboarding session expires. */
  expires_at: number | null;
  /** Configuration options that control the onboarding flow. */
  options: {
    /** Whether identity verification is required during onboarding. */
    require_identity_verification?: boolean;
  };
  /** The owner being onboarded. */
  owner: string | Record<string, unknown>;
  /** The URL to redirect to after the onboarding flow completes. */
  return_url: string | null;
  /** Whether to send the onboarding link to the owner via email. */
  send_email?: boolean;
  /** The type of the onboarding session. */
  type: "unit_owner_onboarding" | "owner_onboarding";
  /** The unit associated with the onboarding session, if any. */
  unit: string | Record<string, unknown> | null;
  /** The unit owner being onboarded, if applicable. */
  unit_owner: string | Record<string, unknown> | null;
  /** The hosted URL of the onboarding session. */
  url?: string | null;
};

/** Create a person */
export type OwnersPersonsCreateParams = {
  /** The identifier of the object. */
  id: string;
  /** The individual's home address. */
  address?: {
    line1?: string;
    line2?: string;
    city?: string;
    /** Two-letter ISO 3166-1 alpha-2 country code. */
    country: string;
    postal_code?: string;
    state?: string | null;
  };
  /** The individual's date of birth. */
  dob?: {
    day: number | null;
    month: number | null;
    year: number | null;
  };
  /** The individual's email address. */
  email?: string;
  /** The individual's first name. */
  first_name?: string | null;
  /** The individual's last name. */
  last_name?: string | null;
  /** Set of key-value pairs that you can attach to an object. This can be useful for storing additional information about the object in a structured format. */
  metadata?: Record<string, string> | null;
  /** The individual's phone number. */
  phone?: string | null;
  /** The person's relationship to the company. */
  relationship?: {
    /** Whether the person is a director of the company. */
    director?: boolean;
    /** Whether the person is an executive of the company. */
    executive?: boolean;
    /** Whether the person is an owner of the company. */
    owner?: boolean;
    /** The percentage of the company that the person owns. */
    percent_ownership?: number;
    /** Whether the person is the legal representative of the company. */
    representative?: boolean;
    /** The person's title within the company. */
    title?: string | null;
  };
  /** The person's title within the company. */
  title?: string | null;
};
export type OwnersPersonsCreateResponse = OwnerPerson;

/** Delete a person */
export type OwnersPersonsDeleteParams = {
  /** The identifier of the object. */
  id: string;
  /** The identifier of the person. */
  personId: string;
};
export type OwnersPersonsDeleteResponse = DeletedObject;

/** List all persons */
export type OwnersPersonsListParams = {
  /** The identifier of the object. */
  id: string;
  /** A limit on the number of objects to be returned, between 1 and 50. Defaults to 20. */
  limit?: number;
  /** The page of results to return, starting at 0. The API skips `offset * limit` objects. Use `has_more` on the response to know when to stop. */
  offset?: number;
  /** Specifies which fields in the response should be expanded. */
  expand?: string[];
  /** Fields to include that the object leaves out unless asked for, such as `applicants` on an application. */
  include?: string[];
};
export type OwnersPersonsListResponse = {
  /** Total number of items in the list. */
  count: number;
  /** Whether more items are available. */
  has_more: boolean;
  object: "list";
  data: OwnerPerson[];
};

/** Retrieve a person */
export type OwnersPersonsRetrieveParams = {
  /** The identifier of the object. */
  id: string;
  /** The identifier of the person. */
  personId: string;
  /** Specifies which fields in the response should be expanded. */
  expand?: string[];
  /** Fields to include that the object leaves out unless asked for, such as `applicants` on an application. */
  include?: string[];
};
export type OwnersPersonsRetrieveResponse = OwnerPerson | DeletedObject;

/** Update a person */
export type OwnersPersonsUpdateParams = {
  /** The identifier of the object. */
  id: string;
  /** The identifier of the person. */
  personId: string;
  /** The individual's home address. */
  address?: {
    line1?: string;
    line2?: string;
    city?: string;
    /** Two-letter ISO 3166-1 alpha-2 country code. */
    country: string;
    postal_code?: string;
    state?: string | null;
  };
  /** The individual's date of birth. */
  dob?: {
    day: number | null;
    month: number | null;
    year: number | null;
  };
  /** The individual's email address. */
  email?: string;
  /** The individual's first name. */
  first_name?: string | null;
  /** The individual's last name. */
  last_name?: string | null;
  /** Set of key-value pairs that you can attach to an object. This can be useful for storing additional information about the object in a structured format. */
  metadata?: Record<string, string> | null;
  /** The individual's phone number. */
  phone?: string | null;
  /** The person's relationship to the company. */
  relationship?: {
    /** Whether the person is a director of the company. */
    director?: boolean;
    /** Whether the person is an executive of the company. */
    executive?: boolean;
    /** Whether the person is an owner of the company. */
    owner?: boolean;
    /** The percentage of the company that the person owns. */
    percent_ownership?: number;
    /** Whether the person is the legal representative of the company. */
    representative?: boolean;
    /** The person's title within the company. */
    title?: string | null;
  };
  /** The person's title within the company. */
  title?: string | null;
};
export type OwnersPersonsUpdateResponse = OwnerPerson;

/** Retrieve an owner */
export type OwnersRetrieveParams = {
  /** The identifier of the object. */
  id: string;
  /** Specifies which fields in the response should be expanded. */
  expand?: string[];
  /** Fields to include that the object leaves out unless asked for, such as `applicants` on an application. */
  include?: string[];
};
export type OwnersRetrieveResponse = Owner | DeletedObject;

/** Update an owner */
export type OwnersUpdateParams = {
  /** The identifier of the object. */
  id: string;
  /** Whether the owner has been archived. */
  archived?: boolean;
  /** The identifier of the user the owner is assigned to. */
  assignee?: string | null;
  /** Bank account information to attach to the owner. */
  bank_account?: Record<string, unknown> | null;
  /** The legal type of the owner. */
  business_type?: "individual" | "company";
  /** Information about the company. Required when `business_type` is `company`. */
  company?: {
    /** The company's registered address. */
    address?: {
      line1?: string;
      line2?: string;
      city?: string;
      /** Two-letter ISO 3166-1 alpha-2 country code. */
      country: string;
      postal_code?: string;
      state?: string | null;
    };
    /** The contact email for the company. */
    email?: string | null;
    /** Legal name of the company. */
    name?: string | null;
    /** Contact phone number for the company. */
    phone?: string | null;
    /** The company's tax identification number. */
    tax_id?: string | null;
    /** The company's VAT identification number. */
    vat_id?: string | null;
  };
  /** The name to show for the owner in the Dashboard instead of `name`. Pass an empty string to clear it. */
  display_name?: string | null;
  /** The owner's contact email address. */
  email?: string;
  /** Information about the individual. Required when `business_type` is `individual`. */
  individual?: {
    /** The individual's home address. */
    address?: {
      line1?: string;
      line2?: string;
      city?: string;
      /** Two-letter ISO 3166-1 alpha-2 country code. */
      country: string;
      postal_code?: string;
      state?: string | null;
    };
    /** The individual's date of birth. */
    dob?: {
      day: number | null;
      month: number | null;
      year: number | null;
    };
    /** The individual's email address. */
    email?: string;
    /** The individual's first name. */
    first_name?: string | null;
    /** The individual's last name. */
    last_name?: string | null;
    /** Set of key-value pairs that you can attach to an object. This can be useful for storing additional information about the object in a structured format. */
    metadata?: Record<string, string> | null;
    /** The individual's phone number. */
    phone?: string | null;
    /** The person's relationship to the company. */
    relationship?: {
      /** Whether the person is a director of the company. */
      director?: boolean;
      /** Whether the person is an executive of the company. */
      executive?: boolean;
      /** Whether the person is an owner of the company. */
      owner?: boolean;
      /** The percentage of the company that the person owns. */
      percent_ownership?: number;
      /** Whether the person is the legal representative of the company. */
      representative?: boolean;
      /** The person's title within the company. */
      title?: string | null;
    };
    /** The person's title within the company. */
    title?: string | null;
  };
  /** Labels applied to the owner for organizational purposes. */
  labels?: string[] | null;
  /** Set of key-value pairs that you can attach to an object. This can be useful for storing additional information about the object in a structured format. */
  metadata?: Record<string, string> | null;
  /** The sequence number to use for the next statement. */
  next_statement_sequence?: number;
  /** Non-resident tax details, if applicable. */
  non_resident_tax_details?: {
    /** The non-resident tax certificate identifier. */
    certificate?: string | null;
    /** The date the non-resident tax certificate was issued. */
    certificate_date?: number | null;
    /** Two-letter ISO code representing the country of tax residency. */
    country?: string;
  };
  /** The owner's contact phone number. */
  phone?: string | null;
  /** Configurable settings for the owner. */
  settings?: {
    /** Settings related to account collections. */
    account_collections?: {
      /** The platform fee applied to account collections, in the smallest currency unit. */
      platform_fee?: number;
    };
    /** Maintenance-related settings. */
    maintenance?: {
      /** Maintenance issue categories supported for this owner. */
      issue_categories?: string[];
      /** Preferred maintenance issue categories for this owner. */
      issue_preferred_categories?: string[];
    };
    /** Settings controlling payout receipt emails. */
    payout_receipts?: {
      /** Additional email addresses to CC on payout receipt emails. */
      email_cc?: string[];
      /** The email address that payout receipts are sent to. */
      email_to?: string | null;
      /** The descriptor to display on payout receipt emails. */
      statement_descriptor?: string | null;
      /** Whether to send payout receipt emails. */
      send_email?: boolean;
    };
    /** The payout schedule for the owner. */
    payout_schedule?: {
      /** How often payouts are sent to the owner. */
      interval?: "daily" | "weekly" | "manual" | "monthly" | "quarterly" | "yearly";
      /** The day of the month payouts are sent when `interval` is `monthly`. */
      monthly_anchor?: number;
      /** The day of the week payouts are sent when `interval` is `weekly`. */
      weekly_anchor?: number;
    };
    /** Payout-specific settings. */
    payouts?: {
      /** Whether automatic payouts apply the unit filter. When `false`, a unit whose charges exceed its income is still included, and the payout is the net across all units. Defaults to `true`. */
      apply_unit_restriction?: boolean;
      /** Whether payouts are automatically approved. */
      automatic_approval?: boolean;
      /** Whether instant payouts are enabled. */
      instant_payouts?: boolean;
      /** Whether negative payouts are permitted. */
      negative_payouts?: boolean;
      /** How transactions are grouped on a payout. */
      transaction_grouping?: "all" | "per_unit";
    };
  };
  /** The prefix used on statements generated for this owner. */
  statement_prefix?: string;
  /** Two-letter ISO code representing the owner's tax residency country. */
  tax_residency?: string | null;
  /** Deprecated. Use `display_name` instead; this is ignored when `display_name` is also passed. */
  trading_as_name?: string | null;
};
export type OwnersUpdateResponse = Owner;

/** Create a payment initiation */
export type PaymentInitiationsCreateParams = ({
  /** The amount of the payment initiation in the smallest currency unit. */
  amount: number;
  /** Three-letter ISO currency code, in lowercase. */
  currency: "gbp" | "sek";
  /** Set of key-value pairs that you can attach to an object. This can be useful for storing additional information about the object in a structured format. */
  metadata?: Record<string, string> | null;
  /** A reference for the payment initiation. Alphanumeric, up to 18 characters. */
  reference?: string;
  type: "inbound_payment";
  inbound_payment: {
    type: "customer";
    /** The customer ID for this inbound payment */
    customer: string;
  };
} | {
  /** The amount of the payment initiation in the smallest currency unit. */
  amount: number;
  /** Three-letter ISO currency code, in lowercase. */
  currency: "gbp" | "sek";
  /** Set of key-value pairs that you can attach to an object. This can be useful for storing additional information about the object in a structured format. */
  metadata?: Record<string, string> | null;
  /** A reference for the payment initiation. Alphanumeric, up to 18 characters. */
  reference?: string;
  type: "outbound_payment";
  outbound_payment: {
    type: "owner_payout";
    /** The owner payout ID for this outbound payment */
    owner_payout: string;
  };
});
export type PaymentInitiationsCreateResponse = PaymentInitiation;

/** List all payment initiations */
export type PaymentInitiationsListParams = {
  /** A limit on the number of objects to be returned, between 1 and 50. Defaults to 20. */
  limit?: number;
  /** The page of results to return, starting at 0. The API skips `offset * limit` objects. Use `has_more` on the response to know when to stop. */
  offset?: number;
  /** Specifies which fields in the response should be expanded. */
  expand?: string[];
  /** Fields to include that the object leaves out unless asked for, such as `applicants` on an application. */
  include?: string[];
};
export type PaymentInitiationsListResponse = {
  /** Total number of items in the list. */
  count: number;
  /** Whether more items are available. */
  has_more: boolean;
  object: "list";
  data: PaymentInitiation[];
};

/** Retrieves a payment initiation */
export type PaymentInitiationsRetrieveParams = {
  /** The identifier of the object. */
  id: string;
  /** Specifies which fields in the response should be expanded. */
  expand?: string[];
  /** Fields to include that the object leaves out unless asked for, such as `applicants` on an application. */
  include?: string[];
};
export type PaymentInitiationsRetrieveResponse = PaymentInitiation;

/** Create a payment initiation token */
export type PaymentInitiationsTokenParams = {
  /** The identifier of the object. */
  id: string;
  /** The brand name to display to the user during payment initiation. */
  brand_name?: string;
};
export type PaymentInitiationsTokenResponse = {
  /** Time at which the object was created. Measured in seconds since the Unix epoch. */
  created: number;
  /** The account that the object belongs to. Only returned if the request is made with a valid Yorlet-Context header. */
  account?: string;
  /** Only returned if the object has been deleted. */
  deleted?: boolean;
  object: "payment_initiation.token";
  /** The token returned by the provider for the payment initiation. */
  token: string;
  /** The type of provider that issued the token. */
  type: "plaid";
};

/** Create a payment method session */
export type PaymentMethodSessionsCreateParams = {
  /** The ID of the customer the payment method session is for. */
  customer: string;
  /** Set of key-value pairs that you can attach to an object. This can be useful for storing additional information about the object in a structured format. */
  metadata?: Record<string, string> | null;
  /** The payment method types allowed for this session. */
  payment_method_types: ("autogiro" | "bacs_debit" | "card" | "card_present" | "bank_transfer" | "direct_transfer" | "gbp_credit_transfer" | "pay_by_bank" | "sepa_debit")[];
  /** The URL to return to after the session is complete. */
  return_url?: string;
  /** Whether to send an email to the customer with a link to the payment method session. */
  send_email?: boolean;
  /** The ID of the subscription to associate the payment method with. */
  subscription?: string;
};
export type PaymentMethodSessionsCreateResponse = PaymentMethodSession;

/** Retrieve a payment method session */
export type PaymentMethodSessionsRetrieveParams = {
  /** The identifier of the object. */
  id: string;
  /** Specifies which fields in the response should be expanded. */
  expand?: string[];
  /** Fields to include that the object leaves out unless asked for, such as `applicants` on an application. */
  include?: string[];
};
export type PaymentMethodSessionsRetrieveResponse = PaymentMethodSession | DeletedObject;

/** Create a payment method */
export type PaymentMethodsCreateParams = {
  /** Bank transfer specific options for the payment method. */
  bank_transfer?: {
    /** Three-letter ISO currency code, in lowercase. Must be a supported currency. */
    currency: string;
  };
  /** The ID of the customer the payment method is for. */
  customer: string;
  /** The type of the payment method. */
  type: "alipay" | "autogiro" | "bacs_debit" | "bank_transfer" | "card_present" | "card" | "direct_transfer" | "pay_by_bank" | "sepa_debit" | "test_card" | "wechat_pay";
};
export type PaymentMethodsCreateResponse = PaymentMethod;

/** Simulate a bank transfer */
export type PaymentMethodsFundBankTransferParams = {
  /** The identifier of the object. */
  id: string;
  /** The amount to fund, in the smallest currency unit. */
  amount: number;
  /** The bank transfer reference used for reconciliation. */
  reference: string;
};
export type PaymentMethodsFundBankTransferResponse = PaymentMethod;

/** List all payment methods */
export type PaymentMethodsListParams = {
  /** A limit on the number of objects to be returned, between 1 and 50. Defaults to 20. */
  limit?: number;
  /** The page of results to return, starting at 0. The API skips `offset * limit` objects. Use `has_more` on the response to know when to stop. */
  offset?: number;
  /** Specifies which fields in the response should be expanded. */
  expand?: string[];
  /** Fields to include that the object leaves out unless asked for, such as `applicants` on an application. */
  include?: string[];
};
export type PaymentMethodsListResponse = {
  /** Total number of items in the list. */
  count: number;
  /** Whether more items are available. */
  has_more: boolean;
  object: "list";
  data: PaymentMethod[];
};

/** Retrieve a payment method */
export type PaymentMethodsRetrieveParams = {
  /** The identifier of the object. */
  id: string;
  /** Specifies which fields in the response should be expanded. */
  expand?: string[];
  /** Fields to include that the object leaves out unless asked for, such as `applicants` on an application. */
  include?: string[];
};
export type PaymentMethodsRetrieveResponse = PaymentMethod;

/** Set up a payment method */
export type PaymentMethodsSetupParams = {
  /** The consumer user link to associate with the setup session. */
  consumer_user_link?: string;
  /** The URL to redirect the user to after the setup is complete. */
  return_url?: string;
  /** Whether the resulting payment method should be limited to a single use. */
  single_use?: boolean;
  /** The type of the payment method to set up. */
  type: "autogiro" | "bacs_debit" | "bank_transfer" | "card" | "onemove" | "pay_by_bank" | "sepa_debit";
  /** Whether to use the Yorlet SDK to complete the setup. */
  use_yorlet_sdk?: boolean;
};
export type PaymentMethodsSetupResponse = PaymentMethod;

/** Accept a payment plan */
export type PaymentPlansAcceptParams = {
  /** The identifier of the object. */
  id: string;
  /** The ID of the payment method to charge installments to. */
  payment_method?: string;
};
export type PaymentPlansAcceptResponse = PaymentPlan;

/** Cancel a payment plan */
export type PaymentPlansCancelParams = {
  /** The identifier of the object. */
  id: string;
};
export type PaymentPlansCancelResponse = PaymentPlan;

/** Create a payment plan */
export type PaymentPlansCreateParams = {
  /** The number of installments to split the outstanding amount across. */
  installment_count: number;
  /** The frequency installments are collected at. */
  interval?: "week" | "month";
  /** The metadata for the plan. */
  metadata?: Record<string, string> | null;
  /** The ID of the payment method to charge installments to. */
  payment_method?: string;
  /** The ID of the recovery case the plan settles. */
  recovery_case: string;
  /** The date the first installment is collected on. Defaults to today. */
  start_date?: number;
};
export type PaymentPlansCreateResponse = PaymentPlan;

/** List all payment plans */
export type PaymentPlansListParams = {
  /** A limit on the number of objects to be returned, between 1 and 50. Defaults to 20. */
  limit?: number;
  /** The page of results to return, starting at 0. The API skips `offset * limit` objects. Use `has_more` on the response to know when to stop. */
  offset?: number;
  /** Specifies which fields in the response should be expanded. */
  expand?: string[];
  /** Fields to include that the object leaves out unless asked for, such as `applicants` on an application. */
  include?: string[];
};
export type PaymentPlansListResponse = {
  /** Total number of items in the list. */
  count: number;
  /** Whether more items are available. */
  has_more: boolean;
  object: "list";
  data: PaymentPlan[];
};

/** Retrieve a payment plan */
export type PaymentPlansRetrieveParams = {
  /** The identifier of the object. */
  id: string;
  /** Specifies which fields in the response should be expanded. */
  expand?: string[];
  /** Fields to include that the object leaves out unless asked for, such as `applicants` on an application. */
  include?: string[];
};
export type PaymentPlansRetrieveResponse = PaymentPlan | DeletedObject;

/** Approve a payment run */
export type PaymentRunsApproveParams = {
  /** The identifier of the object. */
  id: string;
};
export type PaymentRunsApproveResponse = PaymentRun;

/** Cancel a payment run */
export type PaymentRunsCancelParams = {
  /** The identifier of the object. */
  id: string;
};
export type PaymentRunsCancelResponse = PaymentRun;

/** Create a payment run */
export type PaymentRunsCreateParams = {
  /** Three-letter ISO currency code, in lowercase. Must be a supported currency. */
  currency: "gbp" | "usd" | "eur" | "sek";
  /** An arbitrary string attached to the object. Often useful for displaying to users. */
  description?: string;
  /** Set of key-value pairs that you can attach to an object. This can be useful for storing additional information about the object in a structured format. */
  metadata?: Record<string, string> | null;
  /** The method used to issue payouts in the payment run. */
  method?: "manual" | "automatic";
  /** The region of payouts to include in this payment run. */
  region?: "all" | "domestic" | "international";
  /** The type of payment run to create. */
  type: "all" | "landlord" | "supplier";
};
export type PaymentRunsCreateResponse = PaymentRun;

/** List all payment runs */
export type PaymentRunsListParams = {
  /** A limit on the number of objects to be returned, between 1 and 50. Defaults to 20. */
  limit?: number;
  /** The page of results to return, starting at 0. The API skips `offset * limit` objects. Use `has_more` on the response to know when to stop. */
  offset?: number;
  /** Specifies which fields in the response should be expanded. */
  expand?: string[];
  /** Fields to include that the object leaves out unless asked for, such as `applicants` on an application. */
  include?: string[];
};
export type PaymentRunsListResponse = {
  /** Total number of items in the list. */
  count: number;
  /** Whether more items are available. */
  has_more: boolean;
  object: "list";
  data: PaymentRun[];
};

/** Retrieve a payment run */
export type PaymentRunsRetrieveParams = {
  /** The identifier of the object. */
  id: string;
  /** Specifies which fields in the response should be expanded. */
  expand?: string[];
  /** Fields to include that the object leaves out unless asked for, such as `applicants` on an application. */
  include?: string[];
};
export type PaymentRunsRetrieveResponse = PaymentRun | DeletedObject;

/** Cancel a payment session */
export type PaymentSessionsCancelParams = {
  /** The identifier of the object. */
  id: string;
};
export type PaymentSessionsCancelResponse = PaymentSession;

/** Create a payment session */
export type PaymentSessionsCreateParams = {
  /** The amount to charge. Should be a positive integer in the smallest currency unit (e.g. 100 for £1.00). */
  amount: number;
  /** The URL to send the customer to if they leave the hosted page without paying. Include `{SESSION_ID}` to have it replaced with the payment session ID. */
  cancel_url?: string;
  /** Three-letter ISO currency code, in lowercase. Must be a supported currency. */
  currency: "gbp" | "eur" | "usd";
  /** The ID of the customer the transaction is for. */
  customer: string;
  /** An arbitrary string attached to the object. Often useful for displaying to users. */
  description?: string;
  /** Set of key-value pairs that you can attach to an object. This can be useful for storing additional information about the object in a structured format. */
  metadata?: Record<string, string> | null;
  /** The mode of the payment session. */
  mode: "payment";
  /** Payment method configuration options. */
  payment_method_options?: Record<string, never>;
  /** The payment method types allowed for this session. */
  payment_method_types: ("autogiro" | "bacs_debit" | "card" | "card_present" | "bank_transfer" | "direct_transfer" | "gbp_credit_transfer" | "pay_by_bank" | "sepa_debit")[];
  /** The reporting type of the transaction. */
  reporting_type?: "advance_rent" | "charge" | "deposit" | "holding_fee" | "rent" | null;
  /** The URL to send the customer to after they pay. Include `{SESSION_ID}` to have it replaced with the payment session ID. */
  return_url?: string;
  /** Send the URL to the customer email address. */
  send_email?: boolean;
  /** The statement descriptor that will appear on customers bank statement. */
  statement_descriptor?: string | null;
  /** A subset of parameters to be passed to transaction creation. */
  transaction_data?: {
    /** A hash containing information about the customer balance options. */
    customer_balance?: {
      /** Whether to apply the transaction amount to the customer's balance. */
      apply: boolean;
      /** A description of the transaction to be applied to the customer's balance. */
      description?: string;
    };
    /** Configuration for how transfers are created for this transaction. */
    transfer_data?: {
      /** If a unit ID is supplied, transfers will be created based on the unit's ownership. */
      use_unit_ownership?: boolean;
    };
    /** The ID of the unit. */
    unit?: string | null;
  };
};
export type PaymentSessionsCreateResponse = PaymentSession;

/** List all payment sessions */
export type PaymentSessionsListParams = {
  /** A limit on the number of objects to be returned, between 1 and 50. Defaults to 20. */
  limit?: number;
  /** The page of results to return, starting at 0. The API skips `offset * limit` objects. Use `has_more` on the response to know when to stop. */
  offset?: number;
  /** Specifies which fields in the response should be expanded. */
  expand?: string[];
  /** Fields to include that the object leaves out unless asked for, such as `applicants` on an application. */
  include?: string[];
};
export type PaymentSessionsListResponse = {
  /** Total number of items in the list. */
  count: number;
  /** Whether more items are available. */
  has_more: boolean;
  object: "list";
  data: PaymentSession[];
};

/** Retrieve a payment session */
export type PaymentSessionsRetrieveParams = {
  /** The identifier of the object. */
  id: string;
  /** Specifies which fields in the response should be expanded. */
  expand?: string[];
  /** Fields to include that the object leaves out unless asked for, such as `applicants` on an application. */
  include?: string[];
};
export type PaymentSessionsRetrieveResponse = PaymentSession | DeletedObject;

/** Create a price */
export type PricesCreateParams = {
  /** The amount of the price, represented as a whole integer. */
  amount: number;
  /** The currency of the price. */
  currency: "gbp" | "usd" | "eur" | "sek";
  /** The product the price belongs to. */
  product: string;
  /** The type of the price. */
  type: "recurring" | "one_time";
  /** Whether the price is active. */
  active?: boolean;
  /** The default tax rate for the price. */
  default_tax_rate?: string;
  /** The default transfer destination for the price. */
  default_transfer_destination?: string;
  /** The description of the price. */
  description?: string;
  /** The metadata for the price. */
  metadata?: Record<string, string> | null;
  /** The recurring interval for the price. */
  recurring?: {
    /** The interval of the price. */
    interval?: "month" | "week";
    /** The interval count of the price. */
    interval_count?: number;
  };
  /** The tax behavior for the price. */
  tax_behavior?: "inclusive" | "exclusive" | "unspecified";
  /** The transfer behavior for the price. */
  transfer_behavior?: "owner" | "none";
};
export type PricesCreateResponse = Price;

/** List all prices */
export type PricesListParams = {
  /** A limit on the number of objects to be returned, between 1 and 50. Defaults to 20. */
  limit?: number;
  /** The page of results to return, starting at 0. The API skips `offset * limit` objects. Use `has_more` on the response to know when to stop. */
  offset?: number;
  /** Specifies which fields in the response should be expanded. */
  expand?: string[];
  /** Fields to include that the object leaves out unless asked for, such as `applicants` on an application. */
  include?: string[];
};
export type PricesListResponse = {
  /** Total number of items in the list. */
  count: number;
  /** Whether more items are available. */
  has_more: boolean;
  object: "list";
  data: Price[];
};

/** Retrieve a price */
export type PricesRetrieveParams = {
  /** The identifier of the object. */
  id: string;
  /** Specifies which fields in the response should be expanded. */
  expand?: string[];
  /** Fields to include that the object leaves out unless asked for, such as `applicants` on an application. */
  include?: string[];
};
export type PricesRetrieveResponse = Price | DeletedObject;

/** Update a price */
export type PricesUpdateParams = {
  /** The identifier of the object. */
  id: string;
  /** Whether the price is active. */
  active?: boolean;
  /** The default tax rate for the price. */
  default_tax_rate?: string;
  /** The default transfer destination for the price. */
  default_transfer_destination?: string;
  /** The description of the price. */
  description?: string;
  /** The metadata for the price. */
  metadata?: Record<string, string> | null;
  /** The tax behavior for the price. */
  tax_behavior?: "inclusive" | "exclusive" | "unspecified";
  /** The transfer behavior for the price. */
  transfer_behavior?: "owner" | "none";
  /** The name of the price. */
  name?: string;
};
export type PricesUpdateResponse = Price;

/** Create a product */
export type ProductsCreateParams = {
  /** The name of the product. */
  name: string;
  /** Whether the product is active. */
  active?: boolean;
  /** The default price data for the product. */
  default_price_data?: {
    /** The amount of the price, represented as a whole integer. */
    amount: number;
    /** The currency of the price. */
    currency: "gbp" | "usd" | "eur" | "sek";
    /** The default tax rate for the price. */
    default_tax_rate?: string;
    /** The default transfer destination for the price. */
    default_transfer_destination?: string;
    /** The description of the price. */
    description?: string;
    /** The recurring interval for the price. */
    recurring?: {
      /** The interval of the price. */
      interval?: "month" | "week";
      /** The interval count of the price. */
      interval_count?: number;
    };
    /** The transfer behavior for the price. */
    transfer_behavior?: "owner" | "none";
    /** The type of the price. */
    type: "recurring" | "one_time";
  };
  /** The description of the product. */
  description?: string;
  /** Set of key-value pairs that you can attach to an object. This can be useful for storing additional information about the object in a structured format. */
  metadata?: Record<string, string> | null;
  /** The statement descriptor for the product. */
  statement_descriptor?: string;
};
export type ProductsCreateResponse = Product;

/** List all products */
export type ProductsListParams = {
  /** A limit on the number of objects to be returned, between 1 and 50. Defaults to 20. */
  limit?: number;
  /** The page of results to return, starting at 0. The API skips `offset * limit` objects. Use `has_more` on the response to know when to stop. */
  offset?: number;
  /** Specifies which fields in the response should be expanded. */
  expand?: string[];
  /** Fields to include that the object leaves out unless asked for, such as `applicants` on an application. */
  include?: string[];
};
export type ProductsListResponse = {
  /** Total number of items in the list. */
  count: number;
  /** Whether more items are available. */
  has_more: boolean;
  object: "list";
  data: Product[];
};

/** Retrieve a product */
export type ProductsRetrieveParams = {
  /** The identifier of the object. */
  id: string;
  /** Specifies which fields in the response should be expanded. */
  expand?: string[];
  /** Fields to include that the object leaves out unless asked for, such as `applicants` on an application. */
  include?: string[];
};
export type ProductsRetrieveResponse = Product | DeletedObject;

/** Update a product */
export type ProductsUpdateParams = {
  /** The identifier of the object. */
  id: string;
  /** Whether the product is active. */
  active?: boolean;
  /** The description of the product. */
  description?: string;
  /** Set of key-value pairs that you can attach to an object. This can be useful for storing additional information about the object in a structured format. */
  metadata?: Record<string, string> | null;
  /** The statement descriptor for the product. */
  statement_descriptor?: string;
  /** The name of the product. */
  name?: string;
  /** The price ID to set as the default price for the product. */
  default_price?: string;
};
export type ProductsUpdateResponse = Product;

/** Cancel a recovery case */
export type RecoveryCasesCancelParams = {
  /** The identifier of the object. */
  id: string;
};
export type RecoveryCasesCancelResponse = RecoveryCase;

/** Create a recovery case */
export type RecoveryCasesCreateParams = {
  /** The IDs of the invoices to enrol. Every invoice must be open, belong to the same customer and be more than 28 days past due. */
  invoices: string[];
  /** The metadata for the case. */
  metadata?: Record<string, string> | null;
};
export type RecoveryCasesCreateResponse = RecoveryCase;

/** List all recovery cases */
export type RecoveryCasesListParams = {
  /** A limit on the number of objects to be returned, between 1 and 50. Defaults to 20. */
  limit?: number;
  /** The page of results to return, starting at 0. The API skips `offset * limit` objects. Use `has_more` on the response to know when to stop. */
  offset?: number;
  /** Specifies which fields in the response should be expanded. */
  expand?: string[];
  /** Fields to include that the object leaves out unless asked for, such as `applicants` on an application. */
  include?: string[];
};
export type RecoveryCasesListResponse = {
  /** Total number of items in the list. */
  count: number;
  /** Whether more items are available. */
  has_more: boolean;
  object: "list";
  data: RecoveryCase[];
};

/** Pay a recovery case */
export type RecoveryCasesPayParams = {
  /** The identifier of the object. */
  id: string;
  /** The ID of the payment method to charge the outstanding balance to. */
  payment_method: string;
};
export type RecoveryCasesPayResponse = RecoveryCase;

/** Retrieve a recovery case */
export type RecoveryCasesRetrieveParams = {
  /** The identifier of the object. */
  id: string;
  /** Specifies which fields in the response should be expanded. */
  expand?: string[];
  /** Fields to include that the object leaves out unless asked for, such as `applicants` on an application. */
  include?: string[];
};
export type RecoveryCasesRetrieveResponse = RecoveryCase | DeletedObject;

/** Update a recovery case */
export type RecoveryCasesUpdateParams = {
  /** The identifier of the object. */
  id: string;
  /** Invoice IDs to add to an open case. Every invoice must be open, belong to the case’s customer and be more than 28 days past due. */
  invoices?: string[];
  /** The metadata for the case. */
  metadata?: Record<string, string> | null;
};
export type RecoveryCasesUpdateResponse = RecoveryCase;

/** Create a redaction */
export type RedactionsCreateParams = {
  /** The ID of the customer to redact. */
  customer: string;
};
export type RedactionsCreateResponse = Redaction;

/** List redactions */
export type RedactionsListParams = {
  /** A limit on the number of objects to be returned, between 1 and 50. Defaults to 20. */
  limit?: number;
  /** The page of results to return, starting at 0. The API skips `offset * limit` objects. Use `has_more` on the response to know when to stop. */
  offset?: number;
  /** Specifies which fields in the response should be expanded. */
  expand?: string[];
  /** Fields to include that the object leaves out unless asked for, such as `applicants` on an application. */
  include?: string[];
};
export type RedactionsListResponse = {
  /** Total number of items in the list. */
  count: number;
  /** Whether more items are available. */
  has_more: boolean;
  object: "list";
  data: Redaction[];
};

/** Retrieve a redaction */
export type RedactionsRetrieveParams = {
  /** The identifier of the object. */
  id: string;
  /** Specifies which fields in the response should be expanded. */
  expand?: string[];
  /** Fields to include that the object leaves out unless asked for, such as `applicants` on an application. */
  include?: string[];
};
export type RedactionsRetrieveResponse = Redaction | DeletedObject;

/** Cancel a reference */
export type ReferencesCancelParams = {
  /** The identifier of the object. */
  id: string;
};
export type ReferencesCancelResponse = Reference;

/** Create a reference */
export type ReferencesCreateParams = {
  /** The identifier of the application for the reference. Required is type is customer. */
  application: string;
  /** Automatic reference settings for this reference. */
  automatic_reference?: {
    /** Enabled automatic reference will automatically reference the customer with a provider. */
    enabled: boolean;
    /** The provider to use with automatic referencing. */
    provider?: "advance_rent" | "canopy" | "homelet" | "let_alliance";
  };
  /** The identifier of the customer to reference. */
  customer: string;
  /** Set of key-value pairs that you can attach to an object. This can be useful for storing additional information about the object in a structured format. */
  metadata?: Record<string, string> | null;
  /** The reference type. */
  type: "customer";
};
export type ReferencesCreateResponse = Reference;

/** List all references */
export type ReferencesListParams = {
  /** A limit on the number of objects to be returned, between 1 and 50. Defaults to 20. */
  limit?: number;
  /** The page of results to return, starting at 0. The API skips `offset * limit` objects. Use `has_more` on the response to know when to stop. */
  offset?: number;
  /** Specifies which fields in the response should be expanded. */
  expand?: string[];
  /** Fields to include that the object leaves out unless asked for, such as `applicants` on an application. */
  include?: string[];
};
export type ReferencesListResponse = {
  /** Total number of items in the list. */
  count: number;
  /** Whether more items are available. */
  has_more: boolean;
  object: "list";
  data: Reference[];
};

/** Retrieve a reference */
export type ReferencesRetrieveParams = {
  /** The identifier of the object. */
  id: string;
  /** Specifies which fields in the response should be expanded. */
  expand?: string[];
  /** Fields to include that the object leaves out unless asked for, such as `applicants` on an application. */
  include?: string[];
};
export type ReferencesRetrieveResponse = Reference | DeletedObject;

/** Update a reference */
export type ReferencesUpdateParams = {
  /** The identifier of the object. */
  id: string;
  /** Set of key-value pairs that you can attach to an object. This can be useful for storing additional information about the object in a structured format. */
  metadata?: Record<string, string> | null;
  /** The outcome of the reference. */
  outcome?: "accept" | "consider" | "high_risk";
  /** The file of the completed reference PDF. */
  reference_pdf?: string;
  /** If the reference is off-platform you can update the status to processing. */
  status?: "processing";
};
export type ReferencesUpdateResponse = Reference;

/** Create a refund */
export type RefundsCreateParams = {
  /** A positive integer in the smallest currency unit representing how much to refund. */
  amount?: number;
  /** Set of key-value pairs that you can attach to an object. This can be useful for storing additional information about the object in a structured format. */
  metadata?: Record<string, string> | null;
  /** String indicating the reason for the refund. */
  reason?: "duplicate" | "fraudulent" | "requested_by_customer" | null;
  /** Free-text reason description for the refund. */
  reason_description?: string | null;
  /** Whether the transfer associated with the original transaction should be reversed. */
  reverse_transfer?: boolean;
  /** ID of the transaction to refund. */
  transaction: string;
};
export type RefundsCreateResponse = Refund;

/** List all refunds */
export type RefundsListParams = {
  /** A limit on the number of objects to be returned, between 1 and 50. Defaults to 20. */
  limit?: number;
  /** The page of results to return, starting at 0. The API skips `offset * limit` objects. Use `has_more` on the response to know when to stop. */
  offset?: number;
  /** Specifies which fields in the response should be expanded. */
  expand?: string[];
  /** Fields to include that the object leaves out unless asked for, such as `applicants` on an application. */
  include?: string[];
};
export type RefundsListResponse = {
  /** Total number of items in the list. */
  count: number;
  /** Whether more items are available. */
  has_more: boolean;
  object: "list";
  data: Refund[];
};

/** Retrieve a refund */
export type RefundsRetrieveParams = {
  /** The identifier of the object. */
  id: string;
  /** Specifies which fields in the response should be expanded. */
  expand?: string[];
  /** Fields to include that the object leaves out unless asked for, such as `applicants` on an application. */
  include?: string[];
};
export type RefundsRetrieveResponse = Refund | DeletedObject;

/** Cancel a renewal intent */
export type RenewalIntentsCancelParams = {
  /** The identifier of the object. */
  id: string;
};
export type RenewalIntentsCancelResponse = RenewalIntent;

/** Complete a renewal intent */
export type RenewalIntentsCompleteParams = {
  /** The identifier of the object. */
  id: string;
  /** For a rent increase, whether to schedule the new rent on the tenancy's subscription. Defaults to `false`. */
  update_subscription?: boolean;
};
export type RenewalIntentsCompleteResponse = RenewalIntent;

/** Create a renewal intent */
export type RenewalIntentsCreateParams = {
  /** The ID of the application this renewal intent is for. */
  source_application: string;
  /** The ID of the user the renewal intent is assigned to. */
  assignee?: string | null;
  /** The type of renewal intent. */
  type?: "no_renewal" | "renewal" | "rent_increase";
  /** Details when the renewal intent type is `no_renewal`. */
  no_renewal?: {
    /** The date the tenancy is expected to end. */
    end_date?: number | null;
    /** The reason the tenancy is not being renewed. */
    reason?: "affordability" | "circumstance_change" | "relocating" | "unit_issue" | "other" | null;
    /** A more specific reason for non-renewal. */
    sub_reason?: string | null;
    /** A free-form description of the reason for non-renewal. */
    reason_description?: string | null;
  };
};
export type RenewalIntentsCreateResponse = RenewalIntent;

/** List all renewal intents */
export type RenewalIntentsListParams = {
  /** A limit on the number of objects to be returned, between 1 and 50. Defaults to 20. */
  limit?: number;
  /** The page of results to return, starting at 0. The API skips `offset * limit` objects. Use `has_more` on the response to know when to stop. */
  offset?: number;
  /** Specifies which fields in the response should be expanded. */
  expand?: string[];
  /** Fields to include that the object leaves out unless asked for, such as `applicants` on an application. */
  include?: string[];
};
export type RenewalIntentsListResponse = {
  /** Total number of items in the list. */
  count: number;
  /** Whether more items are available. */
  has_more: boolean;
  object: "list";
  data: RenewalIntent[];
};

/** Retrieve a renewal intent */
export type RenewalIntentsRetrieveParams = {
  /** The identifier of the object. */
  id: string;
  /** Specifies which fields in the response should be expanded. */
  expand?: string[];
  /** Fields to include that the object leaves out unless asked for, such as `applicants` on an application. */
  include?: string[];
};
export type RenewalIntentsRetrieveResponse = RenewalIntent | DeletedObject;

/** Reverse an effective rent increase */
export type RenewalIntentsReverseParams = {
  /** The identifier of the object. */
  id: string;
};
export type RenewalIntentsReverseResponse = RenewalIntent;

/** Send the rent increase notice email */
export type RenewalIntentsSendNoticeEmailParams = {
  /** The identifier of the object. */
  id: string;
  /** IDs of documents attached to this renewal intent to include as additional attachments on the rent increase notice email. */
  notice_documents?: string[];
};
export type RenewalIntentsSendNoticeEmailResponse = RenewalIntent;

/** Update a renewal intent */
export type RenewalIntentsUpdateParams = {
  /** The identifier of the object. */
  id: string;
  /** The ID of the user the renewal intent is assigned to. */
  assignee?: string | null;
  /** Set of key-value pairs that you can attach to an object. This can be useful for storing additional information about the object in a structured format. */
  metadata?: Record<string, string> | null;
  /** Details when the renewal intent type is `no_renewal`. */
  no_renewal?: {
    /** The date the tenancy is expected to end. */
    end_date?: number | null;
    /** The reason the tenancy is not being renewed. */
    reason?: "affordability" | "circumstance_change" | "relocating" | "unit_issue" | "other" | null;
    /** A more specific reason for non-renewal. */
    sub_reason?: string | null;
    /** A free-form description of the reason for non-renewal. */
    reason_description?: string | null;
  };
  /** Details when the renewal intent type is `renewal`. */
  renewal?: {
    /** The end date for the renewed tenancy. */
    end_date?: number | null;
    /** The start date for the renewed tenancy. */
    start_date?: number | null;
  };
  /** Details when the renewal intent type is `rent_increase`. */
  rent_increase?: {
    /** The current rent, in the smallest currency unit. */
    current_rent?: number | null;
    /** The proposed rent, in the smallest currency unit. */
    proposed_rent?: number | null;
    /** The time at which the rent increase notice was served. */
    notice_served_at?: number | null;
    /** The effective date of the rent increase. */
    effective_date?: number | null;
    /** The tribunal reference number for the rent increase, if applicable. */
    tribunal_reference?: string | null;
    /** The rent agreed by the tribunal, in the smallest currency unit. */
    tribunal_outcome_rent?: number | null;
    /** The time at which the tribunal decided the rent increase. */
    tribunal_decided_at?: number | null;
    /** The time at which the rent increase was reversed. */
    reversed_at?: number | null;
    /** Bills or charges included in the rent, shown in section 4.7 of the Form 4A rent increase notice. Omit a line or amount to leave it unchanged; set an amount to null to clear it. */
    charges?: {
      /** Council tax included in the rent. */
      council_tax?: {
        /** The existing charge per rent period, in the smallest currency unit. */
        existing?: number | null;
        /** The proposed new charge per rent period, in the smallest currency unit. */
        proposed?: number | null;
      };
      /** Water charges included in the rent. */
      water?: {
        /** The existing charge per rent period, in the smallest currency unit. */
        existing?: number | null;
        /** The proposed new charge per rent period, in the smallest currency unit. */
        proposed?: number | null;
      };
      /** Electricity, gas or other fuel charges included in the rent. */
      fuel?: {
        /** The existing charge per rent period, in the smallest currency unit. */
        existing?: number | null;
        /** The proposed new charge per rent period, in the smallest currency unit. */
        proposed?: number | null;
      };
      /** Communication services (e.g. broadband, TV) included in the rent. */
      communication_services?: {
        /** The existing charge per rent period, in the smallest currency unit. */
        existing?: number | null;
        /** The proposed new charge per rent period, in the smallest currency unit. */
        proposed?: number | null;
      };
      /** Fixed service charges included in the rent. */
      fixed_service_charges?: {
        /** The existing charge per rent period, in the smallest currency unit. */
        existing?: number | null;
        /** The proposed new charge per rent period, in the smallest currency unit. */
        proposed?: number | null;
      };
    };
  };
  /** Manual overrides for system-derived values used when generating documents such as the Form 4A rent increase notice. */
  overrides?: {
    /** Overrides applied when generating a rent increase notice (Form 4A). Omit to leave existing overrides unchanged; set an individual field to null to clear it. */
    rent_increase?: {
      /** Override for the tenancy start date (Form 4A section 4.2). */
      tenancy_start_at?: number | null;
      /** Override for the most recent rent increase date (Form 4A section 4.3). */
      last_increase_at?: number | null;
      /** Override for the date of the first rent increase (Form 4A section 4.4). */
      first_increase_at?: number | null;
    };
  };
  /** When transitioning a rent increase intent to `notice_served`, send the rent increase notice email with Form 4 attached to the tenants. If false or omitted, the email is not sent and can be sent later from the rent review page. */
  send_form_4?: boolean;
  /** IDs of documents attached to this renewal intent to include as additional attachments on the rent increase notice email. */
  notice_documents?: string[];
  /** The status of the renewal intent. */
  status?: "notice_served" | "accepted" | "challenged" | "tribunal_decided" | "effective" | "withdrawn";
  /** The type of renewal intent. */
  type?: "no_renewal" | "renewal" | "rent_increase";
};
export type RenewalIntentsUpdateResponse = RenewalIntent;

/** Create a subscription item */
export type SubscriptionItemsCreateParams = {
  /** The description of the subscription item. */
  description?: string;
  /** Set of key-value pairs to attach to the subscription item. */
  metadata?: Record<string, string> | null;
  /** The identifier of the price to use for the subscription item. */
  price?: string;
  /** The price data for the subscription item. */
  price_data: {
    /** The amount of the price. */
    amount: number;
    /** The currency of the price. */
    currency: "gbp" | "usd" | "eur" | "sek";
    /** The tax percentage to apply to the price. */
    tax_percent?: number;
  };
  /** Whether to create prorations when creating the subscription item. */
  proration_behavior?: "create_prorations" | "none";
  /** The schedule for the subscription item. */
  schedule?: {
    /** The amount for the scheduled change. */
    amount: number;
    /** The date the scheduled change takes effect. */
    effective_at?: number;
    /** Configuration to compute the effective date of the scheduled change. */
    effective_at_config?: {
      /** The day of the month the scheduled change takes effect. */
      day: number;
      /** The month the scheduled change takes effect. */
      month: number;
      /** The year the scheduled change takes effect. */
      year: number;
    };
  }[] | null;
  /** The identifier of the subscription to create the item for. */
  subscription: string;
  /** The identifier of the tax rate for the subscription item. */
  tax_rate?: string;
  /** The transfer behavior for the subscription item. */
  transfer_behavior?: "automatic" | "owner" | "none";
  /** The identifier of the connected account to transfer funds to. */
  transfer_destination?: string;
  /** The type of the subscription item. */
  type: "charge" | "rent" | "product";
  /** The identifier of the unit associated with the subscription item. */
  unit?: string | null;
};
export type SubscriptionItemsCreateResponse = SubscriptionItem;

/** Delete a subscription item */
export type SubscriptionItemsDeleteParams = {
  /** The identifier of the object. */
  id: string;
};
export type SubscriptionItemsDeleteResponse = DeletedObject;

/** List all subscription items */
export type SubscriptionItemsListParams = {
  /** A limit on the number of objects to be returned, between 1 and 50. Defaults to 20. */
  limit?: number;
  /** The page of results to return, starting at 0. The API skips `offset * limit` objects. Use `has_more` on the response to know when to stop. */
  offset?: number;
  /** Specifies which fields in the response should be expanded. */
  expand?: string[];
  /** Fields to include that the object leaves out unless asked for, such as `applicants` on an application. */
  include?: string[];
};
export type SubscriptionItemsListResponse = {
  /** Total number of items in the list. */
  count: number;
  /** Whether more items are available. */
  has_more: boolean;
  object: "list";
  data: SubscriptionItem[];
};

/** Retrieve a subscription item */
export type SubscriptionItemsRetrieveParams = {
  /** The identifier of the object. */
  id: string;
  /** Specifies which fields in the response should be expanded. */
  expand?: string[];
  /** Fields to include that the object leaves out unless asked for, such as `applicants` on an application. */
  include?: string[];
};
export type SubscriptionItemsRetrieveResponse = SubscriptionItem | DeletedObject;

/** Update a subscription item */
export type SubscriptionItemsUpdateParams = {
  /** The identifier of the object. */
  id: string;
  /** The description of the subscription item. */
  description?: string;
  /** Set of key-value pairs to attach to the subscription item. */
  metadata?: Record<string, string> | null;
  /** The price data for the subscription item. */
  price_data: {
    /** The amount of the price. */
    amount: number;
    /** The tax percentage to apply to the price. */
    tax_percent: number;
  };
  /** Whether to create prorations when updating the subscription item. */
  proration_behavior?: "create_prorations" | "none";
  /** The schedule for the subscription item. */
  schedule?: {
    /** The amount for the scheduled change. */
    amount: number;
    /** The date the scheduled change takes effect. */
    effective_at?: number;
    /** Configuration to compute the effective date of the scheduled change. */
    effective_at_config?: {
      /** The day of the month the scheduled change takes effect. */
      day: number;
      /** The month the scheduled change takes effect. */
      month: number;
      /** The year the scheduled change takes effect. */
      year: number;
    };
  }[] | null;
  /** The identifier of the tax rate for the subscription item. */
  tax_rate?: string;
  /** The transfer behavior for the subscription item. */
  transfer_behavior?: "automatic" | "owner" | "none";
  /** The identifier of the connected account to transfer funds to. */
  transfer_destination?: string;
};
export type SubscriptionItemsUpdateResponse = SubscriptionItem;

/** Cancel a subscription */
export type SubscriptionsCancelParams = {
  /** The identifier of the object. */
  id: string;
  /** The credit note data for the subscription cancellation. */
  credit_note_data?: {
    /** The type of credit note to create. */
    type: "customer_balance" | "out_of_band" | "refund";
  } | null;
};
export type SubscriptionsCancelResponse = Subscription;

/** Create a subscription */
export type SubscriptionsCreateParams = {
  /** A list of invoice items to add to invoices created by the subscription. */
  add_invoice_items?: ({
    /** The amount to be charged, represented as a whole integer if possible. */
    amount: number;
    /** Three-letter ISO currency code, in lowercase. Must be a supported currency. */
    currency: string;
    /** The description for the invoice item, to be displayed to the customer. */
    description: string;
    /** Set of key-value pairs that you can attach to an object. This can be useful for storing additional information about the object in a structured format. */
    metadata?: Record<string, string> | null;
    /** The ID of the price object. */
    price?: string;
    /** The tax percentage to use when calculating the tax amount. */
    tax_percent: number;
    /** The ID of the tax rate object. */
    tax_rate?: string;
    /** The invoice item transfer behavior. The default is automatic. */
    transfer_behavior: "automatic" | "owner" | "none";
    /** ID of the owner that will be the transfer destination. Only allowed when the invoice item transfer behavior is owner. */
    transfer_destination?: string;
    /** The type of the invoice item. */
    type: "charge" | "rent" | "product";
    /** The ID of the unit the invoice item is for. */
    unit?: string | null;
  })[] | null;
  /** The reference point that aligns future billing cycle dates. */
  billing_anchor?: number | null;
  /** Configuration for the billing anchor. */
  billing_anchor_config?: {
    /** The day of the month to anchor billing to. */
    day_of_month: number;
  } | null;
  /** The collection method for the subscription. */
  collection_method: "charge_automatically" | "send_invoice";
  /** The identifier of the coupon to apply to the subscription. The discount is included on the upcoming invoice. Pass `null` to remove the current discount. */
  coupon?: string | null;
  /** Custom fields attached to the subscription invoices. */
  custom_fields?: {
    /** The name of the custom field. */
    name: string;
    /** The value of the custom field. */
    value: string;
  }[];
  /** The number of days before the due date to attempt collection. */
  days_before_collection?: number;
  /** The number of days until the invoice is due. */
  days_until_due?: number | null;
  /** The identifier of the default payment method for the subscription. */
  default_payment_method?: string | null;
  /** The description of the subscription. */
  description?: string;
  /** The end date of the subscription. */
  end_date?: number | null;
  /** Configuration to compute the end date of the subscription. */
  end_date_config?: {
    /** The day of the month for the end date. */
    day: number;
    /** The month for the end date. */
    month: number;
    /** The year for the end date. */
    year: number;
  } | null;
  /** Set of key-value pairs to attach to the subscription. */
  metadata?: Record<string, string> | null;
  /** The payment settings for the subscription. */
  payment_settings?: {
    /** The payment method types allowed for the subscription. */
    payment_method_types: ("autogiro" | "bacs_debit" | "card" | "card_present" | "bank_transfer" | "direct_transfer" | "gbp_credit_transfer" | "pay_by_bank" | "sepa_debit")[];
  };
  /** The phases of the subscription. Required when interval is custom. */
  phases?: ({
    /** The start date of the phase. */
    start_date: number;
    /** The items in the phase. */
    items: ({
      /** The description of the subscription item. */
      description?: string;
      /** Set of key-value pairs to attach to the subscription item. */
      metadata?: Record<string, string> | null;
      /** The identifier of the price to use for the subscription item. */
      price?: string;
      /** The price data for the subscription item. */
      price_data: {
        /** The amount of the price. */
        amount: number;
        /** The currency of the price. */
        currency: "gbp" | "usd" | "eur" | "sek";
        /** The tax percentage to apply to the price. */
        tax_percent?: number;
      };
      /** Whether to create prorations when creating the subscription item. */
      proration_behavior?: "create_prorations" | "none";
      /** The schedule for the subscription item. */
      schedule?: {
        /** The amount for the scheduled change. */
        amount: number;
        /** The date the scheduled change takes effect. */
        effective_at?: number;
        /** Configuration to compute the effective date of the scheduled change. */
        effective_at_config?: {
          /** The day of the month the scheduled change takes effect. */
          day: number;
          /** The month the scheduled change takes effect. */
          month: number;
          /** The year the scheduled change takes effect. */
          year: number;
        };
      }[] | null;
      /** The identifier of the tax rate for the subscription item. */
      tax_rate?: string;
      /** The transfer behavior for the subscription item. */
      transfer_behavior?: "automatic" | "owner" | "none";
      /** The identifier of the connected account to transfer funds to. */
      transfer_destination?: string;
      /** The type of the subscription item. */
      type: "charge" | "rent" | "product";
      /** The identifier of the unit associated with the subscription item. */
      unit?: string | null;
    })[];
  })[] | null;
  /** The start date of the subscription. */
  start_date?: number | null;
  /** Configuration to compute the start date of the subscription. */
  start_date_config?: {
    /** The day of the month for the start date. */
    day: number;
    /** The month for the start date. */
    month: number;
    /** The year for the start date. */
    year: number;
  } | null;
  /** The identifier of the application to associate with the subscription. */
  application?: string | null;
  /** The currency of the subscription. Required when application is not provided. */
  currency?: "gbp" | "usd" | "eur" | "sek";
  /** The identifier of the customer to create the subscription for. */
  customer: string;
  /** Whether to create the first invoice immediately. */
  first_invoice_creation?: "immediately" | null;
  /** Create the subscription as a revision of an existing subscription. */
  from_subscription?: {
    /** The action to perform on the source subscription. */
    action: "revision";
    /** The identifier of the source subscription. */
    subscription: string;
  };
  /** The billing interval for the subscription. Use `upfront` to bill the whole term as a single payment. */
  interval: "month" | "week" | "custom" | "upfront";
  /** The number of intervals between each billing cycle. Required when interval is not custom. */
  interval_count?: number;
  /** The invoice settings for the subscription. */
  invoice_settings?: {
    /** Custom fields to include on invoices. */
    custom_fields?: {
      /** The name of the custom field. */
      name: string;
      /** The value of the custom field. */
      value: string;
    }[] | null;
  };
  /** The items for the subscription. Required when interval is not custom. */
  items?: ({
    /** The description of the subscription item. */
    description?: string;
    /** Set of key-value pairs to attach to the subscription item. */
    metadata?: Record<string, string> | null;
    /** The identifier of the price to use for the subscription item. */
    price?: string;
    /** The price data for the subscription item. */
    price_data: {
      /** The amount of the price. */
      amount: number;
      /** The currency of the price. */
      currency: "gbp" | "usd" | "eur" | "sek";
      /** The tax percentage to apply to the price. */
      tax_percent?: number;
    };
    /** Whether to create prorations when creating the subscription item. */
    proration_behavior?: "create_prorations" | "none";
    /** The schedule for the subscription item. */
    schedule?: {
      /** The amount for the scheduled change. */
      amount: number;
      /** The date the scheduled change takes effect. */
      effective_at?: number;
      /** Configuration to compute the effective date of the scheduled change. */
      effective_at_config?: {
        /** The day of the month the scheduled change takes effect. */
        day: number;
        /** The month the scheduled change takes effect. */
        month: number;
        /** The year the scheduled change takes effect. */
        year: number;
      };
    }[] | null;
    /** The identifier of the tax rate for the subscription item. */
    tax_rate?: string;
    /** The transfer behavior for the subscription item. */
    transfer_behavior?: "automatic" | "owner" | "none";
    /** The identifier of the connected account to transfer funds to. */
    transfer_destination?: string;
    /** The type of the subscription item. */
    type: "charge" | "rent" | "product";
    /** The identifier of the unit associated with the subscription item. */
    unit?: string | null;
  })[] | null;
  /** Whether to use a future billing date for the first invoice. */
  use_future_billing_date?: boolean;
};
export type SubscriptionsCreateResponse = Subscription;

/** List all subscriptions */
export type SubscriptionsListParams = {
  /** A limit on the number of objects to be returned, between 1 and 50. Defaults to 20. */
  limit?: number;
  /** The page of results to return, starting at 0. The API skips `offset * limit` objects. Use `has_more` on the response to know when to stop. */
  offset?: number;
  /** Specifies which fields in the response should be expanded. */
  expand?: string[];
  /** Fields to include that the object leaves out unless asked for, such as `applicants` on an application. */
  include?: string[];
};
export type SubscriptionsListResponse = {
  /** Total number of items in the list. */
  count: number;
  /** Whether more items are available. */
  has_more: boolean;
  object: "list";
  data: Subscription[];
};

/** Progress a subscription */
export type SubscriptionsProgressParams = {
  /** The identifier of the object. */
  id: string;
};
export type SubscriptionsProgressResponse = Subscription;

/** Retrieve a subscription */
export type SubscriptionsRetrieveParams = {
  /** The identifier of the object. */
  id: string;
  /** Specifies which fields in the response should be expanded. */
  expand?: string[];
  /** Fields to include that the object leaves out unless asked for, such as `applicants` on an application. */
  include?: string[];
};
export type SubscriptionsRetrieveResponse = Subscription | DeletedObject;

/** Update a subscription */
export type SubscriptionsUpdateParams = {
  /** The identifier of the object. */
  id: string;
  /** A list of invoice items to add to invoices created by the subscription. */
  add_invoice_items?: ({
    /** The amount to be charged, represented as a whole integer if possible. */
    amount: number;
    /** Three-letter ISO currency code, in lowercase. Must be a supported currency. */
    currency: string;
    /** The description for the invoice item, to be displayed to the customer. */
    description: string;
    /** Set of key-value pairs that you can attach to an object. This can be useful for storing additional information about the object in a structured format. */
    metadata?: Record<string, string> | null;
    /** The ID of the price object. */
    price?: string;
    /** The tax percentage to use when calculating the tax amount. */
    tax_percent: number;
    /** The ID of the tax rate object. */
    tax_rate?: string;
    /** The invoice item transfer behavior. The default is automatic. */
    transfer_behavior: "automatic" | "owner" | "none";
    /** ID of the owner that will be the transfer destination. Only allowed when the invoice item transfer behavior is owner. */
    transfer_destination?: string;
    /** The type of the invoice item. */
    type: "charge" | "rent" | "product";
    /** The ID of the unit the invoice item is for. */
    unit?: string | null;
  })[] | null;
  /** The reference point that aligns future billing cycle dates. */
  billing_anchor?: number | null;
  /** Configuration for the billing anchor. */
  billing_anchor_config?: {
    /** The day of the month to anchor billing to. */
    day_of_month: number;
  } | null;
  /** The collection method for the subscription. */
  collection_method?: "charge_automatically" | "send_invoice";
  /** The identifier of the coupon to apply to the subscription. The discount is included on the upcoming invoice. Pass `null` to remove the current discount. */
  coupon?: string | null;
  /** Custom fields attached to the subscription invoices. */
  custom_fields?: {
    /** The name of the custom field. */
    name: string;
    /** The value of the custom field. */
    value: string;
  }[];
  /** The number of days before the due date to attempt collection. */
  days_before_collection?: number;
  /** The number of days until the invoice is due. */
  days_until_due?: number | null;
  /** The identifier of the default payment method for the subscription. */
  default_payment_method?: string | null;
  /** The description of the subscription. */
  description?: string;
  /** The end date of the subscription. */
  end_date?: number | null;
  /** Configuration to compute the end date of the subscription. */
  end_date_config?: {
    /** The day of the month for the end date. */
    day: number;
    /** The month for the end date. */
    month: number;
    /** The year for the end date. */
    year: number;
  } | null;
  /** Set of key-value pairs to attach to the subscription. */
  metadata?: Record<string, string> | null;
  /** The payment settings for the subscription. */
  payment_settings?: {
    /** The payment method types allowed for the subscription. */
    payment_method_types: ("autogiro" | "bacs_debit" | "card" | "card_present" | "bank_transfer" | "direct_transfer" | "gbp_credit_transfer" | "pay_by_bank" | "sepa_debit")[];
  };
  /** The phases of the subscription. Required when interval is custom. */
  phases?: ({
    /** The start date of the phase. */
    start_date: number;
    /** The items in the phase. */
    items: ({
      /** The description of the subscription item. */
      description?: string;
      /** Set of key-value pairs to attach to the subscription item. */
      metadata?: Record<string, string> | null;
      /** The identifier of the price to use for the subscription item. */
      price?: string;
      /** The price data for the subscription item. */
      price_data: {
        /** The amount of the price. */
        amount: number;
        /** The currency of the price. */
        currency: "gbp" | "usd" | "eur" | "sek";
        /** The tax percentage to apply to the price. */
        tax_percent?: number;
      };
      /** Whether to create prorations when creating the subscription item. */
      proration_behavior?: "create_prorations" | "none";
      /** The schedule for the subscription item. */
      schedule?: {
        /** The amount for the scheduled change. */
        amount: number;
        /** The date the scheduled change takes effect. */
        effective_at?: number;
        /** Configuration to compute the effective date of the scheduled change. */
        effective_at_config?: {
          /** The day of the month the scheduled change takes effect. */
          day: number;
          /** The month the scheduled change takes effect. */
          month: number;
          /** The year the scheduled change takes effect. */
          year: number;
        };
      }[] | null;
      /** The identifier of the tax rate for the subscription item. */
      tax_rate?: string;
      /** The transfer behavior for the subscription item. */
      transfer_behavior?: "automatic" | "owner" | "none";
      /** The identifier of the connected account to transfer funds to. */
      transfer_destination?: string;
      /** The type of the subscription item. */
      type: "charge" | "rent" | "product";
      /** The identifier of the unit associated with the subscription item. */
      unit?: string | null;
    })[];
  })[] | null;
  /** The identifier of the application to associate with the subscription. Pass `null` to remove the existing association. The application must belong to the subscription’s customer and use the same currency as the subscription. An application the subscription was created from is permanent and cannot be changed or removed. */
  application?: string | null;
  /** Whether to reset the billing cycle anchor to the current time. */
  billing_cycle_reset?: boolean;
  /** The date at which the subscription should be automatically canceled. */
  cancel_at?: number | null;
  /** The credit note data for the subscription cancellation. */
  credit_note_data?: {
    /** The type of credit note to create. */
    type: "customer_balance" | "out_of_band" | "refund";
  } | null;
  /** The pause collection settings for the subscription. */
  pause_collection?: {
    /** The behavior to apply to invoices while collection is paused. */
    behavior: "draft" | "mark_uncollectible" | "void";
    /** The date at which collection will resume. */
    resumes_at: number | null;
  } | null;
  /** Whether to create prorations when updating the subscription. */
  proration_behavior?: "create_prorations" | "none";
};
export type SubscriptionsUpdateResponse = Subscription;

/** Create a task */
export type TasksCreateParams = {
  /** The title of the task. */
  title: string;
  /** The description of the task. */
  description: string;
  /** The due date of the task as a unix timestamp. */
  due_date: number;
  /** The priority of the task, where 0 is low and 3 is urgent. */
  priority?: number;
  /** Whether the task is marked as important. */
  important?: boolean;
  /** The status of the task. */
  status?: "to_do" | "in_progress" | "done";
  /** Checklist items to attach to the task. */
  checklist_items?: Record<string, {
    /** The text of the checklist item. */
    text: string;
    /** Whether the checklist item is completed. */
    completed?: boolean;
  }>;
  /** The ID of the user to assign the task to. Omit or pass null to leave the task unassigned. */
  assignee?: string | null;
};
export type TasksCreateResponse = Task;

/** Delete a task */
export type TasksDeleteParams = {
  /** The identifier of the object. */
  id: string;
};
export type TasksDeleteResponse = DeletedObject;

/** List all tasks */
export type TasksListParams = {
  /** A limit on the number of objects to be returned, between 1 and 50. Defaults to 20. */
  limit?: number;
  /** The page of results to return, starting at 0. The API skips `offset * limit` objects. Use `has_more` on the response to know when to stop. */
  offset?: number;
  /** Specifies which fields in the response should be expanded. */
  expand?: string[];
  /** Fields to include that the object leaves out unless asked for, such as `applicants` on an application. */
  include?: string[];
};
export type TasksListResponse = {
  /** Total number of items in the list. */
  count: number;
  /** Whether more items are available. */
  has_more: boolean;
  object: "list";
  data: Task[];
};

/** Retrieve a task */
export type TasksRetrieveParams = {
  /** The identifier of the object. */
  id: string;
  /** Specifies which fields in the response should be expanded. */
  expand?: string[];
  /** Fields to include that the object leaves out unless asked for, such as `applicants` on an application. */
  include?: string[];
};
export type TasksRetrieveResponse = Task | DeletedObject;

/** Update a task */
export type TasksUpdateParams = {
  /** The identifier of the object. */
  id: string;
  /** The title of the task. */
  title?: string;
  /** The description of the task. */
  description?: string;
  /** The due date of the task as a unix timestamp. */
  due_date?: number;
  /** The priority of the task, where 0 is low and 3 is urgent. */
  priority?: number;
  /** Whether the task is marked as important. */
  important?: boolean;
  /** The status of the task. */
  status?: "to_do" | "in_progress" | "done";
  /** Checklist items to update on the task. */
  checklist_items?: Record<string, {
    /** The ID of the checklist item to update. Omit to create a new checklist item. */
    id?: string;
    /** The text of the checklist item. */
    text: string;
    /** Whether the checklist item is completed. */
    completed?: boolean;
  }>;
  /** The ID of the user to assign the task to. Omit or pass null to leave the task unassigned. */
  assignee?: string | null;
};
export type TasksUpdateResponse = Task;

/** Create a tax filing */
export type TaxFilingsCreateParams = {
  /** An arbitrary string attached to the object. Often useful for displaying to users. */
  description?: string;
  /** Set of key-value pairs that you can attach to an object. This can be useful for storing additional information about the object in a structured format. */
  metadata?: Record<string, string> | null;
  /** The type of tax forms to include in this filing. */
  type: "nrl6";
  /** The workspace the tax filing belongs to. */
  workspace?: string;
};
export type TaxFilingsCreateResponse = TaxFiling;

/** List all tax filings */
export type TaxFilingsListParams = {
  /** A limit on the number of objects to be returned, between 1 and 50. Defaults to 20. */
  limit?: number;
  /** The page of results to return, starting at 0. The API skips `offset * limit` objects. Use `has_more` on the response to know when to stop. */
  offset?: number;
  /** Specifies which fields in the response should be expanded. */
  expand?: string[];
  /** Fields to include that the object leaves out unless asked for, such as `applicants` on an application. */
  include?: string[];
};
export type TaxFilingsListResponse = {
  /** Total number of items in the list. */
  count: number;
  /** Whether more items are available. */
  has_more: boolean;
  object: "list";
  data: TaxFiling[];
};

/** Retrieve a tax filing */
export type TaxFilingsRetrieveParams = {
  /** The identifier of the object. */
  id: string;
  /** Specifies which fields in the response should be expanded. */
  expand?: string[];
  /** Fields to include that the object leaves out unless asked for, such as `applicants` on an application. */
  include?: string[];
};
export type TaxFilingsRetrieveResponse = TaxFiling | DeletedObject;

/** Create a tax form */
export type TaxFormsCreateParams = {
  /** An arbitrary string attached to the object. Often useful for displaying to users. */
  description?: string;
  /** Set of key-value pairs that you can attach to an object. This can be useful for storing additional information about the object in a structured format. */
  metadata?: Record<string, string> | null;
  /** Options describing the period covered by the form. */
  options: {
    /** The tax quarter the form is for (1-4). */
    quarter?: number;
    /** The tax year the form is for. */
    year: number;
  };
  /** The ID of the owner the tax form is for. Required when `type` is `nrl6`. */
  owner?: string;
  /** The type of tax form to create. */
  type: "nrl6" | "nrlq" | "nrly";
  /** The workspace the tax form belongs to. */
  workspace?: string;
};
export type TaxFormsCreateResponse = TaxForm;

/** Delete a tax form */
export type TaxFormsDeleteParams = {
  /** The identifier of the object. */
  id: string;
};
export type TaxFormsDeleteResponse = DeletedObject;

/** List all tax forms */
export type TaxFormsListParams = {
  /** A limit on the number of objects to be returned, between 1 and 50. Defaults to 20. */
  limit?: number;
  /** The page of results to return, starting at 0. The API skips `offset * limit` objects. Use `has_more` on the response to know when to stop. */
  offset?: number;
  /** Specifies which fields in the response should be expanded. */
  expand?: string[];
  /** Fields to include that the object leaves out unless asked for, such as `applicants` on an application. */
  include?: string[];
};
export type TaxFormsListResponse = {
  /** Total number of items in the list. */
  count: number;
  /** Whether more items are available. */
  has_more: boolean;
  object: "list";
  data: TaxForm[];
};

/** Retrieve a tax form */
export type TaxFormsRetrieveParams = {
  /** The identifier of the object. */
  id: string;
  /** Specifies which fields in the response should be expanded. */
  expand?: string[];
  /** Fields to include that the object leaves out unless asked for, such as `applicants` on an application. */
  include?: string[];
};
export type TaxFormsRetrieveResponse = TaxForm | DeletedObject;

/** Create a tax rate */
export type TaxRatesCreateParams = {
  /** The name of the tax rate, which will be shown to users. */
  name: string;
  /** Whether the tax rate is inclusive or exclusive. */
  inclusive: boolean;
  /** The percentage of the tax rate out of 100. */
  percentage: number;
  /** Whether the tax rate is active. */
  active?: boolean;
  /** The country for the tax rate. */
  country?: string;
  /** The description of the tax rate. */
  description?: string;
  /** The jurisdiction for the tax rate. You can use this label field for tax reporting purposes. It also appears on your customer’s invoice. */
  jurisdiction?: string | null;
  /** The state for the tax rate. */
  state?: string;
  /** The metadata for the tax rate. */
  metadata?: Record<string, string> | null;
  /** The high-level tax type. */
  tax_type?: "gst" | "sales_tax" | "vat" | "custom";
};
export type TaxRatesCreateResponse = TaxRate;

/** List all tax rates */
export type TaxRatesListParams = {
  /** A limit on the number of objects to be returned, between 1 and 50. Defaults to 20. */
  limit?: number;
  /** The page of results to return, starting at 0. The API skips `offset * limit` objects. Use `has_more` on the response to know when to stop. */
  offset?: number;
  /** Specifies which fields in the response should be expanded. */
  expand?: string[];
  /** Fields to include that the object leaves out unless asked for, such as `applicants` on an application. */
  include?: string[];
};
export type TaxRatesListResponse = {
  /** Total number of items in the list. */
  count: number;
  /** Whether more items are available. */
  has_more: boolean;
  object: "list";
  data: TaxRate[];
};

/** Retrieve a tax rate */
export type TaxRatesRetrieveParams = {
  /** The identifier of the object. */
  id: string;
  /** Specifies which fields in the response should be expanded. */
  expand?: string[];
  /** Fields to include that the object leaves out unless asked for, such as `applicants` on an application. */
  include?: string[];
};
export type TaxRatesRetrieveResponse = TaxRate | DeletedObject;

/** Update a tax rate */
export type TaxRatesUpdateParams = {
  /** The identifier of the object. */
  id: string;
  /** Whether the tax rate is active. */
  active?: boolean;
  /** The description of the tax rate. */
  description?: string;
  /** The jurisdiction for the tax rate. You can use this label field for tax reporting purposes. It also appears on your customer’s invoice. */
  jurisdiction?: string | null;
  /** The metadata for the tax rate. */
  metadata?: Record<string, string> | null;
  /** The state for the tax rate. */
  state?: string;
  /** The high-level tax type. */
  tax_type?: "gst" | "sales_tax" | "vat" | "custom";
  /** The name of the tax rate, which will be shown to users. */
  name?: string;
};
export type TaxRatesUpdateResponse = TaxRate;

/** Cancel a tenancy */
export type TenanciesCancelParams = {
  /** The identifier of the object. */
  id: string;
  /** How to terminate the tenancy: cancel or complete. */
  end_behavior?: "cancel" | "complete";
  /** When the tenancy ends. If null, the tenancy is canceled immediately. A date today or in the future schedules the cancellation for the end of that calendar day in the tenancy timezone, and the tenancy stays active until then. A date before today backdates it (it cannot be before the tenancy start date). Backdating requires the `tenancies.backdate` permission, included in the Operations plus role and above. */
  cancel_at?: number | null;
  /** The reason for canceling the tenancy. */
  cancel_reason?: "requested_by_customer" | "tenant_replacement" | "eviction" | "arrears" | "early_termination" | "application_revision" | "renewal" | "other";
  /** A detailed description of the cancellation reason. */
  cancel_reason_description?: string | null;
  /** Whether to cancel the subscriptions associated with the tenancy. */
  cancel_subscriptions?: boolean;
  /** The subscription data hash. This will be passed to the subscription cancel flow. */
  subscription_data?: {
    /** The credit note data hash. */
    credit_note_data?: {
      /** The type of credit note to apply to the subscriptions. */
      type: "customer_balance" | "out_of_band" | "refund";
    };
  };
};
export type TenanciesCancelResponse = Tenancy;

/** List all tenancies */
export type TenanciesListParams = {
  /** A limit on the number of objects to be returned, between 1 and 50. Defaults to 20. */
  limit?: number;
  /** The page of results to return, starting at 0. The API skips `offset * limit` objects. Use `has_more` on the response to know when to stop. */
  offset?: number;
  /** Specifies which fields in the response should be expanded. */
  expand?: string[];
  /** Fields to include that the object leaves out unless asked for, such as `applicants` on an application. */
  include?: string[];
};
export type TenanciesListResponse = {
  /** Total number of items in the list. */
  count: number;
  /** Whether more items are available. */
  has_more: boolean;
  object: "list";
  data: Tenancy[];
};

/** Retrieve a tenancy */
export type TenanciesRetrieveParams = {
  /** The identifier of the object. */
  id: string;
  /** Specifies which fields in the response should be expanded. */
  expand?: string[];
  /** Fields to include that the object leaves out unless asked for, such as `applicants` on an application. */
  include?: string[];
};
export type TenanciesRetrieveResponse = Tenancy | DeletedObject;

/** Send compliance documents */
export type TenanciesSendComplianceParams = {
  /** The identifier of the object. */
  id: string;
  /** An optional subject line to use for the compliance documents email instead of the default. */
  override_subject?: string | null;
};
export type TenanciesSendComplianceResponse = Tenancy;

/** Stop a scheduled tenancy cancellation */
export type TenanciesStopCancellationParams = {
  /** The identifier of the object. */
  id: string;
};
export type TenanciesStopCancellationResponse = Tenancy;

/** Update a tenancy */
export type TenanciesUpdateParams = {
  /** The identifier of the object. */
  id: string;
  /** The identifier of the user assigned to the tenancy. */
  assignee?: string | null;
  /** The tenancy review details. */
  review?: {
    /** The identifier of the user assigned to the tenancy review. */
    assignee?: string | null;
    /** Whether to create a renewal intent automatically when the review is due. */
    create_renewal_intent?: boolean | null;
    /** The date and time the tenancy review is due. */
    due_at?: number | null;
    /** The notification channels to use for the tenancy review. */
    notification_channels?: ("dashboard" | "email")[] | null;
  } | null;
};
export type TenanciesUpdateResponse = Tenancy;

/** Create a terminal location */
export type TerminalLocationsCreateParams = {
  /** The physical address of the location. */
  address: {
    line1?: string;
    line2?: string;
    city?: string;
    /** Two-letter ISO 3166-1 alpha-2 country code. */
    country: string;
    postal_code?: string;
    state?: string | null;
  };
  /** A name for the location that is displayed to customers. */
  display_name: string;
  /** Marketing details displayed for the location. */
  marketing?: {
    /** The location's brand details. */
    brand?: {
      /** The brand color for the location, as a hex code. */
      color?: string | null;
      /** The ID of the file used as the brand icon for the location. */
      icon?: string | null;
    };
    /** A marketing description for the location. */
    description?: string;
    /** The ID of the file used as the featured photo for the location. */
    featured_photo?: string;
    /** IDs of additional photos used to market the location. */
    photos?: string[];
  };
  /** Set of key-value pairs that you can attach to an object. This can be useful for storing additional information about the object in a structured format. */
  metadata?: Record<string, string> | null;
  /** A more specific subtype categorisation for the location. */
  subtype: "bar" | "brewery" | "coffee_shop" | "quick_service" | "restaurant" | "food_court" | "bakery" | "clothing" | "home" | "grocery" | "event_venue" | "nightclub" | "professional_services" | "reception";
  /** The category of the location. */
  type: "food_and_beverage" | "retail" | "entertainment" | "services" | "building_services";
};
export type TerminalLocationsCreateResponse = TerminalLocation;

/** List all terminal locations */
export type TerminalLocationsListParams = {
  /** A limit on the number of objects to be returned, between 1 and 50. Defaults to 20. */
  limit?: number;
  /** The page of results to return, starting at 0. The API skips `offset * limit` objects. Use `has_more` on the response to know when to stop. */
  offset?: number;
  /** Specifies which fields in the response should be expanded. */
  expand?: string[];
  /** Fields to include that the object leaves out unless asked for, such as `applicants` on an application. */
  include?: string[];
};
export type TerminalLocationsListResponse = {
  /** Total number of items in the list. */
  count: number;
  /** Whether more items are available. */
  has_more: boolean;
  object: "list";
  data: TerminalLocation[];
};

/** Retrieve a terminal location */
export type TerminalLocationsRetrieveParams = {
  /** The identifier of the object. */
  id: string;
  /** Specifies which fields in the response should be expanded. */
  expand?: string[];
  /** Fields to include that the object leaves out unless asked for, such as `applicants` on an application. */
  include?: string[];
};
export type TerminalLocationsRetrieveResponse = TerminalLocation | DeletedObject;

/** Update a terminal location */
export type TerminalLocationsUpdateParams = {
  /** The identifier of the object. */
  id: string;
  /** A name for the location that is displayed to customers. */
  display_name?: string;
  /** Marketing details displayed for the location. */
  marketing?: {
    /** The location's brand details. */
    brand?: {
      /** The brand color for the location, as a hex code. */
      color?: string | null;
      /** The ID of the file used as the brand icon for the location. */
      icon?: string | null;
    };
    /** A marketing description for the location. */
    description?: string;
    /** The ID of the file used as the featured photo for the location. */
    featured_photo?: string;
    /** IDs of additional photos used to market the location. */
    photos?: string[];
  };
  /** Set of key-value pairs that you can attach to an object. This can be useful for storing additional information about the object in a structured format. */
  metadata?: Record<string, string> | null;
};
export type TerminalLocationsUpdateResponse = TerminalLocation;

/** Create a terminal offer */
export type TerminalOffersCreateParams = {
  /** Details about the complimentary item offered. Required when `type` is `complimentary_item`. */
  complimentary_item?: {
    /** The type of complimentary item that is being offered. */
    type: "drink" | "menu_item";
  };
  /** Details about the discount offered. Required when `type` is `discount`. */
  discount?: {
    /** The amount, in cents, that will be discounted from the customer’s spend. */
    amount_off?: number;
    /** The minimum spend, in cents, required to redeem the discount. */
    min_spend?: number;
    /** The percentage discount to apply to the customer’s spend. */
    percent_off?: number;
  };
  /** The date and time at which the offer expires. */
  expires_at?: number;
  /** The ID of the location the offer applies to. */
  location: string;
  /** The maximum number of times the offer can be redeemed. */
  max_redemptions?: number;
  /** A name for the offer. */
  name: string;
  /** A trigger that automatically grants the offer when an event occurs. */
  trigger?: {
    /** The event that triggers the offer becoming available. */
    type: "move_in";
  };
  /** The terms of service that apply to the offer. */
  terms_of_service?: {
    /** The terms of service text shown to customers redeeming the offer. */
    text?: string;
  };
  /** The type of the offer. */
  type: "complimentary_item" | "discount";
};
export type TerminalOffersCreateResponse = TerminalOffer;

/** List all terminal offers */
export type TerminalOffersListParams = {
  /** A limit on the number of objects to be returned, between 1 and 50. Defaults to 20. */
  limit?: number;
  /** The page of results to return, starting at 0. The API skips `offset * limit` objects. Use `has_more` on the response to know when to stop. */
  offset?: number;
  /** Specifies which fields in the response should be expanded. */
  expand?: string[];
  /** Fields to include that the object leaves out unless asked for, such as `applicants` on an application. */
  include?: string[];
};
export type TerminalOffersListResponse = {
  /** Total number of items in the list. */
  count: number;
  /** Whether more items are available. */
  has_more: boolean;
  object: "list";
  data: TerminalOffer[];
};

/** Retrieve a terminal offer */
export type TerminalOffersRetrieveParams = {
  /** The identifier of the object. */
  id: string;
  /** Specifies which fields in the response should be expanded. */
  expand?: string[];
  /** Fields to include that the object leaves out unless asked for, such as `applicants` on an application. */
  include?: string[];
};
export type TerminalOffersRetrieveResponse = TerminalOffer | DeletedObject;

/** Cancel the action of a terminal reader */
export type TerminalReadersCancelActionParams = {
  /** The identifier of the object. */
  id: string;
};
export type TerminalReadersCancelActionResponse = {
  /** Unique identifier for the object. */
  id: string;
  /** Time at which the object was created. Measured in seconds since the Unix epoch. */
  created: number;
  /** The account that the object belongs to. Only returned if the request is made with a valid Yorlet-Context header. */
  account?: string;
  /** Only returned if the object has been deleted. */
  deleted?: boolean;
  object: "terminal.reader";
  /** The model of the device. */
  device_type: string | null;
  /** Custom label given to the reader for easier identification. */
  label: string;
  /** The location the reader is registered to. */
  location: TerminalLocation | string | DeletedObject;
  /** Serial number of the reader. */
  serial_number: string | null;
};

/** Create a terminal reader */
export type TerminalReadersCreateParams = {
  /** A code generated on the reader used to pair it with this account. */
  registration_code: string;
  /** Custom label given to the reader for easier identification. */
  label: string;
  /** The ID of the location the reader is registered to. */
  location: string;
};
export type TerminalReadersCreateResponse = {
  /** Unique identifier for the object. */
  id: string;
  /** Time at which the object was created. Measured in seconds since the Unix epoch. */
  created: number;
  /** The account that the object belongs to. Only returned if the request is made with a valid Yorlet-Context header. */
  account?: string;
  /** Only returned if the object has been deleted. */
  deleted?: boolean;
  object: "terminal.reader";
  /** The model of the device. */
  device_type: string | null;
  /** Custom label given to the reader for easier identification. */
  label: string;
  /** The location the reader is registered to. */
  location: TerminalLocation | string | DeletedObject;
  /** Serial number of the reader. */
  serial_number: string | null;
};

/** List all terminal readers */
export type TerminalReadersListParams = {
  /** A limit on the number of objects to be returned, between 1 and 50. Defaults to 20. */
  limit?: number;
  /** The page of results to return, starting at 0. The API skips `offset * limit` objects. Use `has_more` on the response to know when to stop. */
  offset?: number;
  /** Specifies which fields in the response should be expanded. */
  expand?: string[];
  /** Fields to include that the object leaves out unless asked for, such as `applicants` on an application. */
  include?: string[];
};
export type TerminalReadersListResponse = {
  /** Total number of items in the list. */
  count: number;
  /** Whether more items are available. */
  has_more: boolean;
  object: "list";
  data: ({
    /** Unique identifier for the object. */
    id: string;
    /** Time at which the object was created. Measured in seconds since the Unix epoch. */
    created: number;
    /** The account that the object belongs to. Only returned if the request is made with a valid Yorlet-Context header. */
    account?: string;
    /** Only returned if the object has been deleted. */
    deleted?: boolean;
    object: "terminal.reader";
    /** The model of the device. */
    device_type: string | null;
    /** Custom label given to the reader for easier identification. */
    label: string;
    /** The location the reader is registered to. */
    location: TerminalLocation | string | DeletedObject;
    /** Serial number of the reader. */
    serial_number: string | null;
  })[];
};

/** Simulate an inbound email */
export type TestHelpersEmailSimulateInboundParams = {
  /** The sender email address. Required when `customer`, `owner`, and `thread` are not set. */
  from?: string;
  /** The provisioned recipient address (id or full address). Defaults to the account’s agent address. Ignored when `thread` is set. */
  to?: string;
  /** Simulate mail from this customer. Uses the customer’s email as the From address. */
  customer?: string;
  /** Simulate mail from this owner. Uses the owner’s email as the From address. */
  owner?: string;
  /** The email subject. */
  subject: string;
  /** The plain-text body. */
  body: string;
  /** Optional HTML body. */
  html?: string;
  /** Optional CC recipients. */
  cc?: string[];
  /** The thread to add this inbound message to. Sets In-Reply-To from the last message on the thread. */
  thread?: string;
};
export type TestHelpersEmailSimulateInboundResponse = Message;

/** Simulate the outcome of a reference */
export type TestHelpersReferenceSimulateOutcomeParams = {
  /** The identifier of the object. */
  id: string;
  /** The simulated outcome to apply to the reference. */
  outcome: "accept" | "consider" | "high_risk";
};
export type TestHelpersReferenceSimulateOutcomeResponse = Reference;

/** Simulate the progression of a subscription */
export type TestHelpersSubscriptionSimulateProgressParams = {
  /** The identifier of the object. */
  id: string;
};
export type TestHelpersSubscriptionSimulateProgressResponse = Subscription;

/** List threads */
export type ThreadsListParams = {
  /** A limit on the number of objects to be returned, between 1 and 50. Defaults to 20. */
  limit?: number;
  /** The page of results to return, starting at 0. The API skips `offset * limit` objects. Use `has_more` on the response to know when to stop. */
  offset?: number;
  /** Specifies which fields in the response should be expanded. */
  expand?: string[];
  /** Fields to include that the object leaves out unless asked for, such as `applicants` on an application. */
  include?: string[];
};
export type ThreadsListResponse = {
  /** Total number of items in the list. */
  count: number;
  /** Whether more items are available. */
  has_more: boolean;
  object: "list";
  data: Thread[];
};

/** List timeline entries */
export type ThreadsListTimelineEntriesParams = {
  /** The identifier of the object. */
  id: string;
  /** A limit on the number of objects to be returned, between 1 and 50. Defaults to 20. */
  limit?: number;
  /** The page of results to return, starting at 0. The API skips `offset * limit` objects. Use `has_more` on the response to know when to stop. */
  offset?: number;
  /** Specifies which fields in the response should be expanded. */
  expand?: string[];
  /** Fields to include that the object leaves out unless asked for, such as `applicants` on an application. */
  include?: string[];
  /** Only return entries of this type, or of any of these types. */
  type?: string | string[];
};
export type ThreadsListTimelineEntriesResponse = {
  /** Total number of items in the list. */
  count: number;
  /** Whether more items are available. */
  has_more: boolean;
  object: "list";
  data: ({
    /** Unique identifier for the object. */
    id: string;
    /** Time at which the object was created. Measured in seconds since the Unix epoch. */
    created: number;
    /** The account that the object belongs to. Only returned if the request is made with a valid Yorlet-Context header. */
    account?: string;
    /** Only returned if the object has been deleted. */
    deleted?: boolean;
    object: "timeline_entry";
    /** The principal that performed this activity. `null` for entries recorded before actor attribution existed. */
    actor: {
      /** The kind of principal that performed the action. */
      type: "user" | "agent" | "api_key" | "system";
      /** Present when `type` is `user`. The user id, or the user object when expanded with `actor.user`. */
      user?: string | {
        /** Unique identifier for the object. */
        id: string;
        /** Time at which the object was created. Measured in seconds since the Unix epoch. */
        created: number;
        /** The account that the object belongs to. Only returned if the request is made with a valid Yorlet-Context header. */
        account?: string;
        /** Only returned if the object has been deleted. */
        deleted?: boolean;
        object: "user";
        email: string;
        name: string | null;
      } | null;
      /** Present when `type` is `agent` or `api_key`. The id of the key that performed the action. */
      key?: string | null;
    } | null;
    /** Present when `type` is `assignee_change`. */
    assignee_change?: {
      /** The previous assignee user id, or `null` if the thread was unassigned. */
      from: string | null;
      /** The assignee user id after the change, or `null` if the thread was unassigned. */
      to: string | null;
    };
    /** Present when `type` is `message`. The message id, or the message object when expanded. */
    message?: string | Record<string, unknown> | null;
    /** When this activity occurred. Measured in seconds since the Unix epoch. */
    occurred_at: number;
    /** Present when `type` is `status_change`. */
    status_change?: {
      /** The previous status, or `null` if none was set. */
      from: "open" | "closed" | null;
      /** The status after the change. */
      to: "open" | "closed";
    };
    /** The thread this entry belongs to. */
    thread: string | Record<string, unknown>;
    /** What this entry records. Channel activity is `message`; `status_change` and `assignee_change` are thread events. */
    type: "message" | "status_change" | "assignee_change";
  })[];
};

/** Retrieve a thread */
export type ThreadsRetrieveParams = {
  /** The identifier of the object. */
  id: string;
  /** Specifies which fields in the response should be expanded. */
  expand?: string[];
  /** Fields to include that the object leaves out unless asked for, such as `applicants` on an application. */
  include?: string[];
};
export type ThreadsRetrieveResponse = Thread | DeletedObject;

/** Update a thread */
export type ThreadsUpdateParams = {
  /** The identifier of the object. */
  id: string;
  /** The user id to assign this thread to, or `null` to unassign. */
  assignee?: string | null;
  /** Whether the thread is open or closed. */
  status?: "open" | "closed";
};
export type ThreadsUpdateResponse = Thread;

/** Cancel a transaction */
export type TransactionsCancelParams = {
  /** The identifier of the object. */
  id: string;
  /** The reason for cancelling the transaction. */
  cancellation_reason?: string;
};
export type TransactionsCancelResponse = Transaction;

/** Confirm a transaction */
export type TransactionsConfirmParams = {
  /** The identifier of the object. */
  id: string;
  /** The consumer user link to associate with the transaction. */
  consumer_user_link?: string | null;
  /** Set to true to indicate the customer is not in the checkout flow. */
  off_session?: boolean;
  /** The ID of the payment method to use to confirm the transaction. */
  payment_method?: string;
  /** The payment method types allowed for this transaction. */
  payment_method_types?: ("autogiro" | "bacs_debit" | "card" | "card_present" | "bank_transfer" | "direct_transfer" | "gbp_credit_transfer" | "pay_by_bank" | "sepa_debit")[];
  /** The URL to redirect the user to if the transaction requires additional action to complete. */
  return_url?: string;
};
export type TransactionsConfirmResponse = Transaction;

/** Create a transaction */
export type TransactionsCreateParams = {
  /** The ID of the application the transaction is for. */
  application?: string | null;
  /** The application payment type. Only allowed if the supplied application is open. */
  application_payment_type?: "advance_rent" | "deposit" | "holding_fee" | "partial_payment" | null;
  /** The amount to charge. Should be a positive integer in the smallest currency unit (e.g. 100 for £1.00). The amount is required if you do not supply an application and application_payment_type. */
  amount?: number | null;
  /** Controls when the funds will be captured from the customer. */
  capture_method?: "automatic" | "manual";
  /** Set to true to attempt to confirm this transaction immediately. */
  confirm?: boolean;
  /** Three-letter ISO currency code, in lowercase. Must be a supported currency. */
  currency?: "gbp" | "eur" | "usd" | null;
  /** A hash containing information about the customer balance options. */
  customer_balance?: {
    /** Whether to apply the transaction amount to the customer's balance. */
    apply: boolean;
    /** A description of the transaction to be applied to the customer's balance. */
    description?: string;
  };
  /** The ID of the customer the transaction is for. */
  customer: string;
  /** An arbitrary string attached to the object. Often useful for displaying to users. */
  description?: string;
  /** The ID of the invoice this transaction is intended to pay. */
  invoice?: string | null;
  /** Set of key-value pairs that you can attach to an object. This can be useful for storing additional information about the object in a structured format. */
  metadata?: Record<string, unknown>;
  /** Set to true to indicate the customer is not in the checkout flow. */
  off_session?: boolean;
  /** The ID of the payment method to use for this transaction. */
  payment_method?: string | null;
  /** The payment method types allowed for this transaction. */
  payment_method_types: ("autogiro" | "bacs_debit" | "card" | "card_present" | "bank_transfer" | "direct_transfer" | "gbp_credit_transfer" | "pay_by_bank" | "sepa_debit")[];
  /** The reporting type of the transaction. Only allowed if you don't supply an application ID. */
  reporting_type?: "advance_rent" | "charge" | "deposit" | "holding_fee" | "rent" | null;
  /** The URL to redirect the user to if the transaction requires additional action to complete. */
  return_url?: string;
  /** Whether to send a receipt email to the customer after the transaction succeeds. */
  send_receipt_email?: boolean;
  /** The statement descriptor that will appear on customers bank statement. Only allowed if you don't supply an application payment type. */
  statement_descriptor?: string | null;
  /** The ID of the unit. Only allowed if you don't supply an application ID. */
  unit?: string | null;
  /** The workspace the transaction belongs to. */
  workspace?: string;
};
export type TransactionsCreateResponse = Transaction;

/** List all transactions */
export type TransactionsListParams = {
  /** A limit on the number of objects to be returned, between 1 and 50. Defaults to 20. */
  limit?: number;
  /** The page of results to return, starting at 0. The API skips `offset * limit` objects. Use `has_more` on the response to know when to stop. */
  offset?: number;
  /** Specifies which fields in the response should be expanded. */
  expand?: string[];
  /** Fields to include that the object leaves out unless asked for, such as `applicants` on an application. */
  include?: string[];
};
export type TransactionsListResponse = {
  /** Total number of items in the list. */
  count: number;
  /** Whether more items are available. */
  has_more: boolean;
  object: "list";
  data: Transaction[];
};

/** Resend a receipt for a transaction */
export type TransactionsResendReceiptParams = {
  /** The identifier of the object. */
  id: string;
};
export type TransactionsResendReceiptResponse = Transaction;

/** Retrieve a transaction */
export type TransactionsRetrieveParams = {
  /** The identifier of the object. */
  id: string;
  /** Specifies which fields in the response should be expanded. */
  expand?: string[];
  /** Fields to include that the object leaves out unless asked for, such as `applicants` on an application. */
  include?: string[];
};
export type TransactionsRetrieveResponse = Transaction | DeletedObject;

/** Terminal handoff for a transaction */
export type TransactionsTerminalHandoffParams = {
  /** The identifier of the object. */
  id: string;
  /** The ID of the terminal reader to hand off the transaction to. */
  reader: string;
};
export type TransactionsTerminalHandoffResponse = Transaction;

/** Update a transaction */
export type TransactionsUpdateParams = {
  /** The identifier of the object. */
  id: string;
  /** An arbitrary string attached to the object. Often useful for displaying to users. */
  description?: string;
  /** The payment method types allowed for this transaction. */
  payment_method_types?: ("autogiro" | "bacs_debit" | "card" | "card_present" | "bank_transfer" | "direct_transfer" | "gbp_credit_transfer" | "pay_by_bank" | "sepa_debit")[];
  /** Set of key-value pairs that you can attach to an object. This can be useful for storing additional information about the object in a structured format. */
  metadata?: Record<string, unknown>;
};
export type TransactionsUpdateResponse = Transaction;

/** Create a transfer */
export type TransfersCreateParams = {
  /** Whether to apply unit-specific fees to the transfer. */
  apply_unit_fees?: boolean;
  /** A positive integer representing the amount to transfer, in the smallest currency unit. */
  amount: number;
  /** Three-letter ISO currency code, in lowercase. Must be a supported currency. */
  currency: "gbp" | "usd" | "eur" | "sek";
  /** An arbitrary string attached to the object. Often useful for displaying to users. */
  description?: string;
  /** The ID of the destination owner the funds are transferred to. */
  destination: string;
  /** Set of key-value pairs that you can attach to an object. This can be useful for storing additional information about the object in a structured format. */
  metadata?: Record<string, string> | null;
  /** Additional data to apply to the resulting owner payment. */
  owner_payment_data?: {
    /** The period the resulting owner payment covers. */
    period?: {
      /** The end of the period the resulting owner payment covers. */
      end: number;
      /** The start of the period the resulting owner payment covers. */
      start: number;
    } | null;
  };
  /** The reporting type used to categorize the transfer. */
  reporting_type?: "charge" | "rent" | "deposit" | "other";
  /** The ID of the source transaction the transfer is associated with. */
  source_transaction?: string;
  /** The ID of the unit the transfer is associated with. */
  unit?: string;
};
export type TransfersCreateResponse = Transfer;

/** List all transfers */
export type TransfersListParams = {
  /** A limit on the number of objects to be returned, between 1 and 50. Defaults to 20. */
  limit?: number;
  /** The page of results to return, starting at 0. The API skips `offset * limit` objects. Use `has_more` on the response to know when to stop. */
  offset?: number;
  /** Specifies which fields in the response should be expanded. */
  expand?: string[];
  /** Fields to include that the object leaves out unless asked for, such as `applicants` on an application. */
  include?: string[];
};
export type TransfersListResponse = {
  /** Total number of items in the list. */
  count: number;
  /** Whether more items are available. */
  has_more: boolean;
  object: "list";
  data: Transfer[];
};

/** Retrieve a transfer */
export type TransfersRetrieveParams = {
  /** The identifier of the object. */
  id: string;
  /** Specifies which fields in the response should be expanded. */
  expand?: string[];
  /** Fields to include that the object leaves out unless asked for, such as `applicants` on an application. */
  include?: string[];
};
export type TransfersRetrieveResponse = Transfer | DeletedObject;

/** Create a transfer reversal */
export type TransfersReversalsCreateParams = {
  /** The identifier of the transfer. */
  transferId: string;
  /** The amount to reverse, in the smallest currency unit. */
  amount: number;
  /** An arbitrary string attached to the reversal. Often useful for displaying to users. */
  description: string | null;
  /** Set of key-value pairs that you can attach to an object. This can be useful for storing additional information about the object in a structured format. */
  metadata?: Record<string, string> | null;
};
export type TransfersReversalsCreateResponse = TransferReversal;

/** List all transfer reversals */
export type TransfersReversalsListParams = {
  /** The identifier of the transfer. */
  transferId: string;
  /** A limit on the number of objects to be returned, between 1 and 50. Defaults to 20. */
  limit?: number;
  /** The page of results to return, starting at 0. The API skips `offset * limit` objects. Use `has_more` on the response to know when to stop. */
  offset?: number;
  /** Specifies which fields in the response should be expanded. */
  expand?: string[];
  /** Fields to include that the object leaves out unless asked for, such as `applicants` on an application. */
  include?: string[];
};
export type TransfersReversalsListResponse = {
  /** Total number of items in the list. */
  count: number;
  /** Whether more items are available. */
  has_more: boolean;
  object: "list";
  data: TransferReversal[];
};

/** Retrieve a transfer reversal */
export type TransfersReversalsRetrieveParams = {
  /** The identifier of the transfer. */
  transferId: string;
  /** The identifier of the object. */
  id: string;
  /** Specifies which fields in the response should be expanded. */
  expand?: string[];
  /** Fields to include that the object leaves out unless asked for, such as `applicants` on an application. */
  include?: string[];
};
export type TransfersReversalsRetrieveResponse = TransferReversal | DeletedObject;

/** Update a transfer reversal */
export type TransfersReversalsUpdateParams = {
  /** The identifier of the transfer. */
  transferId: string;
  /** The identifier of the object. */
  id: string;
  /** Set of key-value pairs that you can attach to an object. This can be useful for storing additional information about the object in a structured format. */
  metadata?: Record<string, string> | null;
};
export type TransfersReversalsUpdateResponse = TransferReversal;

/** Update a transfer */
export type TransfersUpdateParams = {
  /** The identifier of the object. */
  id: string;
  /** An arbitrary string attached to the object. Often useful for displaying to users. */
  description?: string;
  /** Set of key-value pairs that you can attach to an object. This can be useful for storing additional information about the object in a structured format. */
  metadata?: Record<string, string> | null;
};
export type TransfersUpdateResponse = Transfer;

/** Create a unit group */
export type UnitGroupsCreateParams = {
  /** The ID of the building the unit group belongs to. */
  building: string;
  /** The name of the unit group. */
  name: string;
  /** An arbitrary description attached to the unit group. */
  description?: string | null;
  /** Set of key-value pairs that you can attach to an object. This can be useful for storing additional information about the object in a structured format. */
  metadata?: Record<string, string> | null;
};
export type UnitGroupsCreateResponse = UnitGroup;

/** Delete a unit group */
export type UnitGroupsDeleteParams = {
  /** The identifier of the object. */
  id: string;
};
export type UnitGroupsDeleteResponse = DeletedObject;

/** List all unit groups */
export type UnitGroupsListParams = {
  /** A limit on the number of objects to be returned, between 1 and 50. Defaults to 20. */
  limit?: number;
  /** The page of results to return, starting at 0. The API skips `offset * limit` objects. Use `has_more` on the response to know when to stop. */
  offset?: number;
  /** Specifies which fields in the response should be expanded. */
  expand?: string[];
  /** Fields to include that the object leaves out unless asked for, such as `applicants` on an application. */
  include?: string[];
};
export type UnitGroupsListResponse = {
  /** Total number of items in the list. */
  count: number;
  /** Whether more items are available. */
  has_more: boolean;
  object: "list";
  data: UnitGroup[];
};

/** Retrieve a unit group */
export type UnitGroupsRetrieveParams = {
  /** The identifier of the object. */
  id: string;
  /** Specifies which fields in the response should be expanded. */
  expand?: string[];
  /** Fields to include that the object leaves out unless asked for, such as `applicants` on an application. */
  include?: string[];
};
export type UnitGroupsRetrieveResponse = UnitGroup | DeletedObject;

/** Update a unit group */
export type UnitGroupsUpdateParams = {
  /** The identifier of the object. */
  id: string;
  /** The name of the unit group. */
  name?: string;
  /** An arbitrary description attached to the unit group. */
  description?: string | null;
  /** Set of key-value pairs that you can attach to an object. This can be useful for storing additional information about the object in a structured format. */
  metadata?: Record<string, string> | null;
};
export type UnitGroupsUpdateResponse = UnitGroup;

/** List all unit owners */
export type UnitOwnersListParams = {
  /** A limit on the number of objects to be returned, between 1 and 50. Defaults to 20. */
  limit?: number;
  /** The page of results to return, starting at 0. The API skips `offset * limit` objects. Use `has_more` on the response to know when to stop. */
  offset?: number;
  /** Specifies which fields in the response should be expanded. */
  expand?: string[];
  /** Fields to include that the object leaves out unless asked for, such as `applicants` on an application. */
  include?: string[];
};
export type UnitOwnersListResponse = {
  /** Total number of items in the list. */
  count: number;
  /** Whether more items are available. */
  has_more: boolean;
  object: "list";
  data: ({
    /** Unique identifier for the object. */
    id: string;
    /** Time at which the object was created. Measured in seconds since the Unix epoch. */
    created: number;
    /** The account that the object belongs to. Only returned if the request is made with a valid Yorlet-Context header. */
    account?: string;
    /** Only returned if the object has been deleted. */
    deleted?: boolean;
    object: "unit_owner";
    /** The time at which the ownership became active. */
    active_at?: number | null;
    /** The time at which the ownership was archived. */
    archived_at?: number | null;
    /** The ID of the user the unit ownership is assigned to. */
    assignee?: string | null;
    /** Blind delivery details for the unit ownership. */
    blind_delivery?: Record<string, unknown>;
    /** The ID of the contract associated with the unit ownership. */
    contract?: string | null;
    /** An arbitrary description attached to the unit ownership. */
    description?: string | null;
    /** The external account funds for this ownership are paid out to. */
    external_account?: string | Record<string, unknown> | null;
    /** The time at which the unit ownership should be followed up on. */
    follow_up?: number | null;
    /** Furniture delivery details for the unit ownership. */
    furniture_delivery?: Record<string, unknown>;
    /** Set of key-value pairs that you can attach to an object. This can be useful for storing additional information about the object in a structured format. */
    metadata?: Record<string, string> | null;
    /** The current negotiating status for the unit ownership. */
    negotiating_status?: string | null;
    /** The owner that holds the unit. */
    owner: string | Record<string, unknown>;
    /** Details of why and when the unit ownership ended. `null` while the ownership is still active. */
    ownership_ended?: {
      /** The time at which the unit ownership ended. */
      at: number | null;
      /** The reason the unit ownership ended. */
      reason: "lost_instruction" | "sold_unit" | "moved_in" | "lost_negotiation" | "other" | null;
      /** A free-form description of why the unit ownership ended. */
      description: string | null;
    } | null;
    /** The time at which the unit ownership started. */
    ownership_started_at?: number | null;
    /** The percentage of the unit owned by this owner. */
    percent_ownership?: number | null;
    /** The time at which the unit ownership entered a pending contract state. */
    pending_contract_at?: number | null;
    /** The time at which the unit ownership contract was signed. */
    signed_at?: number | null;
    /** The status of the unit ownership. */
    status?: "active" | "archived" | "negotiating" | "pending" | "pending_contract_generation" | "pending_contract" | "signed";
    /** Details of the owner's acceptance of the terms of service. */
    tos_acceptance?: {
      /** The time at which the terms of service were accepted. */
      date: number | null;
      /** The IP address from which the terms of service were accepted. */
      ip: string | null;
    };
    /** The unit the ownership is associated with. */
    unit: string | Record<string, unknown>;
  })[];
};

/** Update a unit owner */
export type UnitOwnersUpdateParams = {
  /** The identifier of the object. */
  id: string;
  /** The ID of the user the unit ownership is assigned to. */
  assignee?: string | null;
  /** Blind delivery details for the unit ownership. */
  blind_delivery?: {
    /** The due date for the blind delivery. */
    due_date?: number | null;
    /** The reason the blind delivery failed. */
    failure_reason?: string | null;
    /** The supplier carrying out the blind delivery. */
    supplier?: string | null;
    /** The status of the blind delivery. */
    status?: string;
  };
  /** An arbitrary description attached to the unit ownership. */
  description?: string | null;
  /** The ID of the external account funds for this ownership are paid out to. */
  external_account?: string | null;
  /** The time at which the unit ownership should be followed up on. */
  follow_up?: number | null;
  /** Furniture delivery details for the unit ownership. */
  furniture_delivery?: {
    /** The due date for the furniture delivery. */
    due_date?: number | null;
    /** The reason the furniture delivery failed. */
    failure_reason?: string | null;
    /** The supplier carrying out the furniture delivery. */
    supplier?: string | null;
    /** The status of the furniture delivery. */
    status?: string;
  };
  /** Set of key-value pairs that you can attach to an object. This can be useful for storing additional information about the object in a structured format. */
  metadata?: Record<string, string> | null;
  /** The current negotiating status for the unit ownership. */
  negotiating_status?: "contacted" | "no_details" | "not_likely" | "not_responding" | "ready_to_sign" | "undecided" | null;
};
export type UnitOwnersUpdateResponse = {
  /** Unique identifier for the object. */
  id: string;
  /** Time at which the object was created. Measured in seconds since the Unix epoch. */
  created: number;
  /** The account that the object belongs to. Only returned if the request is made with a valid Yorlet-Context header. */
  account?: string;
  /** Only returned if the object has been deleted. */
  deleted?: boolean;
  object: "unit_owner";
  /** The time at which the ownership became active. */
  active_at?: number | null;
  /** The time at which the ownership was archived. */
  archived_at?: number | null;
  /** The ID of the user the unit ownership is assigned to. */
  assignee?: string | null;
  /** Blind delivery details for the unit ownership. */
  blind_delivery?: Record<string, unknown>;
  /** The ID of the contract associated with the unit ownership. */
  contract?: string | null;
  /** An arbitrary description attached to the unit ownership. */
  description?: string | null;
  /** The external account funds for this ownership are paid out to. */
  external_account?: string | Record<string, unknown> | null;
  /** The time at which the unit ownership should be followed up on. */
  follow_up?: number | null;
  /** Furniture delivery details for the unit ownership. */
  furniture_delivery?: Record<string, unknown>;
  /** Set of key-value pairs that you can attach to an object. This can be useful for storing additional information about the object in a structured format. */
  metadata?: Record<string, string> | null;
  /** The current negotiating status for the unit ownership. */
  negotiating_status?: string | null;
  /** The owner that holds the unit. */
  owner: string | Record<string, unknown>;
  /** Details of why and when the unit ownership ended. `null` while the ownership is still active. */
  ownership_ended?: {
    /** The time at which the unit ownership ended. */
    at: number | null;
    /** The reason the unit ownership ended. */
    reason: "lost_instruction" | "sold_unit" | "moved_in" | "lost_negotiation" | "other" | null;
    /** A free-form description of why the unit ownership ended. */
    description: string | null;
  } | null;
  /** The time at which the unit ownership started. */
  ownership_started_at?: number | null;
  /** The percentage of the unit owned by this owner. */
  percent_ownership?: number | null;
  /** The time at which the unit ownership entered a pending contract state. */
  pending_contract_at?: number | null;
  /** The time at which the unit ownership contract was signed. */
  signed_at?: number | null;
  /** The status of the unit ownership. */
  status?: "active" | "archived" | "negotiating" | "pending" | "pending_contract_generation" | "pending_contract" | "signed";
  /** Details of the owner's acceptance of the terms of service. */
  tos_acceptance?: {
    /** The time at which the terms of service were accepted. */
    date: number | null;
    /** The IP address from which the terms of service were accepted. */
    ip: string | null;
  };
  /** The unit the ownership is associated with. */
  unit: string | Record<string, unknown>;
};

/** Apply for a unit */
export type UnitsApplyParams = {
  /** The identifier of the object. */
  id: string;
  /** The lead applicant the application is created for. */
  applicant: {
    /** The email address of the applicant. */
    email: string;
    /** The name of the applicant. */
    name: string;
    /** The phone number of the applicant. */
    phone?: string | null;
  };
  /** The identifier of the lead enquiry the application is being started from. The enquiry is moved to the `application` stage. */
  enquiry?: string | null;
  /** The date the applicant wants the tenancy to start. Cannot be before the date the unit is available from. */
  start_date: number;
};
export type UnitsApplyResponse = Application;

/** Create a unit */
export type UnitsCreateParams = {
  /** The ID of the building the unit belongs to. */
  building?: string | null;
  /** Building details used to create a new building alongside the unit. */
  building_data?: {
    /** Whether the building is currently active. */
    active?: boolean;
    /** The physical address of the building. */
    address?: {
      line1?: string;
      line2?: string;
      city?: string;
      /** Two-letter ISO 3166-1 alpha-2 country code. */
      country: string;
      postal_code?: string;
      state?: string | null;
    };
    /** Three-letter ISO currency code, in lowercase. Must be a supported currency. */
    currency?: "gbp" | "usd" | "eur" | "sek";
    /** An arbitrary description attached to the building. */
    description?: string | null;
    /** Marketing details displayed for the building. */
    marketing?: {
      /** The ID of the file used as the featured photo for the building. */
      featured_photo?: string | null;
      /** IDs of additional photos used to market the building. */
      photos?: string[];
    };
    /** Set of key-value pairs that you can attach to an object. This can be useful for storing additional information about the object in a structured format. */
    metadata?: Record<string, string> | null;
    /** The name of the building. */
    name?: string;
    /** Whether the building is treated as a single unit. */
    single_unit?: boolean;
    /** The type of the building. */
    type?: "block_management" | "commercial" | "residential" | "student";
    /** Default fees applied to units in this building. */
    unit_fees?: {
      /** The default management fee charged to landlords for units in the building. */
      management_fee: number | null;
      /** The fixed management fee amount, in the smallest currency unit, when using a `fixed` fee type. */
      management_fee_amount: number | null;
      /** An optional discount applied to the management fee. `percent_off` is required unless a discount is already set, in which case an omitted field keeps its current value. Set to `null` to remove the discount. */
      management_fee_discount?: {
        /** The timestamp at which the management fee discount ends. Set to `null` for a discount that never ends. */
        end?: number | null;
        /** The percentage discount applied to the management fee. */
        percent_off?: number;
      } | null;
      /** How the management fee is calculated. */
      management_fee_type?: "percentage" | "fixed";
      /** The default renewal fee charged to landlords for units in the building. */
      renewal_fee: number | null;
      /** The default rent review fee charged to landlords for units in the building. */
      rent_review_fee: number | null;
      /** The default tax rate applied to fees charged to landlords for units in the building. */
      tax: number | null;
      /** Whether the default tax rate is inclusive or exclusive of the fee amount. */
      tax_behavior?: "exclusive" | "inclusive";
      /** The default tenant find fee charged to landlords for units in the building. */
      tenant_find_fee: number | null;
    };
    /** Weekly viewing hours for this building. Omit to leave unchanged. `null` inherits the account viewing calendar. */
    viewings_availability?: Record<string, {
      /** The end time of the slot. */
      end_time: string;
      /** The start time of the slot. */
      start_time: string;
    }[]> | null;
    /** Whether bookings from this building's public viewing link need confirmation. Omit to leave unchanged. `null` inherits the account setting. */
    viewings_require_confirmation?: boolean | null;
  };
  /** The default currency for the unit. */
  currency: string;
  /** The name of the unit. */
  name: string;
  /** The physical address of the unit. */
  address?: {
    line1?: string;
    line2?: string;
    city?: string;
    /** Two-letter ISO 3166-1 alpha-2 country code. */
    country: string;
    postal_code?: string;
    state?: string | null;
  };
  /** An alternate postal code to use for the unit. */
  alternate_postal_code?: string | null;
  /** The ID of the user the unit is assigned to. */
  assignee?: string | null;
  /** The date the unit is available from. */
  available_from?: number | null;
  /** The number of bathrooms in the unit. */
  bathrooms?: number | null;
  /** The number of bedrooms in the unit. */
  bedrooms?: number | null;
  compliance?: {
    /** The ID of the file containing the EPC certificate. */
    epc?: string | null;
    /** The date at which the EPC certificate expires. */
    epc_expires_at?: number | null;
    /** The ID of the file containing the electric safety certificate. */
    electric_safety?: string | null;
    /** The date at which the electric safety certificate expires. */
    electric_safety_expires_at?: number | null;
    /** The ID of the file containing the gas safety certificate. */
    gas_safety?: string | null;
    /** The date at which the gas safety certificate expires. */
    gas_safety_expires_at?: number | null;
    /** Whether a gas safety certificate is required for the unit. */
    gas_safety_required?: boolean | null;
  } | null;
  /** The expected completion date of the unit. */
  completion_date?: number | null;
  /** The address used on contracts for the unit. */
  contract_address?: string | null;
  /** Per-currency options for the unit, keyed by ISO currency code. */
  currency_options?: Record<string, {
    /** The deposit amount, in the smallest currency unit. */
    deposit_amount: number | null;
    /** The rent amount, in the smallest currency unit. */
    rent_amount: number | null;
    /** The tax percentage applied to the rent. */
    rent_tax_percent?: number | null;
  }> | null;
  /** The default deposit, in the smallest currency unit, charged for the unit. */
  default_deposit?: number | null;
  /** The default monthly rent, in the smallest currency unit, for the unit. */
  default_price?: number | null;
  /** The ID of the default tax rate applied to the rent for the unit. */
  default_rent_tax_rate?: string | null;
  features?: {
    /** The orientation of the unit. */
    aspect?: "n" | "s" | "e" | "w" | "ne" | "nw" | "se" | "sw" | "corner" | null;
    /** Whether the unit has a balcony. */
    balcony?: boolean | null;
    /** Whether the unit is pet-friendly. */
    pet_friendly?: boolean | null;
    /** A description of the view from the unit. */
    view?: string | null;
    /** The minimum term, expressed as an ISO 8601 duration, for the unit. */
    min_term?: string | null;
  } | null;
  /** Fee overrides for the unit. Defaults to the fees on the building when not set. */
  fees?: {
    /** The management fee charged to landlords for the unit. */
    management_fee?: number | null;
    /** The fixed management fee amount, in the smallest currency unit, when using a `fixed` fee type. */
    management_fee_amount?: number | null;
    /** An optional discount applied to the management fee. `percent_off` is required unless a discount is already set, in which case an omitted field keeps its current value. Set to `null` to remove the discount. */
    management_fee_discount?: {
      /** The timestamp at which the management fee discount ends. Set to `null` for a discount that never ends. */
      end?: number | null;
      /** The percentage discount applied to the management fee. */
      percent_off?: number;
    } | null;
    /** How the management fee is calculated. */
    management_fee_type?: "percentage" | "fixed";
    /** The renewal fee charged to landlords for the unit. */
    renewal_fee?: number | null;
    /** The rent review fee charged to landlords for the unit. */
    rent_review_fee?: number | null;
    /** Whether to send a notification email to landlords when the fees are updated. */
    send_update_email?: boolean;
    /** The tax rate applied to fees charged to landlords for the unit. */
    tax?: number | null;
    /** Whether the tax rate is inclusive or exclusive of the fee amount. */
    tax_behavior?: "exclusive" | "inclusive";
    /** The tenant find fee charged to landlords for the unit. */
    tenant_find_fee?: number | null;
  };
  /** The floor the unit is on. */
  floor?: number | null;
  /** Whether the unit is furnished. */
  furnished?: boolean | null;
  /** The spend threshold, in the smallest currency unit, above which maintenance requires owner approval. */
  maintenance_threshold?: number | null;
  /** The management type for the unit. */
  management_type?: "fully_managed" | "let_only" | "rent_collection";
  /** Set of key-value pairs that you can attach to an object. This can be useful for storing additional information about the object in a structured format. */
  metadata?: Record<string, string> | null;
  /** The reason the unit is offline. */
  offline_reason?: string | null;
  /** Owners to attach to the unit on creation. */
  owners?: ({
    /** The ID of the owner to attach to the unit. */
    owner: string;
    /** The ID of the contract to use for the owner on this unit. */
    contract?: string | null;
    /** The percentage of ownership this owner holds in the unit. */
    percent_ownership?: number | null;
  })[] | null;
  /** The plot number of the unit. */
  plot_number?: string | null;
  /** An arbitrary reference attached to the unit. */
  reference?: string | null;
  rent?: {
    /** The default monthly rent, in the smallest currency unit. */
    default?: number | null;
    /** The maximum monthly rent the unit will be advertised at. */
    maximum?: number | null;
    /** The minimum monthly rent the unit will be advertised at. */
    minimum?: number | null;
    /** The tax percentage applied to the rent. */
    tax_percent?: number | null;
  } | null;
  sales?: {
    /** The last purchase price of the unit, in the smallest currency unit. */
    last_purchase_price?: number | null;
  } | null;
  /** The size of the unit in square feet. */
  square_foot?: number | null;
  /** The size of the unit in square metres. */
  square_metre?: number | null;
  /** The status of the unit. */
  status?: "available" | "maintenance" | "offline" | "unmanaged";
  /** The ID of the unit group the unit belongs to. */
  unit_group?: string | null;
  /** The ID of the workspace to attach the unit to. */
  workspace?: string | null;
};
export type UnitsCreateResponse = Unit;

/** Delete a unit */
export type UnitsDeleteParams = {
  /** The identifier of the object. */
  id: string;
};
export type UnitsDeleteResponse = DeletedObject;

/** Hold a unit back from the market */
export type UnitsHoldParams = {
  /** The identifier of the object. */
  id: string;
  /** Why the unit is being held back from the market. */
  reason: "works" | "owner_instruction" | "eviction" | "other";
};
export type UnitsHoldResponse = Unit;

/** List all units */
export type UnitsListParams = {
  /** A limit on the number of objects to be returned, between 1 and 50. Defaults to 20. */
  limit?: number;
  /** The page of results to return, starting at 0. The API skips `offset * limit` objects. Use `has_more` on the response to know when to stop. */
  offset?: number;
  /** Specifies which fields in the response should be expanded. */
  expand?: string[];
  /** Fields to include that the object leaves out unless asked for, such as `applicants` on an application. */
  include?: string[];
};
export type UnitsListResponse = {
  /** Total number of items in the list. */
  count: number;
  /** Whether more items are available. */
  has_more: boolean;
  object: "list";
  data: Unit[];
};

/** Release a unit to the market */
export type UnitsReleaseParams = {
  /** The identifier of the object. */
  id: string;
  /** The date the unit is available to let from. Defaults to the date already on the unit, which the tenancy lifecycle keeps in step with the outgoing tenancy. */
  available_from?: number | null;
};
export type UnitsReleaseResponse = Unit;

/** Retrieve a unit */
export type UnitsRetrieveParams = {
  /** The identifier of the object. */
  id: string;
  /** Specifies which fields in the response should be expanded. */
  expand?: string[];
  /** Fields to include that the object leaves out unless asked for, such as `applicants` on an application. */
  include?: string[];
};
export type UnitsRetrieveResponse = Unit | DeletedObject;

/** Update a unit */
export type UnitsUpdateParams = {
  /** The identifier of the object. */
  id: string;
  /** The physical address of the unit. */
  address?: {
    line1?: string | null;
    line2?: string | null;
    city?: string | null;
    country?: string | null;
    postal_code?: string | null;
    state?: string | null;
  };
  /** An alternate postal code to use for the unit. */
  alternate_postal_code?: string | null;
  /** Whether the unit has been archived. */
  archived?: boolean;
  /** The ID of the user the unit is assigned to. */
  assignee?: string | null;
  /** The date the unit is available from. */
  available_from?: number | null;
  /** The number of bathrooms in the unit. */
  bathrooms?: number | null;
  /** The number of bedrooms in the unit. */
  bedrooms?: number | null;
  /** The expected completion date of the unit. */
  completion_date?: number | null;
  /** Compliance details for the unit. */
  compliance?: {
    /** The ID of the file containing the EPC certificate. */
    epc?: string | null;
    /** The date at which the EPC certificate expires. */
    epc_expires_at?: number | null;
    /** The ID of the file containing the electric safety certificate. */
    electric_safety?: string | null;
    /** The date at which the electric safety certificate expires. */
    electric_safety_expires_at?: number | null;
    /** The ID of the file containing the gas safety certificate. */
    gas_safety?: string | null;
    /** The date at which the gas safety certificate expires. */
    gas_safety_expires_at?: number | null;
    /** Whether a gas safety certificate is required for the unit. */
    gas_safety_required?: boolean | null;
    /** Whether to send a notification email to relevant parties when compliance is updated. */
    send_email?: boolean;
  };
  /** The address used on contracts for the unit. */
  contract_address?: string | null;
  /** Per-currency options for the unit, keyed by ISO currency code. */
  currency_options?: Record<string, {
    /** The deposit amount, in the smallest currency unit. */
    deposit_amount: number | null;
    /** The rent amount, in the smallest currency unit. */
    rent_amount: number | null;
    /** The tax percentage applied to the rent. */
    rent_tax_percent?: number | null;
  }> | null;
  /** A custom postal code to use for the unit. */
  custom_postal_code?: string | null;
  /** The default deposit, in the smallest currency unit, charged for the unit. */
  default_deposit?: number | null;
  /** The default monthly rent, in the smallest currency unit, for the unit. */
  default_price?: number | null;
  /** The ID of the default tax rate applied to the rent for the unit. */
  default_rent_tax_rate?: string | null;
  features?: {
    /** The orientation of the unit. */
    aspect?: "n" | "s" | "e" | "w" | "ne" | "nw" | "se" | "sw" | "corner" | null;
    /** Whether the unit has a balcony. */
    balcony?: boolean | null;
    /** Whether the unit is pet-friendly. */
    pet_friendly?: boolean | null;
    /** A description of the view from the unit. */
    view?: string | null;
    /** The minimum term, expressed as an ISO 8601 duration, for the unit. */
    min_term?: string | null;
  } | null;
  /** Fee overrides for the unit. Defaults to the fees on the building when not set. */
  fees?: {
    /** The management fee charged to landlords for the unit. */
    management_fee?: number | null;
    /** The fixed management fee amount, in the smallest currency unit, when using a `fixed` fee type. */
    management_fee_amount?: number | null;
    /** An optional discount applied to the management fee. `percent_off` is required unless a discount is already set, in which case an omitted field keeps its current value. Set to `null` to remove the discount. */
    management_fee_discount?: {
      /** The timestamp at which the management fee discount ends. Set to `null` for a discount that never ends. */
      end?: number | null;
      /** The percentage discount applied to the management fee. */
      percent_off?: number;
    } | null;
    /** How the management fee is calculated. */
    management_fee_type?: "percentage" | "fixed";
    /** The renewal fee charged to landlords for the unit. */
    renewal_fee?: number | null;
    /** The rent review fee charged to landlords for the unit. */
    rent_review_fee?: number | null;
    /** Whether to send a notification email to landlords when the fees are updated. */
    send_update_email?: boolean;
    /** The tax rate applied to fees charged to landlords for the unit. */
    tax?: number | null;
    /** Whether the tax rate is inclusive or exclusive of the fee amount. */
    tax_behavior?: "exclusive" | "inclusive";
    /** The tenant find fee charged to landlords for the unit. */
    tenant_find_fee?: number | null;
  };
  /** The floor the unit is on. */
  floor?: number | null;
  /** Whether the unit is furnished. */
  furnished?: boolean | null;
  /** The spend threshold, in the smallest currency unit, above which maintenance requires owner approval. */
  maintenance_threshold?: number | null;
  /** The management type for the unit. */
  management_type?: "fully_managed" | "let_only" | "rent_collection";
  /** Set of key-value pairs that you can attach to an object. This can be useful for storing additional information about the object in a structured format. */
  metadata?: Record<string, string> | null;
  /** The name of the unit. */
  name?: string;
  /** The reason the unit is offline. */
  offline_reason?: string | null;
  /** Owners to attach to the unit. */
  owners?: ({
    /** The ID of the owner to attach to the unit. */
    owner: string;
    /** The ID of the contract to use for the owner on this unit. */
    contract?: string | null;
    /** The percentage of ownership this owner holds in the unit. */
    percent_ownership?: number | null;
  })[] | null;
  /** Controls how the previous unit ownership is ended when `owners` is changed. */
  ownership_change?: {
    /** The time at which the previous unit ownership ended. */
    ended_at?: number | null;
    /** The reason the previous unit ownership ended. */
    ended_reason?: "lost_instruction" | "sold_unit" | "moved_in" | "lost_negotiation" | "other";
    /** A free-form description of why the previous unit ownership ended. */
    ended_description?: string | null;
    /** Whether to send a notice to the previous owners when the unit ownership ends. */
    send_notice?: boolean;
    /** When true, owners in `owners` who already held (non-archived) ownership of this unit will retain details from their previous unit ownership record, such as their bank account, assignee, and delivery information, instead of starting fresh. Has no effect for owners who are newly attached to the unit. */
    retain_owner_details?: boolean;
  };
  /** The plot number of the unit. */
  plot_number?: string | null;
  /** An arbitrary reference attached to the unit. */
  reference?: string | null;
  rent?: {
    /** The default monthly rent, in the smallest currency unit. */
    default?: number | null;
    /** The maximum monthly rent the unit will be advertised at. */
    maximum?: number | null;
    /** The minimum monthly rent the unit will be advertised at. */
    minimum?: number | null;
    /** The tax percentage applied to the rent. */
    tax_percent?: number | null;
  } | null;
  sales?: {
    /** The last purchase price of the unit, in the smallest currency unit. */
    last_purchase_price?: number | null;
  } | null;
  /** The size of the unit in square feet. */
  square_foot?: number | null;
  /** The size of the unit in square metres. */
  square_metre?: number | null;
  /** The status of the unit. */
  status?: "available" | "maintenance" | "offline" | "unmanaged";
  /** The ID of the unit group the unit belongs to. */
  unit_group?: string | null;
};
export type UnitsUpdateResponse = Unit;

/** Create a verification session */
export type VerificationSessionsCreateParams = {
  /** Set of key-value pairs that you can attach to the object. */
  metadata?: Record<string, string> | null;
  /** A client reference identifier to attach to the verification session. */
  client_reference_id?: string;
  /** Options to apply to the verification session. */
  options?: {
    /** Options for the identity verification check. */
    identity?: {
      /** The types of identity documents accepted for verification. */
      allowed_types: ("driving_licence" | "id_card" | "passport")[];
    };
    /** Options for the income verification check. */
    income?: {
      /** Parameters to perform an affordability check during income verification. */
      affordability_check?: {
        /** The amount to assess affordability against, in the smallest currency unit. */
        amount: number;
        /** The interval used for the affordability check. */
        interval: "month" | "week";
        /** The number of intervals used for the affordability check. */
        inverval_count: number;
      };
      /** Whether the verification requires an income reference. */
      require_income_reference?: boolean;
    };
    /** Options for the monitor verification check. */
    monitor?: {
      /** Whether continuous screening is enabled for the monitor check. */
      continuous_screening?: boolean;
    };
  };
  /** Details about the individual provided at session creation. */
  provided_details?: {
    /** The provided date of birth for the individual. */
    dob?: {
      day: number | null;
      month: number | null;
      year: number | null;
    } | null;
    /** The provided email address for the individual. */
    email?: string | null;
    /** The provided first name for the individual. */
    first_name?: string | null;
    /** The provided last name for the individual. */
    last_name?: string | null;
    /** The provided phone number for the individual. */
    phone?: string | null;
  };
  /** The ID of the customer related to this verification session. */
  related_customer?: string;
  /** The ID of the owner person related to this verification session. */
  related_owner_person?: string;
  /** The URL the user will be redirected to after completing verification. */
  return_url?: string;
  /** Whether to send a verification email to the individual. */
  send_email?: boolean;
  /** The verifications to include in this session. */
  types: ("credit_check" | "income" | "identity" | "right_to_rent")[];
};
export type VerificationSessionsCreateResponse = VerificationSession;

/** List all verification sessions */
export type VerificationSessionsListParams = {
  /** A limit on the number of objects to be returned, between 1 and 50. Defaults to 20. */
  limit?: number;
  /** The page of results to return, starting at 0. The API skips `offset * limit` objects. Use `has_more` on the response to know when to stop. */
  offset?: number;
  /** Specifies which fields in the response should be expanded. */
  expand?: string[];
  /** Fields to include that the object leaves out unless asked for, such as `applicants` on an application. */
  include?: string[];
};
export type VerificationSessionsListResponse = {
  /** Total number of items in the list. */
  count: number;
  /** Whether more items are available. */
  has_more: boolean;
  object: "list";
  data: VerificationSession[];
};

/** Retrieve a verification session */
export type VerificationSessionsRetrieveParams = {
  /** The identifier of the object. */
  id: string;
  /** Specifies which fields in the response should be expanded. */
  expand?: string[];
  /** Fields to include that the object leaves out unless asked for, such as `applicants` on an application. */
  include?: string[];
};
export type VerificationSessionsRetrieveResponse = VerificationSession | DeletedObject;

/** Create a webhook endpoint */
export type WebhookEndpointsCreateParams = {
  /** The API version events sent to this endpoint are rendered with. Defaults to your account API version at the time the endpoint is created. */
  api_version?: string;
  /** Whether this endpoint should receive events from connected accounts, or from your account. */
  connected_accounts: boolean;
  /** An optional description of what the webhook is used for. */
  description?: string | null;
  /** Disable the webhook endpoint if set to `true`. */
  disabled: boolean;
  /** The list of events to enable for this endpoint. */
  enabled_events: string[];
  /** Set of key-value pairs that you can attach to an object. This can be useful for storing additional information about the object in a structured format. */
  metadata?: Record<string, string> | null;
  /** The URL of the webhook endpoint. */
  url: string;
};
export type WebhookEndpointsCreateResponse = WebhookEndpoint;

/** Delete a webhook endpoint */
export type WebhookEndpointsDeleteParams = {
  /** The identifier of the object. */
  id: string;
};
export type WebhookEndpointsDeleteResponse = DeletedObject;

/** List all webhook endpoints */
export type WebhookEndpointsListParams = {
  /** A limit on the number of objects to be returned, between 1 and 50. Defaults to 20. */
  limit?: number;
  /** The page of results to return, starting at 0. The API skips `offset * limit` objects. Use `has_more` on the response to know when to stop. */
  offset?: number;
  /** Specifies which fields in the response should be expanded. */
  expand?: string[];
  /** Fields to include that the object leaves out unless asked for, such as `applicants` on an application. */
  include?: string[];
};
export type WebhookEndpointsListResponse = {
  /** Total number of items in the list. */
  count: number;
  /** Whether more items are available. */
  has_more: boolean;
  object: "list";
  data: WebhookEndpoint[];
};

/** Retrieve a webhook endpoint */
export type WebhookEndpointsRetrieveParams = {
  /** The identifier of the object. */
  id: string;
  /** Specifies which fields in the response should be expanded. */
  expand?: string[];
  /** Fields to include that the object leaves out unless asked for, such as `applicants` on an application. */
  include?: string[];
};
export type WebhookEndpointsRetrieveResponse = WebhookEndpoint | DeletedObject;

/** Roll a webhook endpoint signing secret */
export type WebhookEndpointsRollSecretParams = {
  /** The identifier of the object. */
  id: string;
};
export type WebhookEndpointsRollSecretResponse = WebhookEndpoint;

/** Update a webhook endpoint */
export type WebhookEndpointsUpdateParams = {
  /** The identifier of the object. */
  id: string;
  /** The API version events sent to this endpoint are rendered with. Defaults to your account API version at the time the endpoint is created. */
  api_version?: string;
  /** An optional description of what the webhook is used for. */
  description?: string | null;
  /** Disable the webhook endpoint if set to `true`. */
  disabled?: boolean;
  /** The list of events to enable for this endpoint. */
  enabled_events?: string[];
  /** Set of key-value pairs that you can attach to an object. This can be useful for storing additional information about the object in a structured format. */
  metadata?: Record<string, string> | null;
  /** The URL of the webhook endpoint. */
  url?: string;
};
export type WebhookEndpointsUpdateResponse = WebhookEndpoint;

/** Occurs whenever an account is updated. */
export type AccountUpdatedEvent = Event & {
  type: "account.updated";
  data: {
    object: Record<string, unknown>;
  };
};

/** Occurs whenever an approval is approved. */
export type ApprovalApprovedEvent = Event & {
  type: "approval.approved";
  data: {
    object: Record<string, unknown>;
  };
};

/** Occurs whenever an approval is created. */
export type ApprovalCreatedEvent = Event & {
  type: "approval.created";
  data: {
    object: Record<string, unknown>;
  };
};

/** Occurs whenever an approval is denied. */
export type ApprovalDeniedEvent = Event & {
  type: "approval.denied";
  data: {
    object: Record<string, unknown>;
  };
};

/** Occurs whenever an approved action is executed. */
export type ApprovalExecutedEvent = Event & {
  type: "approval.executed";
  data: {
    object: Record<string, unknown>;
  };
};

/** Occurs whenever an account collection is approved. */
export type AccountCollectionApprovedEvent = Event & {
  type: "account_collection.approved";
  data: {
    object: AccountCollection;
  };
};

/** Occurs whenever an account collection is canceled. */
export type AccountCollectionCanceledEvent = Event & {
  type: "account_collection.canceled";
  data: {
    object: AccountCollection;
  };
};

/** Occurs whenever an account collection is created. */
export type AccountCollectionCreatedEvent = Event & {
  type: "account_collection.created";
  data: {
    object: AccountCollection;
  };
};

/** Occurs whenever an account collection is updated. */
export type AccountCollectionUpdatedEvent = Event & {
  type: "account_collection.updated";
  data: {
    object: AccountCollection;
  };
};

/** Occurs whenever an application is accepted. */
export type ApplicationAcceptedEvent = Event & {
  type: "application.accepted";
  data: {
    object: Application;
  };
};

/** Occurs whenever an application is canceled. */
export type ApplicationCanceledEvent = Event & {
  type: "application.canceled";
  data: {
    object: Application;
  };
};

/** Occurs whenever an application is created. */
export type ApplicationCreatedEvent = Event & {
  type: "application.created";
  data: {
    object: Application;
  };
};

/** Occurs whenever an application is completed. */
export type ApplicationCompletedEvent = Event & {
  type: "application.completed";
  data: {
    object: Application;
  };
};

/** Occurs whenever an application is updated. */
export type ApplicationUpdatedEvent = Event & {
  type: "application.updated";
  data: {
    object: Application;
  };
};

/** Occurs whenever a building is created. */
export type BuildingCreatedEvent = Event & {
  type: "building.created";
  data: {
    object: Building;
  };
};

/** Occurs whenever a building is deleted. */
export type BuildingDeletedEvent = Event & {
  type: "building.deleted";
  data: {
    object: Building;
  };
};

/** Occurs whenever a building is updated. */
export type BuildingUpdatedEvent = Event & {
  type: "building.updated";
  data: {
    object: Building;
  };
};

/** Occurs whenever a checkout session is canceled. */
export type CheckoutSessionCanceledEvent = Event & {
  type: "checkout_session.canceled";
  data: {
    object: CheckoutSession;
  };
};

/** Occurs whenever a checkout session is created. */
export type CheckoutSessionCreatedEvent = Event & {
  type: "checkout_session.created";
  data: {
    object: CheckoutSession;
  };
};

/** Occurs whenever a checkout session is completed. */
export type CheckoutSessionCompletedEvent = Event & {
  type: "checkout_session.completed";
  data: {
    object: CheckoutSession;
  };
};

/** Occurs whenever a contract is created. */
export type ContractCreatedEvent = Event & {
  type: "contract.created";
  data: {
    object: Record<string, unknown>;
  };
};

/** Occurs whenever a contract is completed. */
export type ContractCompletedEvent = Event & {
  type: "contract.completed";
  data: {
    object: Record<string, unknown>;
  };
};

/** Occurs whenever a contract is sent out for signature. */
export type ContractOutForSignatureEvent = Event & {
  type: "contract.out_for_signature";
  data: {
    object: Record<string, unknown>;
  };
};

/** Occurs whenever a contract is voided. */
export type ContractVoidedEvent = Event & {
  type: "contract.voided";
  data: {
    object: Record<string, unknown>;
  };
};

/** Occurs whenever a contract is unvoided. */
export type ContractUnvoidedEvent = Event & {
  type: "contract.unvoided";
  data: {
    object: Record<string, unknown>;
  };
};

/** Occurs whenever a customer is created. */
export type CustomerCreatedEvent = Event & {
  type: "customer.created";
  data: {
    object: Customer;
  };
};

/** Occurs whenever a customer is deleted. */
export type CustomerDeletedEvent = Event & {
  type: "customer.deleted";
  data: {
    object: Customer;
  };
};

/** Occurs whenever a customer is updated. */
export type CustomerUpdatedEvent = Event & {
  type: "customer.updated";
  data: {
    object: Customer;
  };
};

/** Occurs whenever a customer redaction is created and PII wiping starts. */
export type RedactionCreatedEvent = Event & {
  type: "redaction.created";
  data: {
    object: Redaction;
  };
};

/** Occurs whenever a customer redaction fails. Creating the same redaction again retries it. */
export type RedactionFailedEvent = Event & {
  type: "redaction.failed";
  data: {
    object: Redaction;
  };
};

/** Occurs whenever a customer redaction completes and PII has been wiped. */
export type RedactionRedactedEvent = Event & {
  type: "redaction.redacted";
  data: {
    object: Redaction;
  };
};

/** Occurs whenever an inbound message is received. */
export type MessageReceivedEvent = Event & {
  type: "message.received";
  data: {
    object: Message;
  };
};

/** Occurs whenever a message is sent through the Emails API. */
export type MessageSentEvent = Event & {
  type: "message.sent";
  data: {
    object: Message;
  };
};

/** Occurs whenever a dispute is created. */
export type DisputeCreatedEvent = Event & {
  type: "dispute.created";
  data: {
    object: Dispute;
  };
};

/** Occurs whenever a dispute is resolved. */
export type DisputeResolvedEvent = Event & {
  type: "dispute.resolved";
  data: {
    object: Dispute;
  };
};

/** Occurs whenever a invoice is created. */
export type InvoiceCreatedEvent = Event & {
  type: "invoice.created";
  data: {
    object: Invoice;
  };
};

/** Occurs whenever a invoice fails finalization. */
export type InvoiceFinalizationFailedEvent = Event & {
  type: "invoice.finalization_failed";
  data: {
    object: Invoice;
  };
};

/** Occurs whenever a invoice is finalized and marked as open. */
export type InvoiceFinalizedEvent = Event & {
  type: "invoice.finalized";
  data: {
    object: Invoice;
  };
};

/** Occurs whenever a invoice is paid. */
export type InvoicePaidEvent = Event & {
  type: "invoice.paid";
  data: {
    object: Invoice;
  };
};

/** Occurs whenever a invoice payment fails. */
export type InvoicePaymentFailedEvent = Event & {
  type: "invoice.payment_failed";
  data: {
    object: Invoice;
  };
};

/** Occurs whenever an invoice email is sent. */
export type InvoiceSentEvent = Event & {
  type: "invoice.sent";
  data: {
    object: Invoice;
  };
};

/** Occurs whenever a invoice is voided. */
export type InvoiceVoidedEvent = Event & {
  type: "invoice.voided";
  data: {
    object: Invoice;
  };
};

/** Occurs whenever a qualification configuration is attached to an enquiry. */
export type LeadsEnquiryAttachedEvent = Event & {
  type: "leads.enquiry.attached";
  data: {
    object: LeadsEnquiry;
  };
};

/** Occurs whenever an enquiry is created. */
export type LeadsEnquiryCreatedEvent = Event & {
  type: "leads.enquiry.created";
  data: {
    object: LeadsEnquiry;
  };
};

/** Occurs whenever an enquiry is updated. */
export type LeadsEnquiryUpdatedEvent = Event & {
  type: "leads.enquiry.updated";
  data: {
    object: LeadsEnquiry;
  };
};

/** Occurs whenever a viewing is created. */
export type LeadsViewingCreatedEvent = Event & {
  type: "leads.viewing.created";
  data: {
    object: LeadsViewing;
  };
};

/** Occurs whenever a viewing is updated. */
export type LeadsViewingUpdatedEvent = Event & {
  type: "leads.viewing.updated";
  data: {
    object: LeadsViewing;
  };
};

/** Occurs whenever a letter is canceled. */
export type LetterCanceledEvent = Event & {
  type: "letter.canceled";
  data: {
    object: Letter;
  };
};

/** Occurs whenever a letter is created. */
export type LetterCreatedEvent = Event & {
  type: "letter.created";
  data: {
    object: Letter;
  };
};

/** Occurs whenever sending a letter fails. */
export type LetterFailedEvent = Event & {
  type: "letter.failed";
  data: {
    object: Letter;
  };
};

/** Occurs whenever a letter is submitted for printing and postage. */
export type LetterSentEvent = Event & {
  type: "letter.sent";
  data: {
    object: Letter;
  };
};

/** Occurs whenever a loyalty message is created. */
export type LoyaltyMessageCreatedEvent = Event & {
  type: "loyalty.message.created";
  data: {
    object: LoyaltyMessage;
  };
};

/** Occurs whenever a loyalty message fails to send. */
export type LoyaltyMessageFailedEvent = Event & {
  type: "loyalty.message.failed";
  data: {
    object: LoyaltyMessage;
  };
};

/** Occurs whenever a loyalty message is sent. */
export type LoyaltyMessageSentEvent = Event & {
  type: "loyalty.message.sent";
  data: {
    object: LoyaltyMessage;
  };
};

/** Occurs whenever a loyalty program is created. */
export type LoyaltyProgramCreatedEvent = Event & {
  type: "loyalty.program.created";
  data: {
    object: LoyaltyProgram;
  };
};

/** Occurs whenever a loyalty program expires. */
export type LoyaltyProgramExpiredEvent = Event & {
  type: "loyalty.program.expired";
  data: {
    object: LoyaltyProgram;
  };
};

/** Occurs whenever a loyalty program is updated. */
export type LoyaltyProgramUpdatedEvent = Event & {
  type: "loyalty.program.updated";
  data: {
    object: LoyaltyProgram;
  };
};

/** Occurs whenever a loyalty program event is canceled. */
export type LoyaltyProgramEventCanceledEvent = Event & {
  type: "loyalty.program_event.canceled";
  data: {
    object: Record<string, unknown>;
  };
};

/** Occurs whenever a loyalty program event is created. */
export type LoyaltyProgramEventCreatedEvent = Event & {
  type: "loyalty.program_event.created";
  data: {
    object: Record<string, unknown>;
  };
};

/** Occurs whenever a loyalty program event expires. */
export type LoyaltyProgramEventExpiredEvent = Event & {
  type: "loyalty.program_event.expired";
  data: {
    object: Record<string, unknown>;
  };
};

/** Occurs whenever a loyalty program event succeeds. */
export type LoyaltyProgramEventSucceededEvent = Event & {
  type: "loyalty.program_event.succeeded";
  data: {
    object: Record<string, unknown>;
  };
};

/** Occurs whenever a loyalty program event is updated. */
export type LoyaltyProgramEventUpdatedEvent = Event & {
  type: "loyalty.program_event.updated";
  data: {
    object: Record<string, unknown>;
  };
};

/** Occurs whenever a maintenance issue is created. */
export type MaintenanceIssueCreatedEvent = Event & {
  type: "maintenance.issue.created";
  data: {
    object: MaintenanceIssue;
  };
};

/** Occurs whenever a maintenance issue is deleted. */
export type MaintenanceIssueDeletedEvent = Event & {
  type: "maintenance.issue.deleted";
  data: {
    object: MaintenanceIssue;
  };
};

/** Occurs whenever a maintenance issue is resolved. */
export type MaintenanceIssueResolvedEvent = Event & {
  type: "maintenance.issue.resolved";
  data: {
    object: MaintenanceIssue;
  };
};

/** Occurs whenever a maintenance issue is updated. */
export type MaintenanceIssueUpdatedEvent = Event & {
  type: "maintenance.issue.updated";
  data: {
    object: MaintenanceIssue;
  };
};

/** Occurs whenever a maintenance job is assigned. */
export type MaintenanceJobAssignedEvent = Event & {
  type: "maintenance.job.assigned";
  data: {
    object: MaintenanceJob;
  };
};

/** Occurs whenever a maintenance job is canceled. */
export type MaintenanceJobCanceledEvent = Event & {
  type: "maintenance.job.canceled";
  data: {
    object: MaintenanceJob;
  };
};

/** Occurs whenever a maintenance job is completed. */
export type MaintenanceJobCompletedEvent = Event & {
  type: "maintenance.job.completed";
  data: {
    object: MaintenanceJob;
  };
};

/** Occurs whenever a maintenance job is created. */
export type MaintenanceJobCreatedEvent = Event & {
  type: "maintenance.job.created";
  data: {
    object: MaintenanceJob;
  };
};

/** Occurs whenever a maintenance job is deleted. */
export type MaintenanceJobDeletedEvent = Event & {
  type: "maintenance.job.deleted";
  data: {
    object: MaintenanceJob;
  };
};

/** Occurs whenever a maintenance job visit is scheduled. */
export type MaintenanceJobScheduledEvent = Event & {
  type: "maintenance.job.scheduled";
  data: {
    object: MaintenanceJob;
  };
};

/** Occurs whenever a maintenance job is updated. */
export type MaintenanceJobUpdatedEvent = Event & {
  type: "maintenance.job.updated";
  data: {
    object: MaintenanceJob;
  };
};

/** Occurs whenever a maintenance quote is approved. */
export type MaintenanceQuoteApprovedEvent = Event & {
  type: "maintenance.quote.approved";
  data: {
    object: MaintenanceQuote;
  };
};

/** Occurs whenever a maintenance quote is canceled. */
export type MaintenanceQuoteCanceledEvent = Event & {
  type: "maintenance.quote.canceled";
  data: {
    object: MaintenanceQuote;
  };
};

/** Occurs whenever a maintenance quote is created. */
export type MaintenanceQuoteCreatedEvent = Event & {
  type: "maintenance.quote.created";
  data: {
    object: MaintenanceQuote;
  };
};

/** Occurs whenever a maintenance quote is deleted. */
export type MaintenanceQuoteDeletedEvent = Event & {
  type: "maintenance.quote.deleted";
  data: {
    object: MaintenanceQuote;
  };
};

/** Occurs whenever a maintenance quote is rejected. */
export type MaintenanceQuoteRejectedEvent = Event & {
  type: "maintenance.quote.rejected";
  data: {
    object: MaintenanceQuote;
  };
};

/** Occurs whenever a maintenance quote is requested from a supplier. */
export type MaintenanceQuoteRequestedEvent = Event & {
  type: "maintenance.quote.requested";
  data: {
    object: MaintenanceQuote;
  };
};

/** Occurs whenever a maintenance quote is updated. */
export type MaintenanceQuoteUpdatedEvent = Event & {
  type: "maintenance.quote.updated";
  data: {
    object: MaintenanceQuote;
  };
};

/** Occurs whenever an owner is created. */
export type OwnerCreatedEvent = Event & {
  type: "owner.created";
  data: {
    object: Owner;
  };
};

/** Occurs whenever an owner is updated. */
export type OwnerUpdatedEvent = Event & {
  type: "owner.updated";
  data: {
    object: Owner;
  };
};

/** Occurs whenever a payment method becomes chargeable. */
export type PaymentMethodChargeableEvent = Event & {
  type: "payment_method.chargeable";
  data: {
    object: PaymentMethod;
  };
};

/** Occurs whenever a payment method is created. */
export type PaymentMethodCreatedEvent = Event & {
  type: "payment_method.created";
  data: {
    object: PaymentMethod;
  };
};

/** Occurs whenever a payment method fails. */
export type PaymentMethodFailedEvent = Event & {
  type: "payment_method.failed";
  data: {
    object: PaymentMethod;
  };
};

/** Occurs whenever a payment method transaction is created. */
export type PaymentMethodTransactionCreatedEvent = Event & {
  type: "payment_method_transaction.created";
  data: {
    object: Record<string, unknown>;
  };
};

/** Occurs whenever a payment session is created. */
export type PaymentSessionCreatedEvent = Event & {
  type: "payment_session.created";
  data: {
    object: PaymentSession;
  };
};

/** Occurs whenever a payment session is paid. */
export type PaymentSessionPaidEvent = Event & {
  type: "payment_session.paid";
  data: {
    object: PaymentSession;
  };
};

/** Occurs whenever a scheduled Prism query finishes running. */
export type PrismScheduledQueryCompletedEvent = Event & {
  type: "prism.scheduled_query.completed";
  data: {
    object: Record<string, unknown>;
  };
};

/** Occurs whenever an renewal intent is canceled. */
export type RenewalIntentCanceledEvent = Event & {
  type: "renewal_intent.canceled";
  data: {
    object: RenewalIntent;
  };
};

/** Occurs whenever an renewal intent is created. */
export type RenewalIntentCreatedEvent = Event & {
  type: "renewal_intent.created";
  data: {
    object: RenewalIntent;
  };
};

/** Occurs whenever an renewal intent is completed. */
export type RenewalIntentCompletedEvent = Event & {
  type: "renewal_intent.completed";
  data: {
    object: RenewalIntent;
  };
};

/** Occurs whenever an renewal intent is updated. */
export type RenewalIntentUpdatedEvent = Event & {
  type: "renewal_intent.updated";
  data: {
    object: RenewalIntent;
  };
};

/** Occurs whenever a resident is created. */
export type ResidentCreatedEvent = Event & {
  type: "resident.created";
  data: {
    object: Resident;
  };
};

/** Occurs whenever a resident is updated. */
export type ResidentUpdatedEvent = Event & {
  type: "resident.updated";
  data: {
    object: Resident;
  };
};

/** Occurs whenever a subscription is canceled. */
export type SubscriptionCanceledEvent = Event & {
  type: "subscription.canceled";
  data: {
    object: Subscription;
  };
};

/** Occurs whenever a subscription is completed. */
export type SubscriptionCompletedEvent = Event & {
  type: "subscription.completed";
  data: {
    object: Subscription;
  };
};

/** Occurs whenever a subscription is created. */
export type SubscriptionCreatedEvent = Event & {
  type: "subscription.created";
  data: {
    object: Subscription;
  };
};

/** Occurs whenever a subscription is updated. */
export type SubscriptionUpdatedEvent = Event & {
  type: "subscription.updated";
  data: {
    object: Subscription;
  };
};

/** Occurs whenever an tenancy is activated. */
export type TenancyActivatedEvent = Event & {
  type: "tenancy.activated";
  data: {
    object: Tenancy;
  };
};

/** Occurs whenever an tenancy is canceled. */
export type TenancyCanceledEvent = Event & {
  type: "tenancy.canceled";
  data: {
    object: Tenancy;
  };
};

/** Occurs whenever an tenancy is created. */
export type TenancyCreatedEvent = Event & {
  type: "tenancy.created";
  data: {
    object: Tenancy;
  };
};

/** Occurs whenever an tenancy is completed. */
export type TenancyCompletedEvent = Event & {
  type: "tenancy.completed";
  data: {
    object: Tenancy;
  };
};

/** Occurs whenever an tenancy is updated. */
export type TenancyUpdatedEvent = Event & {
  type: "tenancy.updated";
  data: {
    object: Tenancy;
  };
};

/** Occurs whenever a thread is created. */
export type ThreadCreatedEvent = Event & {
  type: "thread.created";
  data: {
    object: Thread;
  };
};

/** Occurs whenever a thread is updated. */
export type ThreadUpdatedEvent = Event & {
  type: "thread.updated";
  data: {
    object: Thread;
  };
};

/** Occurs whenever a transaction is canceled. */
export type TransactionCanceledEvent = Event & {
  type: "transaction.canceled";
  data: {
    object: Transaction;
  };
};

/** Occurs whenever a transaction is created. */
export type TransactionCreatedEvent = Event & {
  type: "transaction.created";
  data: {
    object: Transaction;
  };
};

/** Occurs whenever a transaction fails. */
export type TransactionPaymentFailedEvent = Event & {
  type: "transaction.payment_failed";
  data: {
    object: Transaction;
  };
};

/** Occurs whenever a transaction is processing. */
export type TransactionProcessingEvent = Event & {
  type: "transaction.processing";
  data: {
    object: Transaction;
  };
};

/** Occurs whenever a transaction has succeeded. */
export type TransactionSucceededEvent = Event & {
  type: "transaction.succeeded";
  data: {
    object: Transaction;
  };
};

/** Occurs whenever a unit is archived. */
export type UnitArchivedEvent = Event & {
  type: "unit.archived";
  data: {
    object: Unit;
  };
};

/** Occurs whenever a unit is created. */
export type UnitCreatedEvent = Event & {
  type: "unit.created";
  data: {
    object: Unit;
  };
};

/** Occurs whenever a unit is deleted. */
export type UnitDeletedEvent = Event & {
  type: "unit.deleted";
  data: {
    object: Unit;
  };
};

/** Occurs whenever a unit is updated. */
export type UnitUpdatedEvent = Event & {
  type: "unit.updated";
  data: {
    object: Unit;
  };
};

/** Occurs whenever a verified right to rent passes its expiry date and a follow-up check is due. */
export type VerificationReportRightToRentExpiredEvent = Event & {
  type: "verification_report.right_to_rent_expired";
  data: {
    object: Record<string, unknown>;
  };
};

/** Occurs whenever a verified right to rent is 28 days or less from its expiry date. */
export type VerificationReportRightToRentExpiringEvent = Event & {
  type: "verification_report.right_to_rent_expiring";
  data: {
    object: Record<string, unknown>;
  };
};

/** Occurs whenever all checks on a verification session are verified. */
export type VerificationSessionCompletedEvent = Event & {
  type: "verification_session.completed";
  data: {
    object: VerificationSession;
  };
};

/** Occurs whenever a verification session is created. */
export type VerificationSessionCreatedEvent = Event & {
  type: "verification_session.created";
  data: {
    object: VerificationSession;
  };
};

/** Occurs whenever a check on a verification session needs a manual review. */
export type VerificationSessionRequiresReviewEvent = Event & {
  type: "verification_session.requires_review";
  data: {
    object: VerificationSession;
  };
};

/** Occurs whenever a verification session is updated. */
export type VerificationSessionUpdatedEvent = Event & {
  type: "verification_session.updated";
  data: {
    object: VerificationSession;
  };
};

/** Any event the API sends to webhook endpoints. Narrow it with `event.type`. */
export type WebhookEvent = AccountUpdatedEvent | ApprovalApprovedEvent | ApprovalCreatedEvent | ApprovalDeniedEvent | ApprovalExecutedEvent | AccountCollectionApprovedEvent | AccountCollectionCanceledEvent | AccountCollectionCreatedEvent | AccountCollectionUpdatedEvent | ApplicationAcceptedEvent | ApplicationCanceledEvent | ApplicationCreatedEvent | ApplicationCompletedEvent | ApplicationUpdatedEvent | BuildingCreatedEvent | BuildingDeletedEvent | BuildingUpdatedEvent | CheckoutSessionCanceledEvent | CheckoutSessionCreatedEvent | CheckoutSessionCompletedEvent | ContractCreatedEvent | ContractCompletedEvent | ContractOutForSignatureEvent | ContractVoidedEvent | ContractUnvoidedEvent | CustomerCreatedEvent | CustomerDeletedEvent | CustomerUpdatedEvent | RedactionCreatedEvent | RedactionFailedEvent | RedactionRedactedEvent | MessageReceivedEvent | MessageSentEvent | DisputeCreatedEvent | DisputeResolvedEvent | InvoiceCreatedEvent | InvoiceFinalizationFailedEvent | InvoiceFinalizedEvent | InvoicePaidEvent | InvoicePaymentFailedEvent | InvoiceSentEvent | InvoiceVoidedEvent | LeadsEnquiryAttachedEvent | LeadsEnquiryCreatedEvent | LeadsEnquiryUpdatedEvent | LeadsViewingCreatedEvent | LeadsViewingUpdatedEvent | LetterCanceledEvent | LetterCreatedEvent | LetterFailedEvent | LetterSentEvent | LoyaltyMessageCreatedEvent | LoyaltyMessageFailedEvent | LoyaltyMessageSentEvent | LoyaltyProgramCreatedEvent | LoyaltyProgramExpiredEvent | LoyaltyProgramUpdatedEvent | LoyaltyProgramEventCanceledEvent | LoyaltyProgramEventCreatedEvent | LoyaltyProgramEventExpiredEvent | LoyaltyProgramEventSucceededEvent | LoyaltyProgramEventUpdatedEvent | MaintenanceIssueCreatedEvent | MaintenanceIssueDeletedEvent | MaintenanceIssueResolvedEvent | MaintenanceIssueUpdatedEvent | MaintenanceJobAssignedEvent | MaintenanceJobCanceledEvent | MaintenanceJobCompletedEvent | MaintenanceJobCreatedEvent | MaintenanceJobDeletedEvent | MaintenanceJobScheduledEvent | MaintenanceJobUpdatedEvent | MaintenanceQuoteApprovedEvent | MaintenanceQuoteCanceledEvent | MaintenanceQuoteCreatedEvent | MaintenanceQuoteDeletedEvent | MaintenanceQuoteRejectedEvent | MaintenanceQuoteRequestedEvent | MaintenanceQuoteUpdatedEvent | OwnerCreatedEvent | OwnerUpdatedEvent | PaymentMethodChargeableEvent | PaymentMethodCreatedEvent | PaymentMethodFailedEvent | PaymentMethodTransactionCreatedEvent | PaymentSessionCreatedEvent | PaymentSessionPaidEvent | PrismScheduledQueryCompletedEvent | RenewalIntentCanceledEvent | RenewalIntentCreatedEvent | RenewalIntentCompletedEvent | RenewalIntentUpdatedEvent | ResidentCreatedEvent | ResidentUpdatedEvent | SubscriptionCanceledEvent | SubscriptionCompletedEvent | SubscriptionCreatedEvent | SubscriptionUpdatedEvent | TenancyActivatedEvent | TenancyCanceledEvent | TenancyCreatedEvent | TenancyCompletedEvent | TenancyUpdatedEvent | ThreadCreatedEvent | ThreadUpdatedEvent | TransactionCanceledEvent | TransactionCreatedEvent | TransactionPaymentFailedEvent | TransactionProcessingEvent | TransactionSucceededEvent | UnitArchivedEvent | UnitCreatedEvent | UnitDeletedEvent | UnitUpdatedEvent | VerificationReportRightToRentExpiredEvent | VerificationReportRightToRentExpiringEvent | VerificationSessionCompletedEvent | VerificationSessionCreatedEvent | VerificationSessionRequiresReviewEvent | VerificationSessionUpdatedEvent;

/** Every event type the API sends to webhook endpoints. */
export type EventType = 'account.updated' | 'approval.approved' | 'approval.created' | 'approval.denied' | 'approval.executed' | 'account_collection.approved' | 'account_collection.canceled' | 'account_collection.created' | 'account_collection.updated' | 'application.accepted' | 'application.canceled' | 'application.created' | 'application.completed' | 'application.updated' | 'building.created' | 'building.deleted' | 'building.updated' | 'checkout_session.canceled' | 'checkout_session.created' | 'checkout_session.completed' | 'contract.created' | 'contract.completed' | 'contract.out_for_signature' | 'contract.voided' | 'contract.unvoided' | 'customer.created' | 'customer.deleted' | 'customer.updated' | 'redaction.created' | 'redaction.failed' | 'redaction.redacted' | 'message.received' | 'message.sent' | 'dispute.created' | 'dispute.resolved' | 'invoice.created' | 'invoice.finalization_failed' | 'invoice.finalized' | 'invoice.paid' | 'invoice.payment_failed' | 'invoice.sent' | 'invoice.voided' | 'leads.enquiry.attached' | 'leads.enquiry.created' | 'leads.enquiry.updated' | 'leads.viewing.created' | 'leads.viewing.updated' | 'letter.canceled' | 'letter.created' | 'letter.failed' | 'letter.sent' | 'loyalty.message.created' | 'loyalty.message.failed' | 'loyalty.message.sent' | 'loyalty.program.created' | 'loyalty.program.expired' | 'loyalty.program.updated' | 'loyalty.program_event.canceled' | 'loyalty.program_event.created' | 'loyalty.program_event.expired' | 'loyalty.program_event.succeeded' | 'loyalty.program_event.updated' | 'maintenance.issue.created' | 'maintenance.issue.deleted' | 'maintenance.issue.resolved' | 'maintenance.issue.updated' | 'maintenance.job.assigned' | 'maintenance.job.canceled' | 'maintenance.job.completed' | 'maintenance.job.created' | 'maintenance.job.deleted' | 'maintenance.job.scheduled' | 'maintenance.job.updated' | 'maintenance.quote.approved' | 'maintenance.quote.canceled' | 'maintenance.quote.created' | 'maintenance.quote.deleted' | 'maintenance.quote.rejected' | 'maintenance.quote.requested' | 'maintenance.quote.updated' | 'owner.created' | 'owner.updated' | 'payment_method.chargeable' | 'payment_method.created' | 'payment_method.failed' | 'payment_method_transaction.created' | 'payment_session.created' | 'payment_session.paid' | 'prism.scheduled_query.completed' | 'renewal_intent.canceled' | 'renewal_intent.created' | 'renewal_intent.completed' | 'renewal_intent.updated' | 'resident.created' | 'resident.updated' | 'subscription.canceled' | 'subscription.completed' | 'subscription.created' | 'subscription.updated' | 'tenancy.activated' | 'tenancy.canceled' | 'tenancy.created' | 'tenancy.completed' | 'tenancy.updated' | 'thread.created' | 'thread.updated' | 'transaction.canceled' | 'transaction.created' | 'transaction.payment_failed' | 'transaction.processing' | 'transaction.succeeded' | 'unit.archived' | 'unit.created' | 'unit.deleted' | 'unit.updated' | 'verification_report.right_to_rent_expired' | 'verification_report.right_to_rent_expiring' | 'verification_session.completed' | 'verification_session.created' | 'verification_session.requires_review' | 'verification_session.updated';

export const eventTypes: readonly EventType[] = ['account.updated', 'approval.approved', 'approval.created', 'approval.denied', 'approval.executed', 'account_collection.approved', 'account_collection.canceled', 'account_collection.created', 'account_collection.updated', 'application.accepted', 'application.canceled', 'application.created', 'application.completed', 'application.updated', 'building.created', 'building.deleted', 'building.updated', 'checkout_session.canceled', 'checkout_session.created', 'checkout_session.completed', 'contract.created', 'contract.completed', 'contract.out_for_signature', 'contract.voided', 'contract.unvoided', 'customer.created', 'customer.deleted', 'customer.updated', 'redaction.created', 'redaction.failed', 'redaction.redacted', 'message.received', 'message.sent', 'dispute.created', 'dispute.resolved', 'invoice.created', 'invoice.finalization_failed', 'invoice.finalized', 'invoice.paid', 'invoice.payment_failed', 'invoice.sent', 'invoice.voided', 'leads.enquiry.attached', 'leads.enquiry.created', 'leads.enquiry.updated', 'leads.viewing.created', 'leads.viewing.updated', 'letter.canceled', 'letter.created', 'letter.failed', 'letter.sent', 'loyalty.message.created', 'loyalty.message.failed', 'loyalty.message.sent', 'loyalty.program.created', 'loyalty.program.expired', 'loyalty.program.updated', 'loyalty.program_event.canceled', 'loyalty.program_event.created', 'loyalty.program_event.expired', 'loyalty.program_event.succeeded', 'loyalty.program_event.updated', 'maintenance.issue.created', 'maintenance.issue.deleted', 'maintenance.issue.resolved', 'maintenance.issue.updated', 'maintenance.job.assigned', 'maintenance.job.canceled', 'maintenance.job.completed', 'maintenance.job.created', 'maintenance.job.deleted', 'maintenance.job.scheduled', 'maintenance.job.updated', 'maintenance.quote.approved', 'maintenance.quote.canceled', 'maintenance.quote.created', 'maintenance.quote.deleted', 'maintenance.quote.rejected', 'maintenance.quote.requested', 'maintenance.quote.updated', 'owner.created', 'owner.updated', 'payment_method.chargeable', 'payment_method.created', 'payment_method.failed', 'payment_method_transaction.created', 'payment_session.created', 'payment_session.paid', 'prism.scheduled_query.completed', 'renewal_intent.canceled', 'renewal_intent.created', 'renewal_intent.completed', 'renewal_intent.updated', 'resident.created', 'resident.updated', 'subscription.canceled', 'subscription.completed', 'subscription.created', 'subscription.updated', 'tenancy.activated', 'tenancy.canceled', 'tenancy.created', 'tenancy.completed', 'tenancy.updated', 'thread.created', 'thread.updated', 'transaction.canceled', 'transaction.created', 'transaction.payment_failed', 'transaction.processing', 'transaction.succeeded', 'unit.archived', 'unit.created', 'unit.deleted', 'unit.updated', 'verification_report.right_to_rent_expired', 'verification_report.right_to_rent_expiring', 'verification_session.completed', 'verification_session.created', 'verification_session.requires_review', 'verification_session.updated'];
