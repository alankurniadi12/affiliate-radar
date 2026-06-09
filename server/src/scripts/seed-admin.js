import 'dotenv/config';

import mongoose from 'mongoose';

import { connectDatabase } from '../config/database.js';
import User from '../models/user.model.js';

const adminData = {
  name: process.env.ADMIN_NAME || 'Admin',
  email: process.env.ADMIN_EMAIL || 'admin@example.com',
  password: process.env.ADMIN_PASSWORD,
  role: 'admin',
  plan: 'free',
  isActive: true
};

const seedAdmin = async () => {
  try {
    if (!adminData.password) {
      throw new Error('ADMIN_PASSWORD is required to seed admin user');
    }

    await connectDatabase(process.env.MONGODB_URI);

    const existingAdmin = await User.findOne({ email: adminData.email }).select('+password');

    if (existingAdmin) {
      existingAdmin.name = adminData.name;
      existingAdmin.password = adminData.password;
      existingAdmin.role = 'admin';
      existingAdmin.plan = existingAdmin.plan || 'free';
      existingAdmin.isActive = true;

      await existingAdmin.save();
      console.log(`Admin user updated: ${adminData.email}`);
    } else {
      await User.create(adminData);
      console.log(`Admin user created: ${adminData.email}`);
    }
  } catch (error) {
    console.error('Failed to seed admin user:', error.message);
    process.exitCode = 1;
  } finally {
    await mongoose.disconnect();
  }
};

seedAdmin();
