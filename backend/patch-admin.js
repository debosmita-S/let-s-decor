/**
 * Directly patches the admin user via raw MongoDB updateOne.
 * Bypasses all Mongoose middleware/hooks.
 * Run: node patch-admin.js
 */
import mongoose from 'mongoose';
import dotenv from 'dotenv';
import connectDB from './config/db.js';

dotenv.config();

const run = async () => {
    await connectDB();
    const db = mongoose.connection.db;
    const result = await db.collection('users').updateMany(
        { role: 'admin' },
        { $set: { isVerified: true } }
    );
    console.log(`✅ Patched ${result.modifiedCount} admin user(s) — isVerified set to true.`);
    process.exit(0);
};

run().catch(e => { console.error('❌', e.message); process.exit(1); });
