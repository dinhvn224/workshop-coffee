export interface Stage {
  id: string;
  name: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface StageCreateInput {
  name: string;
}

export interface StageUpdateInput {
  name: string;
}

export interface StageListResponse {
  data: Stage[];
  total: number;
  page: number;
  limit: number;
} 