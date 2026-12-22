import mongoose from 'mongoose';
import dotenv from 'dotenv';

dotenv.config();

const testConnection = async () => {
  try {
    console.log('🔄 Testing MongoDB connection...\n');
    
    const mongoURI = `${process.env.MONGODB_URI}${process.env.DB_NAME}?retryWrites=true&w=majority`;
    console.log('📍 Connecting to:', mongoURI.replace(/:[^:]*@/, ':****@')); // Hide password in log
    
    const conn = await mongoose.connect(mongoURI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });

    console.log('\n✅ MongoDB Connection Successful!');
    console.log('📦 Database:', conn.connection.name);
    console.log('🌐 Host:', conn.connection.host);
    console.log('🔌 Port:', conn.connection.port);
    console.log('📊 Ready State:', conn.connection.readyState === 1 ? 'Connected' : 'Not Connected');
    
    // List collections
    const collections = await conn.connection.db.listCollections().toArray();
    console.log('\n📂 Collections in database:');
    if (collections.length > 0) {
      collections.forEach(col => console.log(`   - ${col.name}`));
    } else {
      console.log('   (No collections yet)');
    }
    
    await mongoose.connection.close();
    console.log('\n👋 Connection closed successfully');
    
  } catch (error) {
    console.error('\n❌ MongoDB Connection Failed!');
    console.error('Error:', error.message);
    
    if (error.message.includes('authentication')) {
      console.error('\n💡 Tip: Check your database username and password');
    } else if (error.message.includes('ENOTFOUND')) {
      console.error('\n💡 Tip: Check your internet connection and MongoDB URI');
    }
    
    process.exit(1);
  }
};

testConnection();
