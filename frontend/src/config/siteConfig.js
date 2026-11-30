export const siteConfig = {
  brandName: 'BankLens',
  operatorName: 'Mohammed Ilyas Siddiqui',
  registeredBusinessName: import.meta.env.VITE_REGISTERED_BUSINESS_NAME?.trim() || '',
  supportEmail: import.meta.env.VITE_SUPPORT_EMAIL?.trim() || 'siddiqui.ilyas1112@gmail.com',
  supportAddress: import.meta.env.VITE_SUPPORT_ADDRESS?.trim() || '',
  supportHours: import.meta.env.VITE_SUPPORT_HOURS?.trim() || '',
};
