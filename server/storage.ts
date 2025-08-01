import { type Player, type InsertPlayer, type Team, type InsertTeam, type Todo, type InsertTodo, players, teams, todos } from "@shared/schema";
import { db } from "./db";
import { eq } from "drizzle-orm";

export interface IStorage {
  // Player methods
  getPlayer(id: string): Promise<Player | undefined>;
  createPlayer(player: InsertPlayer): Promise<Player>;
  
  // Team methods
  getTeam(id: string): Promise<Team | undefined>;
  getAllTeams(): Promise<Team[]>;
  createTeam(team: InsertTeam): Promise<Team>;
  updateTeamPoints(id: string, points: number): Promise<Team | undefined>;
  
  // Todo methods
  getTodosByTeam(teamId: string): Promise<Todo[]>;
  createTodo(todo: InsertTodo): Promise<Todo>;
  updateTodo(id: string, updates: Partial<Todo>): Promise<Todo | undefined>;
  deleteTodo(id: string): Promise<boolean>;
}

export class DatabaseStorage implements IStorage {
  async getPlayer(id: string): Promise<Player | undefined> {
    const [player] = await db.select().from(players).where(eq(players.id, id));
    return player || undefined;
  }

  async createPlayer(insertPlayer: InsertPlayer): Promise<Player> {
    const [player] = await db
      .insert(players)
      .values(insertPlayer)
      .returning();
    return player;
  }

  async getTeam(id: string): Promise<Team | undefined> {
    const [team] = await db.select().from(teams).where(eq(teams.id, id));
    return team || undefined;
  }

  async getAllTeams(): Promise<Team[]> {
    const allTeams = await db.select().from(teams).orderBy(teams.points);
    return allTeams.reverse(); // Sort by points descending
  }

  async createTeam(insertTeam: InsertTeam): Promise<Team> {
    const [team] = await db
      .insert(teams)
      .values(insertTeam)
      .returning();
    return team;
  }

  async updateTeamPoints(id: string, points: number): Promise<Team | undefined> {
    const [team] = await db
      .update(teams)
      .set({ points })
      .where(eq(teams.id, id))
      .returning();
    return team || undefined;
  }

  async getTodosByTeam(teamId: string): Promise<Todo[]> {
    return await db.select().from(todos).where(eq(todos.teamId, teamId));
  }

  async createTodo(insertTodo: InsertTodo): Promise<Todo> {
    const [todo] = await db
      .insert(todos)
      .values(insertTodo)
      .returning();
    return todo;
  }

  async updateTodo(id: string, updates: Partial<Todo>): Promise<Todo | undefined> {
    const [todo] = await db
      .update(todos)
      .set(updates)
      .where(eq(todos.id, id))
      .returning();
    return todo || undefined;
  }

  async deleteTodo(id: string): Promise<boolean> {
    const result = await db
      .delete(todos)
      .where(eq(todos.id, id));
    return result.rowCount > 0;
  }
}

export const storage = new DatabaseStorage();
