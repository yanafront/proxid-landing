import { type User, type InsertUser, type Counter, type ContactForm, type InsertContactForm } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  getCounters(): Promise<Counter[]>;
  updateCounter(type: string, count: number): Promise<Counter>;
  createContactForm(form: InsertContactForm): Promise<ContactForm>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private counters: Map<string, Counter>;
  private contactForms: Map<string, ContactForm>;

  constructor() {
    this.users = new Map();
    this.counters = new Map();
    this.contactForms = new Map();
    
    // Initialize counters
    this.counters.set("job_seekers", {
      id: "1",
      type: "job_seekers",
      count: 842,
      updatedAt: new Date(),
    });
    
    this.counters.set("talent_hunters", {
      id: "2", 
      type: "talent_hunters",
      count: 126,
      updatedAt: new Date(),
    });
  }

  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.username === username,
    );
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = { 
      ...insertUser, 
      id, 
      createdAt: new Date() 
    };
    this.users.set(id, user);
    return user;
  }

  async getCounters(): Promise<Counter[]> {
    return Array.from(this.counters.values());
  }

  async updateCounter(type: string, count: number): Promise<Counter> {
    const existing = this.counters.get(type);
    const counter: Counter = {
      id: existing?.id || randomUUID(),
      type,
      count,
      updatedAt: new Date(),
    };
    this.counters.set(type, counter);
    return counter;
  }

  async createContactForm(insertForm: InsertContactForm): Promise<ContactForm> {
    const id = randomUUID();
    const form: ContactForm = {
      ...insertForm,
      id,
      createdAt: new Date(),
    };
    this.contactForms.set(id, form);
    return form;
  }
}

export const storage = new MemStorage();
