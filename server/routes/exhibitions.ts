import { RequestHandler } from "express";
import {
  createExhibition,
  getExhibitionById,
  getExhibitionsByArtisan,
  getAllExhibitions,
  updateExhibition,
  deleteExhibition,
  addAttendee,
} from "../utils/exhibitionStore";

export const listExhibitions: RequestHandler = async (req, res) => {
  try {
    const exhibitions = await getAllExhibitions();
    return res.json({ exhibitions });
  } catch (error) {
    return res.status(500).json({ error: "Failed to fetch exhibitions" });
  }
};

export const getExhibition: RequestHandler = async (req, res) => {
  try {
    const { id } = req.params;
    const exhibition = await getExhibitionById(id);

    if (!exhibition) {
      return res.status(404).json({ error: "Exhibition not found" });
    }

    return res.json({ exhibition });
  } catch (error) {
    return res.status(500).json({ error: "Failed to fetch exhibition" });
  }
};

export const createNewExhibition: RequestHandler = async (req, res) => {
  try {
    if (!req.user) {
      return res.status(401).json({ error: "Not authenticated" });
    }

    if (req.user.role !== "artisan" && req.user.role !== "admin") {
      return res
        .status(403)
        .json({ error: "Only artisans and admins can create exhibitions" });
    }

    const {
      title,
      description,
      location,
      startDate,
      endDate,
      ticketPrice,
      capacity,
      image,
      status,
    } = req.body;

    if (
      !title ||
      !description ||
      !location ||
      !startDate ||
      !endDate ||
      ticketPrice === undefined ||
      !capacity ||
      !image
    ) {
      return res.status(400).json({ error: "Missing required fields" });
    }

    if (ticketPrice < 0 || capacity < 1) {
      return res
        .status(400)
        .json({ error: "Invalid ticket price or capacity" });
    }

    const exhibition = await createExhibition(req.user.userId, req.user.email || "Anonymous", {
      title,
      description,
      location,
      startDate,
      endDate,
      ticketPrice,
      capacity,
      image,
      status: status || "active",
    });

    return res.status(201).json({ exhibition });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Failed to create exhibition";
    return res.status(500).json({ error: message });
  }
};

export const getMyExhibitions: RequestHandler = async (req, res) => {
  try {
    if (!req.user) {
      return res.status(401).json({ error: "Not authenticated" });
    }

    if (req.user.role !== "artisan") {
      return res
        .status(403)
        .json({ error: "Only artisans can view their exhibitions" });
    }

    const exhibitions = await getExhibitionsByArtisan(req.user.userId);
    return res.json({ exhibitions });
  } catch (error) {
    return res.status(500).json({ error: "Failed to fetch your exhibitions" });
  }
};

export const editExhibition: RequestHandler = async (req, res) => {
  try {
    if (!req.user) {
      return res.status(401).json({ error: "Not authenticated" });
    }

    const { id } = req.params;
    const updateData = req.body;

    const updated = await updateExhibition(req.user.userId, id, updateData);

    if (!updated) {
      return res
        .status(404)
        .json({ error: "Exhibition not found or not owned by you" });
    }

    return res.json({ exhibition: updated });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Failed to update exhibition";
    return res.status(500).json({ error: message });
  }
};

export const removeExhibition: RequestHandler = async (req, res) => {
  try {
    if (!req.user) {
      return res.status(401).json({ error: "Not authenticated" });
    }

    const { id } = req.params;
    const success = await deleteExhibition(id, req.user.userId);

    if (!success) {
      return res
        .status(404)
        .json({ error: "Exhibition not found or not owned by you" });
    }

    return res.json({ message: "Exhibition deleted successfully" });
  } catch (error) {
    return res.status(500).json({ error: "Failed to delete exhibition" });
  }
};

export const bookExhibition: RequestHandler = async (req, res) => {
  try {
    if (!req.user) {
      return res.status(401).json({ error: "Not authenticated" });
    }

    const { exhibitionId } = req.params;

    const updated = await addAttendee(exhibitionId);

    if (!updated) {
      return res
        .status(400)
        .json({ error: "Exhibition is fully booked or not found" });
    }

    return res.json({ exhibition: updated, message: "Ticket purchased successfully" });
  } catch (error) {
    return res.status(500).json({ error: "Failed to book exhibition" });
  }
};
