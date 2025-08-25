import { Knex } from 'knex';

export async function seed(knex: Knex): Promise<void> {
  // Deletes ALL existing entries
  await knex('roles').del();

  // Inserts seed entries with restaurant-specific permissions
  await knex('roles').insert([
    {
      id: 1,
      name: 'owner',
      description: 'Restaurant owner with full access to all features',
      can_manage_orders: true,
      can_manage_menu: true,
      can_manage_staff: true,
      can_view_reports: true,
      is_active: true,
    },
    {
      id: 2,
      name: 'manager',
      description: 'Restaurant manager with most administrative access',
      can_manage_orders: true,
      can_manage_menu: true,
      can_manage_staff: true,
      can_view_reports: true,
      is_active: true,
    },
    {
      id: 3,
      name: 'chef',
      description: 'Kitchen staff with menu management access',
      can_manage_orders: true,
      can_manage_menu: true,
      can_manage_staff: false,
      can_view_reports: false,
      is_active: true,
    },
    {
      id: 4,
      name: 'server',
      description: 'Wait staff with order management access',
      can_manage_orders: true,
      can_manage_menu: false,
      can_manage_staff: false,
      can_view_reports: false,
      is_active: true,
    },
    {
      id: 5,
      name: 'cashier',
      description: 'Cashier with order and basic access',
      can_manage_orders: true,
      can_manage_menu: false,
      can_manage_staff: false,
      can_view_reports: false,
      is_active: true,
    },
    {
      id: 6,
      name: 'customer',
      description: 'Customer with access to place orders and view menu',
      can_manage_orders: false,
      can_manage_menu: false,
      can_manage_staff: false,
      can_view_reports: false,
      is_active: true,
    },
  ]);
} 