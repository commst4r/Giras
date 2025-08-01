import { type Player, type InsertPlayer, type Team, type InsertTeam, type Todo, type InsertTodo } from "@shared/schema";
import { randomUUID } from "crypto";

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

export class MemStorage implements IStorage {
  private players: Map<string, Player>;
  private teams: Map<string, Team>;
  private todos: Map<string, Todo>;

  constructor() {
    this.players = new Map();
    this.teams = new Map();
    this.todos = new Map();
    
    // Initialize with some default data
    this.initializeData();
  }

  private async initializeData() {
    // Create teams
    const team1 = await this.createTeam({ name: "الأهلي الرياضي", points: 1250, wins: 4 });
    const team2 = await this.createTeam({ name: "برشلونة الرياضي", points: 2150, wins: 5 });
    const team3 = await this.createTeam({ name: "ريال مدريد", points: 980, wins: 3 });
    const team4 = await this.createTeam({ name: "مانشستر يونايتد", points: 750, wins: 2 });
    const team5 = await this.createTeam({ name: "تشيلسي", points: 420, wins: 1 });

    // Create player
    await this.createPlayer({ name: "أحمد محمد", teamId: team1.id });

    // Create some todos
    await this.createTodo({ teamId: team1.id, text: "تحضير المعدات للمباراة القادمة", completed: false });
    await this.createTodo({ teamId: team1.id, text: "مراجعة تكتيكات الفريق", completed: true });
    await this.createTodo({ teamId: team1.id, text: "تنظيم جلسة تدريبية إضافية", completed: false });
    await this.createTodo({ teamId: team1.id, text: "حجز الملعب لمباراة الودية", completed: false });
  }

  async getPlayer(id: string): Promise<Player | undefined> {
    return this.players.get(id);
  }

  async createPlayer(insertPlayer: InsertPlayer): Promise<Player> {
    const id = randomUUID();
    const player: Player = { ...insertPlayer, id };
    this.players.set(id, player);
    return player;
  }

  async getTeam(id: string): Promise<Team | undefined> {
    return this.teams.get(id);
  }

  async getAllTeams(): Promise<Team[]> {
    return Array.from(this.teams.values()).sort((a, b) => b.points - a.points);
  }

  async createTeam(insertTeam: InsertTeam): Promise<Team> {
    const id = randomUUID();
    const team: Team = { ...insertTeam, id };
    this.teams.set(id, team);
    return team;
  }

  async updateTeamPoints(id: string, points: number): Promise<Team | undefined> {
    const team = this.teams.get(id);
    if (team) {
      const updatedTeam = { ...team, points };
      this.teams.set(id, updatedTeam);
      return updatedTeam;
    }
    return undefined;
  }

  async getTodosByTeam(teamId: string): Promise<Todo[]> {
    return Array.from(this.todos.values()).filter(todo => todo.teamId === teamId);
  }

  async createTodo(insertTodo: InsertTodo): Promise<Todo> {
    const id = randomUUID();
    const todo: Todo = { ...insertTodo, id };
    this.todos.set(id, todo);
    return todo;
  }

  async updateTodo(id: string, updates: Partial<Todo>): Promise<Todo | undefined> {
    const todo = this.todos.get(id);
    if (todo) {
      const updatedTodo = { ...todo, ...updates };
      this.todos.set(id, updatedTodo);
      return updatedTodo;
    }
    return undefined;
  }

  async deleteTodo(id: string): Promise<boolean> {
    return this.todos.delete(id);
  }
}

export const storage = new MemStorage();
