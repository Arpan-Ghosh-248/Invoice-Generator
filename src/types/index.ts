export interface InvoiceItem {
  id: string;
  description: string;
  hsnSac: string;
  quantity: number;
  unit: string; // e.g., SET, PCS, NOS
  rate: number;
  taxRate: number; // Total GST rate (e.g., 18)
}

export interface PartyDetails {
  name: string;
  address: string;
  gstin: string;
  stateName: string;
  stateCode: string;
  email?: string;
}

export interface InvoiceData {
  // Top Headers
  irn: string;
  ackNo: string;
  ackDate: string;

  // Invoice Meta
  invoiceNumber: string;
  eWayBillNo: string;
  date: string; // "Dated" in screenshot
  deliveryNote: string;
  modePayment: string;
  refNoDate: string;
  otherRefs: string;
  buyerOrderNo: string;
  orderDate: string;
  dispatchDocNo: string;
  deliveryNoteDate: string;
  dispatchedThrough: string;
  destination: string;
  termsOfDelivery: string;

  // Parties
  seller: PartyDetails;
  consignee: PartyDetails;
  buyer: PartyDetails;

  // Items
  items: InvoiceItem[];
  
  // Totals
  currency: string;
  declaration: string;
}
