export const portableTextToPlain = (body: any[] | undefined): string => {
  if (!Array.isArray(body)) return "";
  try {
    return body
      .map((block: any) => {
        if (block._type === "block" && Array.isArray(block.children)) {
          return block.children.map((c: any) => c.text || "").join("");
        }
        // For non-block types (images, etc) skip or provide a placeholder
        return "";
      })
      .filter(Boolean)
      .join("\n\n");
  } catch (e) {
    return "";
  }
};
