import { db } from "./db";
import {
  contactMessages,
  type InsertContactMessage,
  type ContactMessage
} from "@shared/schema";

export interface IStorage {
  logContactMessage(message: InsertContactMessage): Promise<void>;
}

export class DatabaseStorage implements IStorage {
  async logContactMessage(message: InsertContactMessage): Promise<void> {
    // For this app, we just log to console as requested, but keeping the interface correct
    console.log("New Contact Message Received (Server-side):", message);
    return Promise.resolve();
  }
}

export const storage = new DatabaseStorage();
