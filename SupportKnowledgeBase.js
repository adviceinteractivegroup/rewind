'use strict';

/**
 * SupportKnowledgeBase
 *
 * A per-project FAQ article: a topic plus the body we keep growing as the same
 * questions come in on tickets.
 *
 * Table: support_knowledge_base (see ~/advice/docs/support-desk-ddl.sql)
 */
module.exports = {
  connection: 'mysql',
  tableName: 'support_knowledge_base',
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
    // Archive linkage (imported Freshdesk solutions); native articles null.
    externalSource: {
      type: 'string',
      columnName: 'external_source',
    },
    externalId: {
      type: 'string',
      columnName: 'external_id',
    },
    // Freshdesk category ("General", "BubbleLife", …).
    section: {
      type: 'string',
      columnName: 'section_name',
    },
    // Freshdesk folder ("FAQ", "Business Information", …).
    folder: {
      type: 'string',
    },
    categoryId: {
      type: 'integer',
      columnName: 'category_id',
    },
    topic: {
      type: 'string',
      required: true,
    },
    slug: {
      type: 'string',
    },
    summary: {
      type: 'string',
    },
    body: {
      type: 'text',
      required: true,
    },
    // Original HTML, when the article was imported.
    bodyHtml: {
      type: 'text',
      columnName: 'body_html',
    },
    // comma separated
    tags: {
      type: 'string',
    },
    // draft | published
    status: {
      type: 'string',
      defaultsTo: 'published',
    },
    views: {
      type: 'integer',
      defaultsTo: 0,
    },
    sortOrder: {
      type: 'integer',
      columnName: 'sort_order',
      defaultsTo: 0,
    },
    createdBy: {
      type: 'string',
      columnName: 'created_by',
    },
    updatedBy: {
      type: 'string',
      columnName: 'updated_by',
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
