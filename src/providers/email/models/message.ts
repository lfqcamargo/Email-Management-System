export class Message {
  constructor(
    public odataEtag: string,
    public id: string,
    public createdDateTime: string,
    public lastModifiedDateTime: string,
    public changeKey: string,
    public categories: string[],
    public receivedDateTime: string,
    public sentDateTime: string,
    public hasAttachments: boolean,
    public internetMessageId: string,
    public subject: string,
    public bodyPreview: string,
    public importance: Importance,
    public parentFolderId: string,
    public conversationId: string,
    public conversationIndex: string,
    public isDeliveryReceiptRequested: boolean | null,
    public isReadReceiptRequested: boolean,
    public isRead: boolean,
    public isDraft: boolean,
    public webLink: string,
    public inferenceClassification: InferenceClassification,
    public body: MessageBody,
    public sender: EmailAddress,
    public from: EmailAddress,
    public toRecipients: EmailAddress[],
    public ccRecipients: EmailAddress[],
    public bccRecipients: EmailAddress[],
    public replyTo: EmailAddress[],
    public flag: MessageFlag
  ) {}
}

export type InferenceClassification = "focused" | "other";
export type Importance = "low" | "normal" | "high";

export interface MessageBody {
  contentType: "text" | "html";
  content: string;
}

export interface EmailAddress {
  name: string;
  address: string;
}

export interface MessageFlag {
  flagStatus: "notFlagged" | "flagged" | "complete";
  startDateTime: string | null;
  dueDateTime: string | null;
  completedDateTime: string | null;
}
