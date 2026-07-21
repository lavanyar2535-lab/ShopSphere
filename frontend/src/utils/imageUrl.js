const getImageUrl = (image) => {
  if (!image) {
    return "https://placehold.co/350x250?text=No+Image";
  }

  if (image.startsWith("http")) {
    return image;
  }

  const baseUrl =
    import.meta.env.VITE_API_URL
      ?.replace("/api", "") ||
    "http://localhost:5000";

  return `${baseUrl}${image}`;
};

export default getImageUrl;