export interface TranslationKeys {
  // Dashboard translations
  dashboard: {
    title: string;
    modules: {
      smartPos: string;
      customerInvoice: string;
      grnPurchase: string;
      dayBook: string;
      purchaseOrder: string;
      saleOrder: string;
      scrapSale: string;
      demandNoteOrder: string;
      interStoreTransfer: string;
      product: string;
      stock: string;
      performaInvoice: string;
      reports: string;
      employeePayment: string;
      deliveryOrder: string;
      inwardGatePass: string;
      outwardGatePass: string;
      gatePass: string;
    };
    charts: {
      topCustomers: string;
      dailySales: string;
      gatePass: string;
      customerPaymentReminder: string;
      payablesReceivables: string;
      cashInHand: string;
      vendorPaymentReminder: string;
      finishedGoodsStockAlert: string;
      lastOrderReminder: string;
      purchaseRequest: string;
    };
    tables: {
      sr: string;
      passNo: string;
      date: string;
      driverName: string;
      customer: string;
      paymentDate: string;
      paymentType: string;
      amount: string;
      action: string;
      vendor: string;
      item: string;
      stock: string;
      orderDate: string;
      orderNo: string;
      requestDate: string;
      requestBy: string;
      department: string;
      requestStatus: string;
    };
    buttons: {
      update: string;
      addReminder: string;
      addRequest: string;
      view: string;
      manage: string;
    };
    status: {
      pending: string;
      active: string;
      inactive: string;
    };
    labels: {
      openingBalance: string;
      addedBalance: string;
      total: string;
      showPerPage: string;
      entries: string;
      search: string;
      showing: string;
      to: string;
      of: string;
      previous: string;
      next: string;
    };
  };
  // Common translations
  common: {
    welcome: string;
    loading: string;
    error: string;
    success: string;
    save: string;
    cancel: string;
    delete: string;
    edit: string;
    add: string;
    back: string;
    logout: string;
  };
}

export type SupportedLanguage = 'en' | 'ur' | 'ar';

export interface LanguageOption {
  code: SupportedLanguage;
  name: string;
  flag: string;
  direction: 'ltr' | 'rtl';
}