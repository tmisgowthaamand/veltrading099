import mongoose from 'mongoose';

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Name is required'],
      trim: true,
      maxlength: [100, 'Name cannot be more than 100 characters'],
    },
    phoneNumber: {
      type: String,
      required: [true, 'Phone number is required'],
      trim: true,
      match: [/^[0-9]{10}$/, 'Please enter a valid 10-digit phone number'],
    },
    location: {
      type: String,
      required: [true, 'Location is required'],
      trim: true,
    },
    pincode: {
      type: String,
      required: [true, 'Pincode is required'],
      trim: true,
      match: [/^[0-9]{6}$/, 'Please enter a valid 6-digit pincode'],
    },
    paymentMethod: {
      type: String,
      required: [true, 'Payment method is required'],
      enum: ['cash', 'card', 'upi'],
      lowercase: true,
    },
    paymentStatus: {
      type: String,
      enum: ['pending', 'paid'],
      default: 'pending',
      lowercase: true,
    },
    orderTotal: {
      type: Number,
      min: [0, 'Order total cannot be negative'],
    },
    isActive: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true, // Adds createdAt and updatedAt fields
    collection: 'users',
  }
);

// Add indexes
userSchema.index({ phoneNumber: 1 });
userSchema.index({ pincode: 1 });
userSchema.index({ paymentMethod: 1 });
userSchema.index({ paymentStatus: 1 });

// Add method to format user data
userSchema.methods.getFormattedData = function () {
  return {
    id: this._id,
    name: this.name,
    phoneNumber: this.phoneNumber,
    location: this.location,
    pincode: this.pincode,
    paymentMethod: this.paymentMethod,
    paymentStatus: this.paymentStatus,
    orderTotal: this.orderTotal,
    isActive: this.isActive,
    createdAt: this.createdAt,
    updatedAt: this.updatedAt,
  };
};

const User = mongoose.model('User', userSchema);

export default User;
