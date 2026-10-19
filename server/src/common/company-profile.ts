export interface CompanyProfile {
  name: string;
  addressLines: string[];
  gstin?: string;
  email?: string;
  phone?: string;
}

/**
 * The company's details for the top of printed documents (invoices,
 * payslips). They are read from env because there is no company profile table
 * yet: COMPANY_NAME, COMPANY_ADDRESS (lines separated by "|"), COMPANY_GSTIN,
 * COMPANY_EMAIL, COMPANY_PHONE.
 */
export const companyProfile = (): CompanyProfile => ({
  name: process.env.COMPANY_NAME ?? 'BigWigs',
  addressLines: (process.env.COMPANY_ADDRESS ?? '')
    .split('|')
    .map((line) => line.trim())
    .filter(Boolean),
  gstin: process.env.COMPANY_GSTIN,
  email: process.env.COMPANY_EMAIL,
  phone: process.env.COMPANY_PHONE,
});
