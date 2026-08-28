import { Schema, model } from "mongoose";

const baseOptions = {
  timestamps: true,
  versionKey: false as const,
};

const orderSchema = new Schema({
  orderId: { type: String, required: true, unique: true, index: true },
  customer: { type: String, required: true, trim: true },
  product: { type: String, required: true, trim: true },
  quantity: { type: Number, required: true, min: 1 },
  material: { type: String, required: true },
  color: { type: String, default: "Unspecified" },
  priority: { type: String, required: true },
  deliveryDate: { type: String, required: true },
  paymentStatus: { type: String, required: true, default: "Pending" },
  status: { type: String, required: true, default: "Pending" },
  amount: { type: Number, required: true, min: 0 },
}, baseOptions);

const customerSchema = new Schema({
  name: { type: String, required: true, trim: true },
  businessName: { type: String, required: true, trim: true },
  gst: { type: String, default: "Pending" },
  phone: { type: String, required: true },
  email: { type: String, required: true, lowercase: true, trim: true },
  address: { type: String, default: "" },
  type: { type: String, required: true },
  outstanding: { type: Number, default: 0, min: 0 },
  orders: { type: Number, default: 0, min: 0 },
  lastOrder: { type: String, default: "No orders yet" },
}, baseOptions);

const materialSchema = new Schema({
  brand: { type: String, required: true, trim: true },
  type: { type: String, required: true },
  color: { type: String, required: true },
  initialWeight: { type: Number, required: true, min: 0 },
  currentWeight: { type: Number, required: true, min: 0 },
  minimumStock: { type: Number, required: true, min: 0 },
  purchasePrice: { type: Number, required: true, min: 0 },
  supplier: { type: String, required: true },
  status: { type: String, required: true, default: "Healthy" },
}, baseOptions);

const productionJobSchema = new Schema({
  orderId: { type: String, required: true, index: true },
  product: { type: String, required: true },
  printer: { type: String, required: true },
  material: { type: String, required: true },
  filamentUsed: { type: Number, required: true, min: 0 },
  printTime: { type: String, required: true },
  completionTime: { type: String, default: "" },
  status: { type: String, required: true },
  failureReason: { type: String, default: "" },
}, baseOptions);

const dispatchSchema = new Schema({
  orderId: { type: String, required: true },
  customer: { type: String, required: true },
  courier: { type: String, required: true },
  trackingId: { type: String, required: true },
  dispatchDate: { type: String, required: true },
  deliveryDate: { type: String, default: "" },
  status: { type: String, required: true },
  deliveryPerson: { type: String, default: "" },
  vehicle: { type: String, default: "" },
}, baseOptions);

const invoiceSchema = new Schema({
  number: { type: String, required: true, unique: true },
  customer: { type: String, required: true },
  amount: { type: Number, required: true, min: 0 },
  gst: { type: Number, required: true, min: 0 },
  status: { type: String, required: true },
  paymentMode: { type: String, required: true },
  issuedAt: { type: String, required: true },
}, baseOptions);

const settingsSchema = new Schema({
  businessName: { type: String, required: true },
  gst: { type: String, required: true },
  invoicePrefix: { type: String, required: true },
  defaultPrinter: { type: String, required: true },
  theme: { type: String, required: true },
  backupEnabled: { type: Boolean, default: true },
}, baseOptions);

export const OrderModel = model("MorvoOrder", orderSchema);
export const CustomerModel = model("MorvoCustomer", customerSchema);
export const MaterialModel = model("MorvoMaterial", materialSchema);
export const ProductionJobModel = model("MorvoProductionJob", productionJobSchema);
export const DispatchModel = model("MorvoDispatch", dispatchSchema);
export const InvoiceModel = model("MorvoInvoice", invoiceSchema);
export const SettingsModel = model("MorvoSettings", settingsSchema);