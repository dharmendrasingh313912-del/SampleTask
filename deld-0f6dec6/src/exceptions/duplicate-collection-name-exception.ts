import { Exception } from "enhanced-exception";

type DuplicateCollectionNameExceptionOptions = {
  collectionName: string;
};

export class DuplicateCollectionNameException extends Exception {
  public readonly collectionName: string;

  public constructor({ collectionName }: DuplicateCollectionNameExceptionOptions) {
    super(`A collection with the name "${collectionName}" already exists`);
    this.collectionName = collectionName;
  }
}
