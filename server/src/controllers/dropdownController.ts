import { Request, Response } from "express";
import { dropdownService } from "../services/dropdownService";

export const dropdownController = {
  getAllDropdowns: async (req: Request, res: Response) => {
    try {
      const { page, limit, search, filterType, itemType } = req.query;
      const dropdowns = await dropdownService.getAllDropdowns({
        page: page ? Number(page) : 1,
        limit: limit ? Number(limit) : 10,
        filterType: filterType as string,
        search: search as string,
        itemType: itemType as string,
      });
      res.json(dropdowns);
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  },

  getDropdownById: async (req: Request, res: Response) => {
    try {
      const { id } = req.params;
      const dropdown = await dropdownService.getDropdownById(Number(id));
      res.json(dropdown);
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  },

  createDropdown: async (req: Request, res: Response) => {
    try {
      const { itemName, itemType, filterType } = req.body;
      const dropdown = await dropdownService.createDropdown(
        itemName,
        itemType,
        filterType
      );
      res.status(201).json(dropdown);
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  },

  updateDropdown: async (req: Request, res: Response) => {
    try {
      const { id } = req.params;
      const { itemName, itemType, filterType } = req.body;
      const dropdown = await dropdownService.updateDropdown(
        Number(id),
        itemName,
        itemType,
        filterType,
      );
      res.json(dropdown);
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  },

  deleteDropdown: async (req: Request, res: Response) => {
    try {
      const { id } = req.params;
      if (!id) {
        res.status(400).json({ message: "Dropdown ID is required" });
        return;
      }
      await dropdownService.deleteDropdown(Number(id));
      res.status(200).json({ message: "Dropdown deleted successfully" });
    } catch (error: any) {
    console.log('error :', error);
      res.status(500).json({ message: "Error while deleting dropdown" });
    }
  },
};
