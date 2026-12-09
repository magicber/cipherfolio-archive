const extensionMimeTypes: Record<string, readonly string[]> = {
  ".jpg": ["image/jpeg"],
  ".jpeg": ["image/jpeg"],
  ".png": ["image/png"],
  ".webp": ["image/webp"],
  ".pdf": ["application/pdf"],
};

export function isSupportedDocumentFile(file: Pick<File, "name" | "type">): boolean {
  const extension = file.name.slice(file.name.lastIndexOf(".")).toLowerCase();
  const expectedMimeTypes = extensionMimeTypes[extension];

  return (
    expectedMimeTypes !== undefined &&
    (file.type === "" || expectedMimeTypes.includes(file.type.toLowerCase()))
  );
}