export const bookingUrl = "https://mayhotel.reserve-online.net/";

export function getRoomBookingUrl(roomCode: string) {
  const url = new URL(bookingUrl);
  url.searchParams.set("room", roomCode);
  return url.href;
}
