type link = {
  title: string;
  url: string;
};

export const privateLinks: link[] = [
  { title: "My Profile", url: "/user/profile" },
  { title: "My Booking", url: "/user/my-orders" },
  { title: "My Favorite", url: "/user/my-favorite" },
  { title: "My Reservations", url: "/user/my-reservations" },
  { title: "My Camping", url: "/user/my-camping" },
  { title: "Camping", url: "/admin/camping" },
  { title: "Dashboard", url: "/admin" },
];

export const publicLinks: link[] = [
  { title: "Home", url: "/" },
  { title: "About", url: "/about" },
];
