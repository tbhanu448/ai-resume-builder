import mongoose from 'mongoose';

const experienceSchema = new mongoose.Schema(
  {
    company: String,
    role: String,
    startDate: String,
    endDate: String,
    description: String
  },
  { _id: false }
);

const educationSchema = new mongoose.Schema(
  {
    school: String,
    degree: String,
    startDate: String,
    endDate: String
  },
  { _id: false }
);

const resumeSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true
    },
    title: {
      type: String,
      required: true,
      trim: true,
      default: 'Untitled Resume'
    },
    fullName: String,
    email: String,
    phone: String,
    location: String,
    portfolio: String,
    targetRole: String,
    summary: String,
    skills: [String],
    experience: [experienceSchema],
    education: [educationSchema],
    projects: [
      {
        name: String,
        description: String,
        link: String
      }
    ]
  },
  { timestamps: true }
);

export default mongoose.model('Resume', resumeSchema);
