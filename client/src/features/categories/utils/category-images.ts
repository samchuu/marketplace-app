export const slugify = (name: string) => {
  return name
    .toLowerCase()
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
}

export const categoryImages: Record<string, string> = {
  electronics: "/categories/electronics.jpg",
  fashion: "/categories/fashion.jpg",
  "sports-and-leisure": "/categories/sports-leisure.jpg",
  "home-and-garden": "/categories/home-garden.jpg",
  "toys-and-kids": "/categories/toys-kids.jpg",
  "books-and-media": "/categories/books-media.jpg",
  default: "/categories/default.jpg",
}
