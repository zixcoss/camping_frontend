export type CampingResponse = {
  code: string;
  title: string;
  description: string;
  lat: number;
  lng: number;
  price: number;
  imageUrl: string;
  isFavorite: boolean;
};

export type BookingResponse = {
  bookingCode: string;
  checkIn: Date;
  checkOut: Date;
  total: number;
  totalNight: number;
  paymentStatus: boolean;
  landmarkCode: string;
  landmarkTitle: string;
};

export type ReservationsListResponse = BookingResponse;

export type StatsCount = {
  usersCount: number;
  campingCount: number;
  bookingCount: number;
};

export type ReservationsResponse = {
  campingCount: number;
  nights: number;
  totals: number;
};

export type MyCampingResponse = {
  code: string;
  title: string;
  price: number;
  createAt: Date;
  updateAt: Date;
};
