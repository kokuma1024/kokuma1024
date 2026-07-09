export type TransactionType = "revenue" | "expense";

export type Transaction = {
  id: string;
  type: TransactionType;
  amount: number;
  category: string;
  source?: string;
  memo?: string;
  occurredAt: string;
  createdAt: string;
};
