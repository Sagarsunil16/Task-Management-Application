import mongoose from 'mongoose';
import "dotenv/config";
import { UserModel } from '../models/UserModel';
import { TaskModel } from '../models/TaskModel';
import { TaskStatus } from '../../domain/enums/TaskStatus';
import { TaskPriority } from '../../domain/enums/TaskPriority';
import bcrypt from 'bcrypt';

const seedDB = async () => {
  try {
    const mongoUri = process.env.MONGO_URI || 'mongodb://localhost:27017/task-management';
    await mongoose.connect(mongoUri);
    console.log('Connected to MongoDB for seeding');

    // Clear existing data
    await UserModel.deleteMany({});
    await TaskModel.deleteMany({});
    console.log('Cleared existing data');

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash('password123', salt);

    // Add dummy users
    const user1 = await UserModel.create({
      name: 'Test User 1',
      email: 'test1@example.com',
      password: hashedPassword,
    });

    const user2 = await UserModel.create({
      name: 'Test User 2',
      email: 'test2@example.com',
      password: hashedPassword,
    });

    // Add dummy tasks
    await TaskModel.create([
      {
        title: 'Task 1',
        description: 'Description for Task 1',
        status: TaskStatus.TODO,
        priority: TaskPriority.HIGH,
        userId: user1._id,
        dueDate: new Date(new Date().getTime() + 24 * 60 * 60 * 1000), // tomorrow
      },
      {
        title: 'Task 2',
        description: 'Description for Task 2',
        status: TaskStatus.IN_PROGRESS,
        priority: TaskPriority.MEDIUM,
        userId: user1._id,
      },
      {
        title: 'Task 3',
        description: 'Description for Task 3',
        status: TaskStatus.DONE,
        priority: TaskPriority.LOW,
        userId: user2._id,
      },
    ]);

    console.log('Database seeded successfully');
    process.exit(0);
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
};

seedDB();
