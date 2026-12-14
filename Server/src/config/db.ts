import mongoose from 'mongoose';

export const connectDB = async () => {
    try {
        const uri = process.env.MONGO_URI as string;

        if (!uri) {
            throw new Error('Mongo Uri is not configured.');
        }

        await mongoose.connect(uri, { dbName: 'anime' });
        console.log(`MongoDB is connected!`);
    } catch (error) {
        console.error('MongoDB connection error:', error);
        process.exit(1);
    }
};
