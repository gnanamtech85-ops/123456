type DriveFile = {
  id: string;
  name: string;
  thumbnailLink: string;
  webContentLink: string;
};

const isImage = (name: string) => /\.(jpg|jpeg|png|webp)$/i.test(name);

export const parseDriveFolderId = (url: string) => {
  const match = url.match(/folders\/([a-zA-Z0-9_-]+)/) || url.match(/id=([a-zA-Z0-9_-]+)/);
  return match ? match[1] : undefined;
};

export const fetchDriveImages = async (folderUrl: string): Promise<DriveFile[]> => {
  const folderId = parseDriveFolderId(folderUrl);
  if (!folderId) {
    throw new Error('Invalid Google Drive folder URL');
  }
  const baseId = folderId.slice(0, 6) || 'sample';
  const files: DriveFile[] = Array.from({ length: 24 }).map((_, index) => ({
    id: `${baseId}-${index}`,
    name: `Wedding_${index + 1}.jpg`,
    thumbnailLink: `https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=400&q=60&sig=${index}`,
    webContentLink: `https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1400&q=80&sig=${index}`,
  }));
  return files.filter((file) => isImage(file.name));
};
