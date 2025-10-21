import { axiosInstance } from "../../../lib/axios";
import { Message } from "../models/message";
import { Folder } from "../models/folder";
import { EmailInterface } from "../interfaces/email-interface";
import {
  MicrosoftGraphMessageItem,
  MicrosoftGraphFolderItem,
  MicrosoftGraphMessagesResponse,
  MicrosoftGraphFoldersResponse,
} from "../types/microsoft-graph";
import { Importance } from "../models/message";

export class OutlookEmailProvider implements EmailInterface {
  private convertToMessage(apiMessage: MicrosoftGraphMessageItem): Message {
    return new Message(
      apiMessage["@odata.etag"],
      apiMessage.id,
      apiMessage.createdDateTime,
      apiMessage.lastModifiedDateTime,
      apiMessage.changeKey,
      apiMessage.categories,
      apiMessage.receivedDateTime,
      apiMessage.sentDateTime,
      apiMessage.hasAttachments,
      apiMessage.internetMessageId,
      apiMessage.subject,
      apiMessage.bodyPreview,
      apiMessage.importance,
      apiMessage.parentFolderId,
      apiMessage.conversationId,
      apiMessage.conversationIndex,
      apiMessage.isDeliveryReceiptRequested,
      apiMessage.isReadReceiptRequested,
      apiMessage.isRead,
      apiMessage.isDraft,
      apiMessage.webLink,
      apiMessage.inferenceClassification,
      apiMessage.body,
      apiMessage.sender.emailAddress,
      apiMessage.from.emailAddress,
      apiMessage.toRecipients.map((r) => r.emailAddress),
      apiMessage.ccRecipients.map((r) => r.emailAddress),
      apiMessage.bccRecipients.map((r) => r.emailAddress),
      apiMessage.replyTo.map((r) => r.emailAddress),
      apiMessage.flag
    );
  }

  private convertToFolder(apiFolder: MicrosoftGraphFolderItem): Folder {
    return new Folder(
      apiFolder.id,
      apiFolder.displayName,
      apiFolder.parentFolderId,
      apiFolder.childFolderCount,
      apiFolder.unreadItemCount,
      apiFolder.totalItemCount,
      apiFolder.sizeInBytes,
      apiFolder.isHidden
    );
  }

  private convertToMessages(
    apiMessages: MicrosoftGraphMessageItem[]
  ): Message[] {
    return apiMessages.map((message) => this.convertToMessage(message));
  }

  async fetchAllFolders(): Promise<Folder[]> {
    const response = await axiosInstance.get<MicrosoftGraphFoldersResponse>(
      `/me/mailFolders`
    );

    if (response.data.value.length === 0) {
      return [];
    }
    return response.data.value.map((folder) => this.convertToFolder(folder));
  }

  async fetchAllMessages(): Promise<Message[]> {
    const response = await axiosInstance.get<MicrosoftGraphMessagesResponse>(
      "/me/messages"
    );

    if (response.data.value.length === 0) {
      return [];
    }
    return this.convertToMessages(response.data.value);
  }

  async fetchAllByImportance(importance: Importance): Promise<Message[]> {
    const response = await axiosInstance.get<MicrosoftGraphMessagesResponse>(
      `/me/messages?$filter=importance eq '${importance}'`
    );

    if (response.data.value.length === 0) {
      return [];
    }
    return this.convertToMessages(response.data.value);
  }

  async fetchAllByAddress(address: string): Promise<Message[]> {
    const response = await axiosInstance.get<MicrosoftGraphMessagesResponse>(
      `/me/messages?$filter=from/emailAddress/address eq '${address}'`
    );

    if (response.data.value.length === 0) {
      return [];
    }
    return this.convertToMessages(response.data.value);
  }

  async fetchAllByCategory(category: string): Promise<Message[]> {
    const response = await axiosInstance.get<MicrosoftGraphMessagesResponse>(
      `/me/messages?$filter=categories/any(c: c eq '${category}')`
    );

    if (response.data.value.length === 0) {
      return [];
    }
    return this.convertToMessages(response.data.value);
  }

  async fetchAllByFolderId(id: string): Promise<Message[]> {
    const response = await axiosInstance.get<MicrosoftGraphMessagesResponse>(
      `/me/mailFolders/${id}/messages`
    );

    if (response.data.value.length === 0) {
      return [];
    }
    return this.convertToMessages(response.data.value);
  }

  async moveMessageToFolder(
    messageId: string,
    folderId: string
  ): Promise<boolean> {
    const response = await axiosInstance.post(
      `/me/messages/${messageId}/move`,
      {
        destinationId: folderId,
      }
    );

    if (response.status !== 200) {
      return false;
    }

    return true;
  }
}
