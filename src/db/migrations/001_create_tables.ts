import { Knex } from 'knex';

export async function up(knex: Knex): Promise<void> {
  // Create roles table first
  await knex.schema.createTable('roles', (table) => {
    table.increments('id').primary();
    table.string('name').notNullable().unique();
    table.string('description').nullable();
    table.boolean('can_manage_orders').defaultTo(false);
    table.boolean('can_manage_menu').defaultTo(false);
    table.boolean('can_manage_staff').defaultTo(false);
    table.boolean('can_view_reports').defaultTo(false);
    table.boolean('is_active').defaultTo(true);
    table.timestamps(true, true);
  });

  // Create users table for both staff and customers
  await knex.schema.createTable('users', (table) => {
    table.increments('id').primary();
    table.string('email').notNullable().unique();
    table.string('password_hash').notNullable();
    table.string('first_name').notNullable();
    table.string('last_name').notNullable();
    table.string('phone').nullable();
    table.integer('role_id').unsigned().references('id').inTable('roles').onDelete('RESTRICT');
    table.boolean('is_active').defaultTo(true);
    table.boolean('email_verified').defaultTo(false);
    table.boolean('phone_verified').defaultTo(false);
    table.timestamp('last_login').nullable();
    table.timestamps(true, true);
    
    // Indexes for better performance
    table.index(['email']);
    table.index(['role_id']);
    table.index(['is_active']);
  });
}

export async function down(knex: Knex): Promise<void> {
  // Drop tables in reverse order
  await knex.schema.dropTable('users');
  await knex.schema.dropTable('roles');
} 