import moment from "moment/min/moment-with-locales";
import numeral from "numeral";

export const formatNumber = (num: number | undefined) => {
  if (num === undefined) return;
  return numeral(num).format("0,0");
};

export const formatDate = (date: Date | undefined) => {
  if (date === undefined) return;
  return moment(date).locale("th").format("ll");
};
