export const uploadToCloudinary = async (
  file: File,
  folder = "corona-marine",
  seoFileBaseName?: string
) => {
  try {
    let uploadFile = file;
    if (seoFileBaseName && seoFileBaseName.trim()) {
      const extMatch = file.name.match(/\.[a-zA-Z0-9]+$/);
      const ext = extMatch ? extMatch[0].toLowerCase() : ".jpg";
      const safeBase = seoFileBaseName
        .toLowerCase()
        .trim()
        .replace(/[^a-z0-9-]+/g, "-")
        .replace(/-+/g, "-")
        .replace(/^-|-$/g, "");
      if (safeBase) {
        uploadFile = new File([file], `${safeBase}${ext}`, {
          type: file.type || "image/jpeg",
        });
      }
    }

    const formData = new FormData();
    formData.append("file", uploadFile);
    formData.append("upload_preset", "corona");
    formData.append("folder", folder);

    const response = await fetch(
      "https://api.cloudinary.com/v1_1/dljbyn2lk/image/upload",
      {
        method: "POST",
        body: formData,
      }
    );

    if (!response.ok) {
      const errText = await response.text();
      throw new Error(`Cloudinary error: ${errText}`);
    }

    const data = await response.json();
    return data.secure_url;
  } catch (error: any) {
    console.error("Cloudinary upload error:", error);
    throw new Error(error.message || "Image upload failed. Please try again.");
  }
};
