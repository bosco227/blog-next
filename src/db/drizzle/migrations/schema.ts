import { sqliteTable, AnySQLiteColumn, uniqueIndex, text, integer } from "drizzle-orm/sqlite-core"
  import { sql } from "drizzle-orm"

export const posts = sqliteTable("posts", {
	id: text().primaryKey().notNull(),
	slug: text().notNull(),
	title: text().notNull(),
	author: text().notNull(),
	excerpt: text().notNull(),
	content: text().notNull(),
	coverImageUrl: text("cover_image_url").notNull(),
	published: integer().notNull(),
	createdAt: text("created_at").notNull(),
	updatedAt: text("updated_at").notNull(),
},
(table) => [
	uniqueIndex("posts_slug_unique").on(table.slug),
]);

