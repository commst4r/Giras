import { db } from "./db";
import { players, teams, todos } from "@shared/schema";

export async function seedData() {
  try {
    // Check if data already exists
    const existingTeams = await db.select().from(teams);
    if (existingTeams.length > 0) {
      console.log("Database already seeded");
      return;
    }

    // Create teams
    const [team1] = await db.insert(teams).values({
      name: "الأهلي الرياضي",
      points: 1250,
      wins: 4,
    }).returning();

    const [team2] = await db.insert(teams).values({
      name: "برشلونة الرياضي",
      points: 2150,
      wins: 5,
    }).returning();

    const [team3] = await db.insert(teams).values({
      name: "ريال مدريد",
      points: 980,
      wins: 3,
    }).returning();

    const [team4] = await db.insert(teams).values({
      name: "مانشستر يونايتد",
      points: 750,
      wins: 2,
    }).returning();

    const [team5] = await db.insert(teams).values({
      name: "تشيلسي",
      points: 420,
      wins: 1,
    }).returning();

    // Create player
    await db.insert(players).values({
      name: "أحمد محمد",
      teamId: team1.id,
    });

    // Create some todos
    await db.insert(todos).values([
      {
        teamId: team1.id,
        text: "تحضير المعدات للمباراة القادمة",
        completed: false,
      },
      {
        teamId: team1.id,
        text: "مراجعة تكتيكات الفريق",
        completed: true,
      },
      {
        teamId: team1.id,
        text: "تنظيم جلسة تدريبية إضافية",
        completed: false,
      },
      {
        teamId: team1.id,
        text: "حجز الملعب لمباراة الودية",
        completed: false,
      },
    ]);

    console.log("Database seeded successfully");
  } catch (error) {
    console.error("Error seeding database:", error);
  }
}