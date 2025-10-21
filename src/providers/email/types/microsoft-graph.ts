import {
  EmailAddress,
  Importance,
  InferenceClassification,
} from "../models/message";

export interface MicrosoftGraphBaseResponse {
  "@odata.context": string;
  "@odata.count"?: number;
  "@odata.nextLink"?: string;
}

export interface MicrosoftGraphMessageItem {
  "@odata.etag": string;
  id: string;
  createdDateTime: string;
  lastModifiedDateTime: string;
  changeKey: string;
  categories: string[];
  receivedDateTime: string;
  sentDateTime: string;
  hasAttachments: boolean;
  internetMessageId: string;
  subject: string;
  bodyPreview: string;
  importance: Importance;
  parentFolderId: string;
  conversationId: string;
  conversationIndex: string;
  isDeliveryReceiptRequested: boolean | null;
  isReadReceiptRequested: boolean;
  isRead: boolean;
  isDraft: boolean;
  webLink: string;
  inferenceClassification: InferenceClassification;
  body: {
    contentType: "text" | "html";
    content: string;
  };
  sender: {
    emailAddress: EmailAddress;
  };
  from: {
    emailAddress: EmailAddress;
  };
  toRecipients: Array<{
    emailAddress: EmailAddress;
  }>;
  ccRecipients: Array<{
    emailAddress: EmailAddress;
  }>;
  bccRecipients: Array<{
    emailAddress: EmailAddress;
  }>;
  replyTo: Array<{
    emailAddress: EmailAddress;
  }>;
  flag: {
    flagStatus: "notFlagged" | "flagged" | "complete";
    startDateTime: string | null;
    dueDateTime: string | null;
    completedDateTime: string | null;
  };
}

export interface MicrosoftGraphFolderItem {
  id: string;
  displayName: string;
  parentFolderId: string;
  childFolderCount: number;
  unreadItemCount: number;
  totalItemCount: number;
  sizeInBytes: number;
  isHidden: boolean;
}

export interface MicrosoftGraphMessagesResponse
  extends MicrosoftGraphBaseResponse {
  value: MicrosoftGraphMessageItem[];
}

export interface MicrosoftGraphFoldersResponse
  extends MicrosoftGraphBaseResponse {
  value: MicrosoftGraphFolderItem[];
}
