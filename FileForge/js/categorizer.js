const groups = {
  Images: "png jpg jpeg gif webp svg bmp heic",
  Documents: "pdf doc docx csv txt md ppt pptx xls xlsx odt",
  Videos: "mp4 mov avi mkv webm",
  Audio: "wav mp3 flac ogg aac",
  Archives: "zip 7z rar gz tar bz2",
  "Source code": "js html css py cpp java ts jsx json c rs",
};
export const categories = [...Object.keys(groups), "Other"];
export function category(ext) {
  return (
    Object.keys(groups).find((k) =>
      groups[k].split(" ").includes(ext.slice(1).toLowerCase()),
    ) || "Other"
  );
}
