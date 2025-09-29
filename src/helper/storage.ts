import { uploader } from '@/infra/storage';
import type { Client as MinioClient } from 'minio';
import { v4 as uuid } from 'uuid';

const isLocal = process.env.NODE_ENV !== 'production';

export const uploadImage = async (
  file: ArrayBuffer | Uint8Array,
  mimeType: string,
) => {
  const key = `${uuid()}.png`;

  if (isLocal) {
    const buffer =
      file instanceof ArrayBuffer
        ? Buffer.from(new Uint8Array(file))
        : Buffer.from(file);

    await (uploader as MinioClient).putObject(
      'uploads',
      key,
      buffer,
      undefined,
      { 'Content-Type': mimeType },
    );

    return `${process.env.MINIO_PUBLIC_URL || 'http://localhost:9000'}/uploads/${key}`;
  } else {
    await (uploader as R2Bucket).put(key, file, {
      httpMetadata: { contentType: mimeType },
    });

    return `https://<YOUR_R2_PUBLIC_DOMAIN>/${key}`;
  }
};
