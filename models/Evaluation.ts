import mongoose, { Schema, Document, Model } from "mongoose";

export interface IEvaluation extends Document {
  userId: mongoose.Types.ObjectId;
  topic: string;
  transcript: string;
  grammarScore: number;
  vocabularyScore: number;
  overallScore: number;
  suggestions: string[];
  createdAt: Date;
  updatedAt: Date;
}

const EvaluationSchema: Schema<IEvaluation> = new Schema(
  {
    userId: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },
    topic: {
      type: String,
      required: true,
    },
    transcript: {
      type: String,
      required: true,
    },
    grammarScore: {
      type: Number,
      required: true,
      min: 0,
      max: 100,
    },
    vocabularyScore: {
      type: Number,
      required: true,
      min: 0,
      max: 100,
    },
    overallScore: {
      type: Number,
      required: true,
      min: 0,
      max: 100,
    },
    suggestions: {
      type: [String],
      required: true,
      default: [],
    },
  },
  {
    timestamps: true,
  }
);

const Evaluation: Model<IEvaluation> =
  mongoose.models.Evaluation || mongoose.model<IEvaluation>("Evaluation", EvaluationSchema);

export default Evaluation;
