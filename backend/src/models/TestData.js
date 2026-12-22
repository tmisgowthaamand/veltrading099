import mongoose from 'mongoose';

const testDataSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Name is required'],
      trim: true,
      maxlength: [100, 'Name cannot be more than 100 characters'],
    },
    description: {
      type: String,
      trim: true,
      maxlength: [500, 'Description cannot be more than 500 characters'],
    },
    value: {
      type: Number,
      default: 0,
    },
    isActive: {
      type: Boolean,
      default: true,
    },
    metadata: {
      type: Map,
      of: String,
    },
  },
  {
    timestamps: true, // Adds createdAt and updatedAt fields
    collection: 'testdata', // Explicit collection name
  }
);

// Add indexes
testDataSchema.index({ name: 1 });
testDataSchema.index({ isActive: 1 });

// Add a method to get formatted data
testDataSchema.methods.getFormattedData = function () {
  return {
    id: this._id,
    name: this.name,
    description: this.description,
    value: this.value,
    isActive: this.isActive,
    createdAt: this.createdAt,
    updatedAt: this.updatedAt,
  };
};

const TestData = mongoose.model('TestData', testDataSchema);

export default TestData;
