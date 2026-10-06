import { useAuth } from '../../context/AuthContext'

/**
 * What the signed-in user may do in Invoice & Billing, from the same
 * permissions the server checks. Buttons for actions a role lacks are hidden
 * instead of failing with a 403.
 */
export const useBillingAccess = () => {
  const { hasPermission } = useAuth()
  return {
    readClients: hasPermission('clients:read'),
    createClient: hasPermission('clients:create'),
    updateClient: hasPermission('clients:update'),
    deleteClient: hasPermission('clients:delete'),
    manageIndustries: hasPermission('client-industries:manage'),
    readProjects: hasPermission('projects:read'),
    // The invoice form picks a client, so creating needs clients:read too.
    createInvoice: hasPermission('invoices:create') && hasPermission('clients:read'),
    updateInvoice: hasPermission('invoices:update'),
    sendInvoice: hasPermission('invoices:send'),
    cancelInvoice: hasPermission('invoices:cancel'),
    deleteInvoice: hasPermission('invoices:delete'),
    // Recording a payment lists the client's open invoices (payments:create on the server).
    createPayment: hasPermission('payments:create') && hasPermission('clients:read'),
    updatePayment: hasPermission('payments:update'),
    deletePayment: hasPermission('payments:delete'),
  }
}
