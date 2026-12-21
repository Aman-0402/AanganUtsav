export async function submitFunctionEnquiry(payload: {
  name: string;
  event: string;
  date: string;
  guests: number;
  venue: string;
  plate: string;
  look?: string;
  total: number;
}) {
  const res = await fetch("/api/enquiries/function", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || "Could not save enquiry");
  return data.enquiry as { id: string };
}

export async function submitRoomEnquiry(payload: {
  name: string;
  room: string;
  rooms: number;
  checkIn: string;
  checkOut: string;
  total: number;
}) {
  const res = await fetch("/api/enquiries/room", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || "Could not save room enquiry");
  return data.enquiry as { id: string };
}

export async function submitContactMessage(payload: {
  name: string;
  phone?: string;
  message: string;
}) {
  const res = await fetch("/api/contact", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || "Could not send message");
  return data.message as { id: string };
}

export type SavedEnquiries = {
  functionEnquiries: { id: string; name: string; event: string; date: string; guests: number; venue: string; plate: string; look?: string; total: number; createdAt: string }[];
  roomEnquiries: { id: string; name: string; room: string; rooms: number; checkIn: string; checkOut: string; total: number; createdAt: string }[];
  contactMessages: { id: string; name: string; phone?: string; message: string; createdAt: string }[];
};

export async function fetchEnquiries(): Promise<SavedEnquiries> {
  const res = await fetch("/api/enquiries");
  if (!res.ok) throw new Error("Could not load enquiries");
  return res.json();
}
