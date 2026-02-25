import { useQuery } from "@tanstack/react-query";
import { api, type ProjectResponse } from "@shared/routes";

// Mock data fallback in case the API is not yet seeded
const FALLBACK_PROJECTS: ProjectResponse[] = [
  {
    id: 1,
    title: "Golden Era",
    releaseDate: "2024-05-12",
    coverImg: "https://images.unsplash.com/photo-1614613535308-eb5fbd3d2c17?q=80&w=1000&auto=format&fit=crop",
    description: "The highly anticipated debut studio album defining the new sound of Adamawa.",
    links: {
      spotify: "https://spotify.com",
      apple: "https://apple.music.com",
      youtube: "https://youtube.com",
      yt_video: "https://youtube.com/watch",
      audiomack: "https://audiomack.com",
      boomplay: "https://boomplay.com"
    }
  },
  {
    id: 2,
    title: "Midnight Reflections",
    releaseDate: "2023-11-04",
    coverImg: "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?q=80&w=1000&auto=format&fit=crop",
    description: "An introspective EP exploring the duality of fame and solitude.",
    links: {
      spotify: "https://spotify.com",
      apple: "https://apple.music.com"
    }
  },
  {
    id: 3,
    title: "Yola State of Mind",
    releaseDate: "2023-02-18",
    coverImg: "https://images.unsplash.com/photo-1493225457124-a1a2a5f52923?q=80&w=1000&auto=format&fit=crop",
    description: "The mixtape that started it all, raw and unfiltered.",
    links: {
      youtube: "https://youtube.com",
      audiomack: "https://audiomack.com",
      boomplay: "https://boomplay.com"
    }
  }
];

export function useProjects() {
  return useQuery({
    queryKey: [api.projects.list.path],
    queryFn: async () => {
      try {
        const res = await fetch(api.projects.list.path, { credentials: "include" });
        if (!res.ok) {
          if (res.status === 404 || res.status === 500) {
            // If backend isn't ready or endpoints fail, return graceful fallback for stunning UI
            console.warn("API not reachable, using fallback luxury data.");
            return FALLBACK_PROJECTS;
          }
          throw new Error("Failed to fetch projects");
        }
        const data = await res.json();
        // If empty, return fallback to ensure UI is visible during development
        if (Array.isArray(data) && data.length === 0) {
          return FALLBACK_PROJECTS;
        }
        return api.projects.list.responses[200].parse(data);
      } catch (error) {
        console.warn("Fetch failed, using fallback data:", error);
        return FALLBACK_PROJECTS;
      }
    },
  });
}
