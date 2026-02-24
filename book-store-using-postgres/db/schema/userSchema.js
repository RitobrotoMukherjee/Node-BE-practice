const table = require('drizzle-orm/pg-core').pgTable;
const t = require('drizzle-orm/pg-core');

const userSchema = table('users', {
    id: t.integer().primaryKey(),
    firstName: t.varchar({ length: 200}),
    lastName: t.varchar({ length: 200}),
    email: t.varchar({ length: 255 }).unique(),
}, (table) => [
    t.uniqueIndex('email_unique_idx').on(table.email)
]);

module.exports = {
    userSchema
};
