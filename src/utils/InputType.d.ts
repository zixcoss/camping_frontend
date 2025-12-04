export type InputsCamping = {
  title: string;
  price: number;
  description: string;
  category: string;
  lat: number;
  lng: number;
  image: any;
};

export type InputsProfile = {
  firstName: string;
  lastName: string;
  // email: string;
  // phone: string;
};

export type InputsBooking = {
  campingCode: string;
  checkIn: Date;
  checkOut: Date;
};

export type InputsFavorite = {
  campingCode: string;
  isFavorite: boolean;
};
