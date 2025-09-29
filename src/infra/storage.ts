import { Client as MinioClient } from 'minio';

const isLocal = process.env.NODE_ENV !== 'production';

declare const R2_BUCKET: R2Bucket;

export const uploader = isLocal
  ? new MinioClient({
      endPoint: process.env.MINIO_ENDPOINT || 'localhost',
      port: Number(process.env.MINIO_PORT || 9000),
      useSSL: false,
      accessKey: process.env.MINIO_ACCESS_KEY || 'minioadmin',
      secretKey: process.env.MINIO_SECRET_KEY || 'minioadmin',
    })
  : R2_BUCKET;
