import { PrismaClient, Role } from '@prisma/client'
import bcrypt from 'bcryptjs'
import { faker } from '@faker-js/faker'

const prisma = new PrismaClient()

async function main() {
  // Admin
  const adminPass = await bcrypt.hash('admin123', 10)
  await prisma.user.upsert({
    where: { email: 'admin@example.com' },
    update: {},
    create: {
      email: 'admin@example.com',
      name: 'Admin',
      password: adminPass,
      role: Role.ADMIN,
    },
  })

  // "Categories" we'll just use as tags now (no Category table in the schema)
  const categories = ['Tequila', 'Bourbon', 'Whiskey', 'Vodka']
  const brandName = 'House Select' // Product.brand is a simple string in the current schema

  // Products
  for (let i = 0; i < 30; i++) {
    const cat = categories[i % categories.length]
    const title = `${cat} ${faker.commerce.productName()}`
    const slug = faker.helpers.slugify(title).toLowerCase()

    await prisma.product.create({
      data: {
        title,
        slug,
        brand: brandName, // string field (no Brand relation)
        description: 'Rich notes with smooth finish.', // schema has "description" (not descriptionMd)
        abv: 40,
        volumeMl: 750,
        priceCents: faker.number.int({ min: 1999, max: 9999 }),
        sku: `SKU-${i}-${Date.now()}`,
        tags: ['limited', cat], // store category as a tag
        images: [],
        published: true,
        // compareAtCents: optional, omit unless you want to set it
      },
    })
  }

  console.log('Seed complete')
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
