'use strict';

/**
 * SupportTicket
 *
 * Header row for a support desk ticket. The conversation lives in
 * SupportTicketMessage (support_ticket_messages); the outbound notification
 * ledger lives in SupportTicketEmail (support_ticket_emails); files referenced
 * by a ticket or message live in SupportTicketAttachment.
 *
 * Archive columns (externalSource/externalId + friends) let an imported
 * history coexist with Wall-created tickets: the unique pair is the
 * idempotency key for a re-run, while clientId/partnerId keep the link back to
 * the platform and channel/groupName/tags keep the triage context. A native
 * Wall ticket leaves all of them null.
 *
 * Table: support_tickets (see ~/advice/docs/support-desk-ddl.sql,
 * support-desk-settings-ddl.sql and support-desk-archive-ddl.sql)
 */
module.exports = {
  connection: 'mysql',
  tableName: 'support_tickets',
  autoCreatedAt: false,
  autoUpdatedAt: false,
  autoTK: false,
  attributes: {
    id: {
      type: 'integer',
      primaryKey: true,
      columnName: 'id',
      autoIncrement: true,
    },
    projectId: {
      type: 'integer',
      columnName: 'project_id',
      required: true,
    },
    categoryId: {
      type: 'integer',
      columnName: 'category_id',
    },
    subject: {
      type: 'string',
      required: true,
    },
    requesterName: {
      type: 'string',
      columnName: 'requester_name',
      required: true,
    },
    // Phone/portal tickets can have no email, so this is not required.
    requesterEmail: {
      type: 'string',
      columnName: 'requester_email',
    },
    requesterCompany: {
      type: 'string',
      columnName: 'requester_company',
    },
    // open | pending | resolved | closed
    status: {
      type: 'string',
      defaultsTo: 'open',
    },
    // low | normal | high | urgent
    priority: {
      type: 'string',
      defaultsTo: 'normal',
    },
    assignee: {
      type: 'string',
    },
    // wall | email | import
    source: {
      type: 'string',
      defaultsTo: 'wall',
    },
    // --- archive linkage (imported rows only) ------------------------------
    // External system the ticket came from, and its id there. Unique together.
    externalSource: {
      type: 'string',
      columnName: 'external_source',
    },
    externalId: {
      type: 'string',
      columnName: 'external_id',
    },
    // The number people quote ("ticket 310323"), which is not our local id.
    externalNumber: {
      type: 'string',
      columnName: 'external_number',
    },
    // The external system's updated_at, kept apart from ours for delta sync.
    externalUpdatedAt: {
      type: 'datetime',
      columnName: 'external_updated_at',
    },
    clientId: {
      type: 'integer',
      columnName: 'client_id',
    },
    partnerId: {
      type: 'integer',
      columnName: 'partner_id',
    },
    // email | portal | phone | chat | …
    channel: {
      type: 'string',
    },
    ticketType: {
      type: 'string',
      columnName: 'ticket_type',
    },
    groupName: {
      type: 'string',
      columnName: 'group_name',
    },
    // comma separated
    tags: {
      type: 'string',
    },
    importedAt: {
      type: 'datetime',
      columnName: 'imported_at',
    },
    // Random token carried in the Reply-To address so inbound replies can be
    // matched to this ticket (support+<token>@reply.advicelocal.com).
    emailToken: {
      type: 'string',
      columnName: 'email_token',
    },
    lastMessageAt: {
      type: 'datetime',
      columnName: 'last_message_at',
    },
    lastMessageDirection: {
      type: 'string',
      columnName: 'last_message_direction',
    },
    closedAt: {
      type: 'datetime',
      columnName: 'closed_at',
    },
    createdBy: {
      type: 'string',
      columnName: 'created_by',
    },
    createdAt: {
      type: 'datetime',
      columnName: 'created_at',
    },
    updatedAt: {
      type: 'datetime',
      columnName: 'updated_at',
    },
  },
};
