export class Folder {
  constructor(
    public id: string,
    public displayName: string,
    public parentFolderId: string,
    public childFolderCount: number,
    public unreadItemCount: number,
    public totalItemCount: number,
    public sizeInBytes: number,
    public isHidden: boolean
  ) {}
}
