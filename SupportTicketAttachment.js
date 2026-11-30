'use strict';

/**
 * SupportTicketAttachment
 *
 * A file referenced by a support ticket or one of its messages. Imported
 * tickets bring attachment metadata across (name, content type, size, the
 * original URL); `localPath` is only set once a binary has actually been
 * downloaded, because the external URLs are signed and short-lived.
 *
 * Table: support_ticket_attachments (see
 * ~/advice/docs/support-desk-archive-ddl.sql)
 */
module.exports = {
  connection: 'mysql',
  tableName: 'support_ticket_attachments',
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
    ticketId: {
      type: 'integer',
      columnName: 'ticket_id',
      required: true,
    },
    // Set when the file hangs off a specific reply rather than the ticket.
    messageId: {
      type: 'integer',
      columnName: 'message_id',
    },
    // Attachment id in the external system (unique per ticket).
    externalId: {
      type: 'string',
      columnName: 'external_id',
    },
    name: {
      type: 'string',
      required: true,
    },
    contentType: {
      type: 'string',
      columnName: 'content_type',
    },
    // bytes
    size: {
      type: 'integer',
    },
    url: {
      type: 'string',
    },
    localPath: {
      type: 'string',
      columnName: 'local_path',
    },
    createdAt: {
      type: 'datetime',
      columnName: 'created_at',
    },
  },
};
