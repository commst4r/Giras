import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertTodoSchema, insertEventSchema, players, events } from "@shared/schema";
import { db } from "./db";
import { eq } from "drizzle-orm";

export async function registerRoutes(app: Express): Promise<Server> {
  // Get current player (assuming first player for simplicity)
  app.get("/api/player", async (req, res) => {
    try {
      // For now, we'll get the first player from the database
      // In a real app, this would be based on authentication
      const allPlayers = await db.select().from(players);
      const player = allPlayers[0];
      if (!player) {
        return res.status(404).json({ message: "Player not found" });
      }
      
      const team = await storage.getTeam(player.teamId);
      res.json({ player, team });
    } catch (error) {
      res.status(500).json({ message: "Internal server error" });
    }
  });

  // Get all teams ranked by points
  app.get("/api/teams", async (req, res) => {
    try {
      const teams = await storage.getAllTeams();
      res.json(teams);
    } catch (error) {
      res.status(500).json({ message: "Internal server error" });
    }
  });

  // Get teammates by team ID
  app.get("/api/teammates/:teamId", async (req, res) => {
    try {
      const { teamId } = req.params;
      const teammates = await db.select().from(players).where(eq(players.teamId, teamId));
      res.json(teammates);
    } catch (error) {
      console.error("Error fetching teammates:", error);
      res.status(500).json({ error: "Failed to fetch teammates" });
    }
  });

  // Get todos for current team
  app.get("/api/todos/:teamId", async (req, res) => {
    try {
      const { teamId } = req.params;
      const todos = await storage.getTodosByTeam(teamId);
      res.json(todos);
    } catch (error) {
      res.status(500).json({ message: "Internal server error" });
    }
  });

  // Create new todo
  app.post("/api/todos", async (req, res) => {
    try {
      const todoData = insertTodoSchema.parse(req.body);
      const todo = await storage.createTodo(todoData);
      res.json(todo);
    } catch (error) {
      res.status(400).json({ message: "Invalid todo data" });
    }
  });

  // Update todo
  app.patch("/api/todos/:id", async (req, res) => {
    try {
      const { id } = req.params;
      const updates = req.body;
      const todo = await storage.updateTodo(id, updates);
      if (!todo) {
        return res.status(404).json({ message: "Todo not found" });
      }
      res.json(todo);
    } catch (error) {
      res.status(500).json({ message: "Internal server error" });
    }
  });

  // Delete todo
  app.delete("/api/todos/:id", async (req, res) => {
    try {
      const { id } = req.params;
      const deleted = await storage.deleteTodo(id);
      if (!deleted) {
        return res.status(404).json({ message: "Todo not found" });
      }
      res.json({ success: true });
    } catch (error) {
      res.status(500).json({ message: "Internal server error" });
    }
  });

  // Get all events
  app.get("/api/events", async (req, res) => {
    try {
      const allEvents = await db.select().from(events).orderBy(events.date, events.time);
      res.json(allEvents);
    } catch (error) {
      res.status(500).json({ message: "Internal server error" });
    }
  });

  // Create new event
  app.post("/api/events", async (req, res) => {
    try {
      const eventData = insertEventSchema.parse(req.body);
      const [newEvent] = await db.insert(events).values(eventData).returning();
      res.json(newEvent);
    } catch (error) {
      res.status(400).json({ message: "Invalid event data" });
    }
  });

  // Update event
  app.put("/api/events/:id", async (req, res) => {
    try {
      const { id } = req.params;
      const eventData = insertEventSchema.parse(req.body);
      const [updatedEvent] = await db.update(events)
        .set(eventData)
        .where(eq(events.id, id))
        .returning();
      
      if (!updatedEvent) {
        return res.status(404).json({ message: "Event not found" });
      }
      res.json(updatedEvent);
    } catch (error) {
      res.status(500).json({ message: "Internal server error" });
    }
  });

  // Delete event
  app.delete("/api/events/:id", async (req, res) => {
    try {
      const { id } = req.params;
      const [deletedEvent] = await db.delete(events)
        .where(eq(events.id, id))
        .returning();
      
      if (!deletedEvent) {
        return res.status(404).json({ message: "Event not found" });
      }
      res.json({ success: true });
    } catch (error) {
      res.status(500).json({ message: "Internal server error" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
