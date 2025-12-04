const calNight = (checkIn: Date, checkOut: Date): number => {
  const milliDay = checkOut.getTime() - checkIn.getTime();
  const diffDay = milliDay / (1000 * 60 * 60 * 24);
  return diffDay;
};

export const calTotal = (
  checkIn: Date | undefined,
  checkOut: Date | undefined,
  price: number
): { total: number; totalNight: number } | undefined => {
  if (!checkIn || !checkOut) return;
  const totalNight = calNight(checkIn, checkOut);
  const total = totalNight * price;
  return { total, totalNight };
};