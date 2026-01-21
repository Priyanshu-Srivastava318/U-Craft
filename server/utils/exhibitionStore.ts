export interface Exhibition {
  id: string;
  title: string;
  description: string;
  location: string;
  startDate: string;
  endDate: string;
  ticketPrice: number;
  capacity: number;
  attendees: number;
  image: string;
  createdBy: string;
  createdByName: string;
  status: "draft" | "active" | "completed";
  createdAt: string;
  updatedAt: string;
}

let exhibitions: Map<string, Exhibition> = new Map();
let nextId = 1;

export const createExhibition = async (
  userId: string,
  artisanName: string,
  data: Omit<Exhibition, "id" | "createdBy" | "createdByName" | "attendees" | "createdAt" | "updatedAt">,
): Promise<Exhibition> => {
  const id = `ex_${nextId++}`;
  const now = new Date().toISOString();

  const exhibition: Exhibition = {
    id,
    ...data,
    createdBy: userId,
    createdByName: artisanName,
    attendees: 0,
    createdAt: now,
    updatedAt: now,
  };

  exhibitions.set(id, exhibition);
  return exhibition;
};

export const getExhibitionById = async (
  id: string,
): Promise<Exhibition | null> => {
  return exhibitions.get(id) || null;
};

export const getExhibitionsByArtisan = async (
  userId: string,
): Promise<Exhibition[]> => {
  return Array.from(exhibitions.values()).filter((ex) => ex.createdBy === userId);
};

export const getAllExhibitions = async (): Promise<Exhibition[]> => {
  return Array.from(exhibitions.values()).filter((ex) => ex.status !== "draft");
};

export const updateExhibition = async (
  userId: string,
  id: string,
  data: Partial<Exhibition>,
): Promise<Exhibition | null> => {
  const exhibition = exhibitions.get(id);
  if (!exhibition || exhibition.createdBy !== userId) {
    return null;
  }

  const updated: Exhibition = {
    ...exhibition,
    ...data,
    updatedAt: new Date().toISOString(),
  };

  exhibitions.set(id, updated);
  return updated;
};

export const deleteExhibition = async (
  id: string,
  userId: string,
): Promise<boolean> => {
  const exhibition = exhibitions.get(id);
  if (!exhibition || exhibition.createdBy !== userId) {
    return false;
  }

  exhibitions.delete(id);
  return true;
};

export const addAttendee = async (exhibitionId: string): Promise<Exhibition | null> => {
  const exhibition = exhibitions.get(exhibitionId);
  if (!exhibition) {
    return null;
  }

  if (exhibition.attendees < exhibition.capacity) {
    exhibition.attendees += 1;
    exhibition.updatedAt = new Date().toISOString();
    exhibitions.set(exhibitionId, exhibition);
    return exhibition;
  }

  return null;
};
