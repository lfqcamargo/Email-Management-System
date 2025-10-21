import { Folder } from "../models/folder";
import { Message } from "../models/message";

export interface EmailInterface {
  fetchAllMessages(): Promise<Message[]>;
  fetchAllByImportance(
    importance: "low" | "normal" | "high"
  ): Promise<Message[]>;
  fetchAllByAddress(address: string): Promise<Message[]>;
  fetchAllByCategory(category: string): Promise<Message[]>;
  fetchAllFolders(): Promise<Folder[]>;
  fetchAllByFolderId(id: string): Promise<Message[]>;
}
