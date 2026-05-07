import { Injectable } from '@nestjs/common';
import { Bucket, GetSignedUrlConfig, Storage } from '@google-cloud/storage';
import { EnvService } from '../config/env.service';

// todo: implement logger
@Injectable()
export class StorageService {
  private storage: Storage;
  private bucket: Bucket;

  constructor(private readonly envService: EnvService) {
    this.storage = new Storage({
      credentials: this.envService.gcpStorageCredentials,
    });

    this.bucket = this.storage.bucket(this.envService.gcpStorageBucket);
  }

  async generateUploadURL(
    fileExternalId: string,
    mimeType = 'application/octet-stream',
  ) {
    const [signedURL] = await this.bucket.file(fileExternalId).getSignedUrl({
      version: 'v4',
      action: 'write',
      expires: Date.now() + 2 * 60 * 1000, // 2 minutes
      contentType: mimeType,
    });

    return signedURL;
  }

  async generateDownloadURL(
    fileExternalId: string,
    fileName: string | undefined,
  ) {
    const config: GetSignedUrlConfig = {
      action: 'read',
      expires: Date.now() + 5 * 60 * 1000, // 5 minutes
    };

    if (fileName) {
      // Replaces fileExternalId by fileName on downloading from browser.
      config.responseDisposition = `attachment; filename="${fileName}"`;
    }

    const [signedURL] = await this.bucket
      .file(fileExternalId)
      .getSignedUrl(config);

    return signedURL;
  }
}
