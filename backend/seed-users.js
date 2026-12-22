import mongoose from 'mongoose';
import dotenv from 'dotenv';
import fs from 'node:fs/promises';
import readline from 'node:readline/promises';
import { stdin as input, stdout as output } from 'node:process';
import User from './src/models/User.js';

dotenv.config();

const parseArgs = (argv) => {
  const args = {};
  for (let i = 0; i < argv.length; i += 1) {
    const token = argv[i];
    if (!token.startsWith('--')) continue;
    const key = token.slice(2);
    const next = argv[i + 1];
    if (next && !next.startsWith('--')) {
      args[key] = next;
      i += 1;
    } else {
      args[key] = true;
    }
  }
  return args;
};

const promptUser = async (rl) => {
  const name = (await rl.question('Name: ')).trim();
  const phoneNumber = (await rl.question('Phone number (10 digits): ')).trim();
  const location = (await rl.question('Location: ')).trim();
  const pincode = (await rl.question('Pincode (6 digits): ')).trim();
  const paymentMethod = (await rl.question('Payment method (cash/card/upi): ')).trim().toLowerCase();
  const paymentStatus = ((await rl.question('Payment status (pending/paid) [pending]: ')).trim() || 'pending').toLowerCase();

  return { name, phoneNumber, location, pincode, paymentMethod, paymentStatus };
};

const collectUsers = async (args) => {
  if (args.file) {
    const raw = await fs.readFile(args.file, 'utf8');
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [parsed];
  }

  if (args.name || args.phone || args.phoneNumber) {
    return [
      {
        name: args.name,
        phoneNumber: args.phoneNumber || args.phone,
        location: args.location,
        pincode: args.pincode,
        paymentMethod: (args.paymentMethod || args.payment || '').toLowerCase(),
        paymentStatus: (args.paymentStatus || args.status || 'pending').toLowerCase(),
      },
    ];
  }

  const rl = readline.createInterface({ input, output });
  const users = [];

  try {
    let addMore = true;
    while (addMore) {
      console.log(`\nEnter details for user ${users.length + 1}:`);
      users.push(await promptUser(rl));
      const answer = (await rl.question('Add another user? (y/N): ')).trim().toLowerCase();
      addMore = answer === 'y' || answer === 'yes';
    }
  } finally {
    rl.close();
  }

  return users;
};

const saveUsers = async () => {
  try {
    const args = parseArgs(process.argv.slice(2));
    const usersToSave = await collectUsers(args);

    if (usersToSave.length === 0) {
      console.log('No users provided. Exiting.');
      process.exit(0);
    }

    console.log('\n🔄 Connecting to MongoDB...');
    const mongoURI = `${process.env.MONGODB_URI}${process.env.DB_NAME}?retryWrites=true&w=majority`;
    await mongoose.connect(mongoURI);
    console.log('✅ MongoDB Connected!\n');

    const createdUsers = await User.insertMany(usersToSave, { ordered: true });

    console.log(`✅ Successfully saved ${createdUsers.length} user(s) to MongoDB:\n`);
    createdUsers.forEach((user, index) => {
      console.log(`👤 User ${index + 1}: ${user.name} (${user.phoneNumber}) - ID: ${user._id}`);
    });

    await mongoose.connection.close();
    console.log('\n👋 Database connection closed\n');
    process.exit(0);
  } catch (error) {
    console.error('\n❌ Error saving user(s) to MongoDB:', error.message);
    if (mongoose.connection.readyState !== 0) {
      await mongoose.connection.close();
    }
    process.exit(1);
  }
};

saveUsers();
