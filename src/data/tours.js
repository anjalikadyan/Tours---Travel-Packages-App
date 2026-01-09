// Mocked "API" data for tours
// In a real app, this would come from a backend.

export const toursData = [
  {
    id: "1",
    title: "Discover Paris",
    location: "Paris, France",
    duration: "5 days / 4 nights",
    price: 899,
    rating: 4.8,
    image:
      "https://images.pexels.com/photos/338515/pexels-photo-338515.jpeg?auto=compress&cs=tinysrgb&w=1200",
    description:
      "Visit the Eiffel Tower, cruise along the Seine, and explore charming Parisian streets.",
    isFeatured: true,
  },
  {
    id: "2",
    title: "Tropical Escape Bali",
    location: "Bali, Indonesia",
    duration: "7 days / 6 nights",
    price: 1099,
    rating: 4.9,
    image:
      "https://images.pexels.com/photos/258154/pexels-photo-258154.jpeg?auto=compress&cs=tinysrgb&w=1200",
    description:
      "Relax on white-sand beaches, visit rice terraces, and experience Balinese culture.",
    isFeatured: true,
  },
  {
    id: "3",
    title: "New York City Break",
    location: "New York, USA",
    duration: "3 days / 2 nights",
    price: 499,
    rating: 4.6,
    image:
      "https://images.pexels.com/photos/378570/pexels-photo-378570.jpeg?auto=compress&cs=tinysrgb&w=1200",
    description:
      "Explore Times Square, Central Park, and world‑class museums in the city that never sleeps.",
    isFeatured: false,
  },
  {
    id: "4",
    title: "Swiss Alps Adventure",
    location: "Zermatt, Switzerland",
    duration: "6 days / 5 nights",
    price: 1299,
    rating: 4.7,
    image:
      "https://images.pexels.com/photos/417074/pexels-photo-417074.jpeg?auto=compress&cs=tinysrgb&w=1200",
    description:
      "Scenic train rides, mountain hikes, and breathtaking views of the Matterhorn.",
    isFeatured: false,
  },
];

// Fake API call that simulates network latency
export function fetchTours() {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(toursData);
    }, 700);
  });
}

