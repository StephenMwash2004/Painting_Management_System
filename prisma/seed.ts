import { PrismaClient, Role} from "../generated/prisma/client.js";
import * as bcrypt from "bcryptjs";
import { PrismaPg } from "@prisma/adapter-pg";

const adapter = new PrismaPg({
  connectionString: process.env.DATABASE_URL!,
});
const prisma = new PrismaClient({
  adapter,
});

async function main() {
  // Hash passwords
  const adminPassword = await bcrypt.hash("Admin123@", 10);
  const painterPassword = await bcrypt.hash("Painter123@", 10);
  const customerPassword = await bcrypt.hash("Customer123@", 10);

  // Create Admin
  const admin = await prisma.user.create({
    data: {
        name:"Stephen Thiong'o",
        email: "admin@painting.com",
        password: adminPassword,
        role: Role.ADMIN,
    },
  });

  // Create Painter User
  const painterUser = await prisma.user.create({
    data: {
        name:"Daniel Mwangi",
        email: "painter@painting.com",
        password: painterPassword,
        role: Role.PAINTER,
    },
  });

  // Create Customer User
  const customerUser = await prisma.user.create({
    data: {
        name:"Alex Mwangi",
        email: "customer@painting.com",
        password: customerPassword,
      role: Role.CUSTOMER,
    },
  });


  // Create Painter Profile
  const painter = await prisma.painter.create({
    data: {
      fullName: "John",
      phone: "0712345678",
      experienceYears: 5,
      specialization:"Advanced",
      userId: painterUser.id,
    },
  });


  // Create Customer Profile
  const customer = await prisma.customer.create({
    data: {
      fullName: "Stephen Mwangi",
      phone: "0723456789",
      address: "Kirinyaga",
      userId: customerUser.id,
    },
  });


  // Create Materials
  await prisma.material.createMany({
    data: [
      {
        materialName: "White Paint",
        brand:"Gloss",
        quantity: 50,
        unitPrice: 2500,
        unit:"20"
      },
      {
        materialName: "Green Paint",
        brand:"Gloss",
        quantity: 50,
        unitPrice: 2500,
        unit:"20"
      },
      {
        materialName: "Black Paint",
        brand:"Gloss",
        quantity: 50,
        unitPrice: 2500,
        unit:"20"
      },
    ],
  });


  // Create Painting Job
  await prisma.paintingJob.create({
    data: {
        propertyAddress:"12345",
        propertyType:"Apartment",
        paintingType:"EXTERIOR",
        estimatedCost:20000,
        cost:30000,
        description:"Painting out of the Apartment",
        startDate:"2026-04-01",
        endDate:"2027-01-12",
        status:"PENDING",
        customerId:2
    },
  });


  console.log("Database seeded successfully 🌱");
}


main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });