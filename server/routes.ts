import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertComplianceObligationSchema } from "@shared/schema";
import { z } from "zod";

export async function registerRoutes(app: Express): Promise<Server> {
  
  // Get all compliance obligations
  app.get("/api/compliance-obligations", async (req, res) => {
    try {
      const obligations = await storage.getComplianceObligations();
      res.json(obligations);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch compliance obligations" });
    }
  });

  // Get single compliance obligation
  app.get("/api/compliance-obligations/:id", async (req, res) => {
    try {
      const { id } = req.params;
      const obligation = await storage.getComplianceObligation(id);
      
      if (!obligation) {
        return res.status(404).json({ message: "Compliance obligation not found" });
      }
      
      res.json(obligation);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch compliance obligation" });
    }
  });

  // Create new compliance obligation
  app.post("/api/compliance-obligations", async (req, res) => {
    try {
      const validatedData = insertComplianceObligationSchema.parse(req.body);
      const obligation = await storage.createComplianceObligation(validatedData);
      res.status(201).json(obligation);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ message: "Invalid data", errors: error.errors });
      }
      res.status(500).json({ message: "Failed to create compliance obligation" });
    }
  });

  // Update compliance obligation
  app.patch("/api/compliance-obligations/:id", async (req, res) => {
    try {
      const { id } = req.params;
      const updateData = req.body;
      
      const obligation = await storage.updateComplianceObligation(id, updateData);
      
      if (!obligation) {
        return res.status(404).json({ message: "Compliance obligation not found" });
      }
      
      res.json(obligation);
    } catch (error) {
      res.status(500).json({ message: "Failed to update compliance obligation" });
    }
  });

  // Delete compliance obligation
  app.delete("/api/compliance-obligations/:id", async (req, res) => {
    try {
      const { id } = req.params;
      const deleted = await storage.deleteComplianceObligation(id);
      
      if (!deleted) {
        return res.status(404).json({ message: "Compliance obligation not found" });
      }
      
      res.json({ message: "Compliance obligation deleted successfully" });
    } catch (error) {
      res.status(500).json({ message: "Failed to delete compliance obligation" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
