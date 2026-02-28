'use server';

import { writeFile, mkdir } from 'fs/promises';
import path from 'path';
import { redirect } from 'next/navigation';

export async function uploadAction(formData: FormData) {
  const image = formData.get('image') as File;
  const _2MB = 2 * 1024 * 1024;   // 2 megabytes

  if (!image || image.size === 0) {
    throw new Error("No image selected.");
  }

  if (image.size > _2MB) {
    throw new Error("Image is more than 2 megabytes");
  }

  console.log("Processing", image.name);

  const bytes = await image.arrayBuffer();
  const buffer = Buffer.from(bytes);

  const uploadDir = path.join(process.cwd(), 'public/images');
  const filePath = path.join(uploadDir, image.name);

  try {
    await mkdir(uploadDir, { recursive: true });
    await writeFile(filePath, buffer);
    console.log("Saved to", filePath);
    
  } catch (error) {
    console.error("Error saving image\n", error);
    throw new Error("Failed to save image");
  }

  redirect('../upload_successful');
}
