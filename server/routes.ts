import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertUserSchema, insertContactFormSchema } from "@shared/schema";

export async function registerRoutes(app: Express): Promise<Server> {
  // Get real-time counters
  app.get("/api/counters", async (req, res) => {
    try {
      const counters = await storage.getCounters();
      res.json(counters);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch counters" });
    }
  });

  // Update counter (for demonstration - would normally be automatic)
  app.post("/api/counters/:type", async (req, res) => {
    try {
      const { type } = req.params;
      const { count } = req.body;
      
      if (typeof count !== 'number') {
        return res.status(400).json({ message: "Count must be a number" });
      }
      
      const counter = await storage.updateCounter(type, count);
      res.json(counter);
    } catch (error) {
      res.status(500).json({ message: "Failed to update counter" });
    }
  });

  // User registration
  app.post("/api/register", async (req, res) => {
    try {
      const userData = insertUserSchema.parse(req.body);
      const user = await storage.createUser(userData);
      res.json({ success: true, userId: user.id });
    } catch (error) {
      res.status(400).json({ message: "Invalid user data" });
    }
  });

  // Contact form submission
  app.post("/api/contact", async (req, res) => {
    try {
      const formData = insertContactFormSchema.parse(req.body);
      const form = await storage.createContactForm(formData);
      res.json({ success: true, id: form.id });
    } catch (error) {
      res.status(400).json({ message: "Invalid form data" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
