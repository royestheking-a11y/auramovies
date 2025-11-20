import { Hono } from "npm:hono";
import { cors } from "npm:hono/cors";
import { logger } from "npm:hono/logger";
import * as kv from "./kv_store.tsx";
const app = new Hono();

// Enable logger
app.use('*', logger(console.log));

// Enable CORS for all routes and methods
app.use(
  "/*",
  cors({
    origin: "*",
    allowHeaders: ["Content-Type", "Authorization"],
    allowMethods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    exposeHeaders: ["Content-Length"],
    maxAge: 600,
  }),
);

// Health check endpoint
app.get("/make-server-97b3b2f2/health", (c) => {
  return c.json({ status: "ok" });
});

// Admin Authentication
app.post("/make-server-97b3b2f2/auth/login", async (c) => {
  try {
    const { username, password } = await c.req.json();
    
    if (username === "auramovies" && password === "auramovies878") {
      return c.json({ 
        success: true, 
        token: "admin-authenticated",
        message: "Login successful" 
      });
    }
    
    return c.json({ success: false, message: "Invalid credentials" }, 401);
  } catch (error) {
    console.log("Login error:", error);
    return c.json({ success: false, message: "Login error: " + error }, 500);
  }
});

// Get all movies
app.get("/make-server-97b3b2f2/movies", async (c) => {
  try {
    const movies = await kv.getByPrefix("movie:");
    return c.json({ success: true, movies });
  } catch (error) {
    console.log("Error fetching movies:", error);
    return c.json({ success: false, message: "Error fetching movies: " + error }, 500);
  }
});

// Add or update a movie
app.post("/make-server-97b3b2f2/movies", async (c) => {
  try {
    const movie = await c.req.json();
    await kv.set(`movie:${movie.id}`, movie);
    return c.json({ success: true, message: "Movie saved successfully" });
  } catch (error) {
    console.log("Error saving movie:", error);
    return c.json({ success: false, message: "Error saving movie: " + error }, 500);
  }
});

// Delete a movie
app.delete("/make-server-97b3b2f2/movies/:id", async (c) => {
  try {
    const id = c.req.param("id");
    await kv.del(`movie:${id}`);
    return c.json({ success: true, message: "Movie deleted successfully" });
  } catch (error) {
    console.log("Error deleting movie:", error);
    return c.json({ success: false, message: "Error deleting movie: " + error }, 500);
  }
});

// Get all carousel items
app.get("/make-server-97b3b2f2/carousel", async (c) => {
  try {
    const carouselItems = await kv.getByPrefix("carousel:");
    return c.json({ success: true, carouselItems });
  } catch (error) {
    console.log("Error fetching carousel items:", error);
    return c.json({ success: false, message: "Error fetching carousel items: " + error }, 500);
  }
});

// Add or update a carousel item
app.post("/make-server-97b3b2f2/carousel", async (c) => {
  try {
    const carouselItem = await c.req.json();
    await kv.set(`carousel:${carouselItem.id}`, carouselItem);
    return c.json({ success: true, message: "Carousel item saved successfully" });
  } catch (error) {
    console.log("Error saving carousel item:", error);
    return c.json({ success: false, message: "Error saving carousel item: " + error }, 500);
  }
});

// Delete a carousel item
app.delete("/make-server-97b3b2f2/carousel/:id", async (c) => {
  try {
    const id = c.req.param("id");
    await kv.del(`carousel:${id}`);
    return c.json({ success: true, message: "Carousel item deleted successfully" });
  } catch (error) {
    console.log("Error deleting carousel item:", error);
    return c.json({ success: false, message: "Error deleting carousel item: " + error }, 500);
  }
});

// Send a message
app.post("/make-server-97b3b2f2/messages", async (c) => {
  try {
    const message = await c.req.json();
    const messageId = `msg:${Date.now()}`;
    await kv.set(messageId, {
      ...message,
      id: messageId,
      timestamp: new Date().toISOString(),
      read: false
    });
    return c.json({ success: true, message: "Message sent successfully" });
  } catch (error) {
    console.log("Error sending message:", error);
    return c.json({ success: false, message: "Error sending message: " + error }, 500);
  }
});

// Get all messages (admin only)
app.get("/make-server-97b3b2f2/messages", async (c) => {
  try {
    const messages = await kv.getByPrefix("msg:");
    // Sort by timestamp, newest first
    const sortedMessages = messages.sort((a: any, b: any) => 
      new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime()
    );
    return c.json({ success: true, messages: sortedMessages });
  } catch (error) {
    console.log("Error fetching messages:", error);
    return c.json({ success: false, message: "Error fetching messages: " + error }, 500);
  }
});

// Mark message as read
app.put("/make-server-97b3b2f2/messages/:id/read", async (c) => {
  try {
    const id = c.req.param("id");
    const message = await kv.get(id);
    if (message) {
      await kv.set(id, { ...message, read: true });
      return c.json({ success: true, message: "Message marked as read" });
    }
    return c.json({ success: false, message: "Message not found" }, 404);
  } catch (error) {
    console.log("Error updating message:", error);
    return c.json({ success: false, message: "Error updating message: " + error }, 500);
  }
});

// Delete a message
app.delete("/make-server-97b3b2f2/messages/:id", async (c) => {
  try {
    const id = c.req.param("id");
    await kv.del(id);
    return c.json({ success: true, message: "Message deleted successfully" });
  } catch (error) {
    console.log("Error deleting message:", error);
    return c.json({ success: false, message: "Error deleting message: " + error }, 500);
  }
});

Deno.serve(app.fetch);