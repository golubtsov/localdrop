export type UploadedFile = {
  originalName: string;
  savedAs: string;
  savedPath: string;
  sender?: string;
  size: number;
};

export type RejectedFile = {
  originalName: string;
  reason: string;
};

export type UploadResult = {
  uploaded: UploadedFile[];
  rejected: RejectedFile[];
};
