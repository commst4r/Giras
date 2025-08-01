import { db } from "./db";
import { players, teams, todos, events } from "@shared/schema";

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

    // Create multiple players for teams
    await db.insert(players).values([
      // Team 1 players (10 players)
      {
        name: "أحمد محمد",
        teamId: team1.id,
        phoneNumber: "+966501234567",
      },
      {
        name: "خالد أحمد",
        teamId: team1.id,
        phoneNumber: "+966507654321",
      },
      {
        name: "سالم يوسف",
        teamId: team1.id,
        phoneNumber: "+966509876543",
      },
      {
        name: "عمر محمود",
        teamId: team1.id,
        phoneNumber: "+966502468135",
      },
      {
        name: "محمود علي",
        teamId: team1.id,
        phoneNumber: "+966503691470",
      },
      {
        name: "حسام محمد",
        teamId: team1.id,
        phoneNumber: "+966504817392",
      },
      {
        name: "فارس عبدالله",
        teamId: team1.id,
        phoneNumber: "+966505928463",
      },
      {
        name: "طارق أحمد",
        teamId: team1.id,
        phoneNumber: "+966506174859",
      },
      {
        name: "نايف سعد",
        teamId: team1.id,
        phoneNumber: "+966508395627",
      },
      {
        name: "بندر خالد",
        teamId: team1.id,
        phoneNumber: "+966509517384",
      },
      // Team 2 players
      {
        name: "محمد علي", 
        teamId: team2.id,
        phoneNumber: "+966551234567",
      },
      {
        name: "حسن إبراهيم",
        teamId: team2.id,
        phoneNumber: "+966557654321",
      },
      {
        name: "فيصل عبدالله",
        teamId: team2.id,
        phoneNumber: "+966559876543",
      },
      // Team 3 players
      {
        name: "علي أحمد",
        teamId: team3.id,
        phoneNumber: "+966581234567",
      },
      {
        name: "سعد محمد",
        teamId: team3.id,
        phoneNumber: "+966587654321",
      },
      {
        name: "ناصر عبدالرحمن",
        teamId: team3.id,
        phoneNumber: "+966589876543",
      },
      // Team 4 players
      {
        name: "يوسف سالم",
        teamId: team4.id,
        phoneNumber: "+966561234567",
      },
      {
        name: "راشد محمد",
        teamId: team4.id,
        phoneNumber: "+966567654321",
      },
      {
        name: "عبدالله خالد",
        teamId: team4.id,
        phoneNumber: "+966569876543",
      },
    ]);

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

    // Seed events
    const existingEvents = await db.select().from(events);
    if (existingEvents.length === 0) {
      await db.insert(events).values([
        {
          title: "مباراة ضد فريق النجوم",
          date: "2025-08-05",
          time: "17:00",
          location: "ملعب النادي الرئيسي",
          type: "match",
          description: "مباراة مهمة في الدوري المحلي"
        },
        {
          title: "فعالية تدريبية",
          date: "2025-08-03",
          time: "16:30",
          location: "ملعب التدريب",
          type: "event",
          description: "فعالية تدريبية للفريق"
        },
        {
          title: "اجتماع الفريق",
          date: "2025-08-07",
          time: "19:00",
          location: "قاعة الاجتماعات",
          type: "meeting",
          description: "مناقشة الاستراتيجية للمباريات القادمة"
        },
        {
          title: "مباراة ودية",
          date: "2025-08-10",
          time: "18:00",
          location: "ملعب خارجي",
          type: "match",
          description: "مباراة تجريبية لاختبار التشكيلة"
        }
      ]);
      console.log("Events seeded!");
    }

    console.log("Database seeded successfully");
  } catch (error) {
    console.error("Error seeding database:", error);
  }
}