import type { Express } from "express";
import type { Server } from "http";
import { storage } from "./storage";
import { api } from "@shared/routes";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  
  app.get(api.projects.list.path, async (req, res) => {
    const allProjects = await storage.getProjects();
    res.json(allProjects);
  });

  app.get(api.projects.get.path, async (req, res) => {
    const project = await storage.getProject(Number(req.params.id));
    if (!project) {
      return res.status(404).json({ message: "Project not found" });
    }
    res.json(project);
  });

  // Seed the database
  const seedDatabase = async () => {
    try {
      const existing = await storage.getProjects();
      if (existing.length === 0) {
        await storage.createProject({
          title: "The Genesis",
          releaseDate: "2023-01-01",
          coverImg: "https://placehold.co/400x400/0A0A0A/D4AF37?text=The+Genesis",
          description: "Debut album exploring the roots of Adamawa.",
          links: {
            spotify: "https://spotify.com",
            apple: "https://apple.com",
            youtube: "https://youtube.com",
            yt_video: "https://youtube.com",
            audiomack: "https://audiomack.com",
            boomplay: "https://boomplay.com"
          }
        });
        await storage.createProject({
          title: "Golden Aura",
          releaseDate: "2024-05-15",
          coverImg: "https://placehold.co/400x400/0A0A0A/D4AF37?text=Golden+Aura",
          description: "The evolution of the sound.",
          links: {
            spotify: "https://spotify.com",
            youtube: "https://youtube.com"
          }
        });
        await storage.createProject({
          title: "Voice of the People",
          releaseDate: "2025-10-20",
          coverImg: "https://placehold.co/400x400/0A0A0A/D4AF37?text=VOTP",
          description: "Latest release with pure energy.",
          links: {
            apple: "https://apple.com",
            audiomack: "https://audiomack.com"
          }
        });
        console.log("Database seeded with projects.");
      }
    } catch (e) {
      console.error("Failed to seed database:", e);
    }
  };

  // Run seed after a short delay to ensure db is ready
  setTimeout(seedDatabase, 1000);

  return httpServer;
}
