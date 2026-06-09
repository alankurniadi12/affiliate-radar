import mongoose from 'mongoose';

const productSchema = new mongoose.Schema(
  {
    productId: {
      type: String,
      required: true,
      unique: true,
      index: true
    },
    researchDate: {
      type: Date,
      default: Date.now
    },
    productName: {
      type: String,
      required: true,
      trim: true
    },
    normalizedProductName: {
      type: String,
      required: true,
      index: true
    },
    category: {
      type: String,
      required: true,
      trim: true,
      index: true
    },
    viralPotential: {
      type: Number,
      required: true,
      min: 1,
      max: 10
    },
    sellingReason: {
      type: String,
      required: true,
      trim: true
    },
    competition: {
      type: String,
      required: true,
      trim: true,
      index: true
    },
    adFeasibilityScore: {
      type: Number,
      required: true,
      min: 1,
      max: 100
    },
    targetAudience: {
      type: String,
      required: true,
      trim: true
    },
    firstThreeSecondHook: {
      type: String,
      required: true,
      trim: true
    },
    imagePrompt1: {
      type: String,
      required: true,
      trim: true
    },
    videoPrompt1: {
      type: String,
      required: true,
      trim: true
    },
    imagePrompt2: {
      type: String,
      trim: true,
      default: ''
    },
    videoPrompt2: {
      type: String,
      trim: true,
      default: ''
    },
    imagePrompt3: {
      type: String,
      trim: true,
      default: ''
    },
    videoPrompt3: {
      type: String,
      trim: true,
      default: ''
    },
    shortCaption: {
      type: String,
      required: true,
      trim: true
    },
    overlayTextIdeas: {
      type: String,
      trim: true,
      default: ''
    },
    imageUrl: {
      type: String,
      trim: true,
      default: ''
    },
    source: {
      type: String,
      default: 'hermes-agent'
    }
  },
  {
    timestamps: true
  }
);

productSchema.index({ productName: 'text', category: 'text' });
productSchema.index({ createdAt: -1 });
productSchema.index({ viralPotential: -1 });
productSchema.index({ adFeasibilityScore: -1 });

const Product = mongoose.model('Product', productSchema);

export default Product;
