export type EstimateStatus = 'draft' | 'sent' | 'accepted' | 'declined' | 'expired';
export type LineItem = { id: string; description: string; quantity: number; unit: string; unitPrice: number };
export type Estimate = {
  id: string; number: string; clientName: string; clientEmail: string; title: string;
  status: EstimateStatus; currency: string; issueDate: string; validUntil: string;
  items: LineItem[]; notes: string; taxRate: number; discount: number;
};
