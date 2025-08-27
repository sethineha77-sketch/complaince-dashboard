import { type User, type InsertUser, type ComplianceObligation, type InsertComplianceObligation, type ComplianceObligationWithOwner } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  getComplianceObligations(): Promise<ComplianceObligationWithOwner[]>;
  getComplianceObligation(id: string): Promise<ComplianceObligationWithOwner | undefined>;
  createComplianceObligation(obligation: InsertComplianceObligation): Promise<ComplianceObligation>;
  updateComplianceObligation(id: string, obligation: Partial<InsertComplianceObligation>): Promise<ComplianceObligation | undefined>;
  deleteComplianceObligation(id: string): Promise<boolean>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private complianceObligations: Map<string, ComplianceObligation>;

  constructor() {
    this.users = new Map();
    this.complianceObligations = new Map();
    this.seedData();
  }

  private seedData() {
    // Create sample users
    const rameshId = randomUUID();
    const priyaId = randomUUID();
    
    const ramesh: User = {
      id: rameshId,
      username: "ramesh",
      password: "password",
      name: "Ramesh",
      avatar: null,
    };
    
    const priya: User = {
      id: priyaId,
      username: "priya", 
      password: "password",
      name: "Priya",
      avatar: null,
    };

    this.users.set(rameshId, ramesh);
    this.users.set(priyaId, priya);

    // Create sample compliance obligations
    const obligations: ComplianceObligation[] = [
      {
        id: randomUUID(),
        task: "File PF Return",
        act: "EPF Act",
        entity: "Plant 1 - Pune",
        ownerId: rameshId,
        dueDate: new Date("2024-04-20"),
        status: "pending",
        progress: 50,
        frequency: "monthly",
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        id: randomUUID(),
        task: "File ESIC Return",
        act: "ESIC Act",
        entity: "Plant 2 - Bangalore",
        ownerId: priyaId,
        dueDate: new Date("2024-04-20"),
        status: "submitted",
        progress: 100,
        frequency: "monthly",
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        id: randomUUID(),
        task: "Complete Fire Audit",
        act: "Factories Act",
        entity: "Plant 1 - Pune",
        ownerId: rameshId,
        dueDate: new Date("2024-04-25"),
        status: "overdue",
        progress: 0,
        frequency: "annual",
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        id: randomUUID(),
        task: "Update Attendance Register",
        act: "ESI Act",
        entity: "Plant 2 - Bangalore",
        ownerId: priyaId,
        dueDate: new Date("2024-04-30"),
        status: "approved",
        progress: 75,
        frequency: "monthly",
        createdAt: new Date(),
        updatedAt: new Date(),
      },
    ];

    obligations.forEach(obligation => {
      this.complianceObligations.set(obligation.id, obligation);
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
    const user: User = { ...insertUser, id };
    this.users.set(id, user);
    return user;
  }

  async getComplianceObligations(): Promise<ComplianceObligationWithOwner[]> {
    const obligations = Array.from(this.complianceObligations.values());
    const result: ComplianceObligationWithOwner[] = [];
    
    for (const obligation of obligations) {
      const owner = this.users.get(obligation.ownerId);
      if (owner) {
        result.push({ ...obligation, owner });
      }
    }
    
    return result;
  }

  async getComplianceObligation(id: string): Promise<ComplianceObligationWithOwner | undefined> {
    const obligation = this.complianceObligations.get(id);
    if (!obligation) return undefined;
    
    const owner = this.users.get(obligation.ownerId);
    if (!owner) return undefined;
    
    return { ...obligation, owner };
  }

  async createComplianceObligation(insertObligation: InsertComplianceObligation): Promise<ComplianceObligation> {
    const id = randomUUID();
    const obligation: ComplianceObligation = {
      ...insertObligation,
      id,
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    this.complianceObligations.set(id, obligation);
    return obligation;
  }

  async updateComplianceObligation(id: string, updateData: Partial<InsertComplianceObligation>): Promise<ComplianceObligation | undefined> {
    const obligation = this.complianceObligations.get(id);
    if (!obligation) return undefined;
    
    const updated = {
      ...obligation,
      ...updateData,
      updatedAt: new Date(),
    };
    
    this.complianceObligations.set(id, updated);
    return updated;
  }

  async deleteComplianceObligation(id: string): Promise<boolean> {
    return this.complianceObligations.delete(id);
  }
}

export const storage = new MemStorage();
