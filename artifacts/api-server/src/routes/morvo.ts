import { Router, type IRouter } from "express";
import {
  CreateCustomerBody,
  CreateMaterialBody,
  CreateOrderBody,
  GetDashboardSummaryResponse,
  GetOrdersTrendResponse,
  GetReportsSummaryResponse,
  GetRevenueTrendResponse,
  GetSettingsResponse,
  ListCustomersQueryParams,
  ListCustomersResponse,
  ListDispatchesResponse,
  ListInvoicesResponse,
  ListMaterialsResponse,
  ListOrdersQueryParams,
  ListOrdersResponse,
  ListProductionJobsResponse,
  UpdateMaterialBody,
  UpdateMaterialParams,
  UpdateOrderStatusBody,
  UpdateOrderStatusParams,
  UpdateProductionJobStatusBody,
  UpdateProductionJobStatusParams,
  UpdateSettingsBody,
} from "@workspace/api-zod";
import { isMongoReady } from "../config/database";
import {
  CustomerModel,
  DispatchModel,
  InvoiceModel,
  MaterialModel,
  OrderModel,
  ProductionJobModel,
  SettingsModel,
} from "../models/morvo";

type Order = {
  id: string;
  orderId: string;
  customer: string;
  product: string;
  quantity: number;
  material: string;
  color: string;
  priority: string;
  deliveryDate: string;
  paymentStatus: string;
  status: string;
  amount: number;
};

type Customer = {
  id: string;
  name: string;
  businessName: string;
  gst: string;
  phone: string;
  email: string;
  address: string;
  type: string;
  outstanding: number;
  orders: number;
  lastOrder: string;
};

type Material = {
  id: string;
  brand: string;
  type: string;
  color: string;
  initialWeight: number;
  currentWeight: number;
  minimumStock: number;
  purchasePrice: number;
  supplier: string;
  status: string;
};

type ProductionJob = {
  id: string;
  orderId: string;
  product: string;
  printer: string;
  material: string;
  filamentUsed: number;
  printTime: string;
  completionTime: string;
  status: string;
  failureReason: string;
};

type Dispatch = {
  id: string;
  orderId: string;
  customer: string;
  courier: string;
  trackingId: string;
  dispatchDate: string;
  deliveryDate: string;
  status: string;
  deliveryPerson: string;
  vehicle: string;
};

type Invoice = {
  id: string;
  number: string;
  customer: string;
  amount: number;
  gst: number;
  status: string;
  paymentMode: string;
  issuedAt: string;
};

const orders: Order[] = [
  {
    id: "ord-1001",
    orderId: "MOR-24081",
    customer: "Aarav Mehta",
    product: "Custom Trophy Set",
    quantity: 18,
    material: "PLA",
    color: "Matte Black",
    priority: "High",
    deliveryDate: "2026-08-19",
    paymentStatus: "Paid",
    status: "Printing",
    amount: 18400,
  },
  {
    id: "ord-1002",
    orderId: "MOR-24080",
    customer: "Maya Jewels",
    product: "Display Busts",
    quantity: 12,
    material: "Resin",
    color: "Ivory",
    priority: "Medium",
    deliveryDate: "2026-08-20",
    paymentStatus: "Pending",
    status: "Post Processing",
    amount: 12600,
  },
  {
    id: "ord-1003",
    orderId: "MOR-24079",
    customer: "Kite & Co.",
    product: "Desk Organizer Batch",
    quantity: 35,
    material: "PETG",
    color: "Cloud White",
    priority: "Low",
    deliveryDate: "2026-08-21",
    paymentStatus: "Paid",
    status: "Ready",
    amount: 9800,
  },
  {
    id: "ord-1004",
    orderId: "MOR-24078",
    customer: "Northstar Schools",
    product: "STEM Classroom Kit",
    quantity: 50,
    material: "PLA",
    color: "Signal Blue",
    priority: "Medium",
    deliveryDate: "2026-08-22",
    paymentStatus: "Paid",
    status: "Pending",
    amount: 27500,
  },
  {
    id: "ord-1005",
    orderId: "MOR-24077",
    customer: "Arbor Automations",
    product: "Replacement Enclosures",
    quantity: 24,
    material: "ABS",
    color: "Graphite",
    priority: "High",
    deliveryDate: "2026-08-18",
    paymentStatus: "Paid",
    status: "Delivered",
    amount: 21400,
  },
];

const customers: Customer[] = [
  {
    id: "cus-001",
    name: "Aarav Mehta",
    businessName: "Mehta Events",
    gst: "27AABCM1042P1ZQ",
    phone: "+91 98765 44321",
    email: "aarav@mehtaevents.in",
    address: "Andheri East, Mumbai",
    type: "Corporate",
    outstanding: 0,
    orders: 18,
    lastOrder: "2 days ago",
  },
  {
    id: "cus-002",
    name: "Maya Shah",
    businessName: "Maya Jewels",
    gst: "27AAQFM8821D1ZK",
    phone: "+91 98203 11872",
    email: "maya@mayajewels.in",
    address: "Zaveri Bazaar, Mumbai",
    type: "Jeweller",
    outstanding: 12600,
    orders: 9,
    lastOrder: "3 days ago",
  },
  {
    id: "cus-003",
    name: "Rohan Kapoor",
    businessName: "Kite & Co.",
    gst: "27AAGFK2041G1ZV",
    phone: "+91 90043 77628",
    email: "rohan@kiteandco.in",
    address: "Lower Parel, Mumbai",
    type: "Corporate",
    outstanding: 0,
    orders: 27,
    lastOrder: "5 days ago",
  },
];

const materials: Material[] = [
  {
    id: "mat-001",
    brand: "Bambu Lab",
    type: "PLA",
    color: "Matte Black",
    initialWeight: 1000,
    currentWeight: 420,
    minimumStock: 700,
    purchasePrice: 1650,
    supplier: "3D Mart India",
    status: "Warning",
  },
  {
    id: "mat-002",
    brand: "eSUN",
    type: "PETG",
    color: "Cloud White",
    initialWeight: 1000,
    currentWeight: 860,
    minimumStock: 700,
    purchasePrice: 1450,
    supplier: "Filament Hub",
    status: "Healthy",
  },
  {
    id: "mat-003",
    brand: "Siraya Tech",
    type: "Resin",
    color: "Ivory",
    initialWeight: 1000,
    currentWeight: 240,
    minimumStock: 300,
    purchasePrice: 3200,
    supplier: "Resin Works",
    status: "Critical",
  },
  {
    id: "mat-004",
    brand: "Bambu Lab",
    type: "ABS",
    color: "Graphite",
    initialWeight: 1000,
    currentWeight: 730,
    minimumStock: 700,
    purchasePrice: 1900,
    supplier: "3D Mart India",
    status: "Healthy",
  },
];

const productionJobs: ProductionJob[] = [
  {
    id: "job-001",
    orderId: "MOR-24081",
    product: "Custom Trophy Set",
    printer: "X1 Carbon · Bay 01",
    material: "PLA · Matte Black",
    filamentUsed: 286,
    printTime: "04h 32m",
    completionTime: "Today, 16:40",
    status: "Printing",
    failureReason: "",
  },
  {
    id: "job-002",
    orderId: "MOR-24080",
    product: "Display Busts",
    printer: "P1S · Bay 02",
    material: "Resin · Ivory",
    filamentUsed: 194,
    printTime: "03h 12m",
    completionTime: "Today, 14:15",
    status: "Completed",
    failureReason: "",
  },
  {
    id: "job-003",
    orderId: "MOR-24079",
    product: "Desk Organizer Batch",
    printer: "X1 Carbon · Bay 03",
    material: "PETG · Cloud White",
    filamentUsed: 362,
    printTime: "06h 48m",
    completionTime: "Today, 11:10",
    status: "Completed",
    failureReason: "",
  },
  {
    id: "job-004",
    orderId: "MOR-24076",
    product: "Prototype Housing",
    printer: "A1 Mini · Bay 04",
    material: "TPU · Charcoal",
    filamentUsed: 86,
    printTime: "02h 02m",
    completionTime: "Yesterday, 18:20",
    status: "Failed",
    failureReason: "Layer shift",
  },
];

const dispatches: Dispatch[] = [
  {
    id: "dsp-001",
    orderId: "MOR-24077",
    customer: "Arbor Automations",
    courier: "Blue Dart",
    trackingId: "BD-78451299",
    dispatchDate: "2026-08-17",
    deliveryDate: "2026-08-18",
    status: "Delivered",
    deliveryPerson: "Vikram Patil",
    vehicle: "MH 01 DR 4421",
  },
  {
    id: "dsp-002",
    orderId: "MOR-24074",
    customer: "Vertex Labs",
    courier: "Delhivery",
    trackingId: "DL-66109234",
    dispatchDate: "2026-08-17",
    deliveryDate: "2026-08-19",
    status: "In Transit",
    deliveryPerson: "",
    vehicle: "",
  },
  {
    id: "dsp-003",
    orderId: "MOR-24071",
    customer: "Tara Learning",
    courier: "Local Delivery",
    trackingId: "LOCAL-0231",
    dispatchDate: "2026-08-18",
    deliveryDate: "2026-08-18",
    status: "Out for Delivery",
    deliveryPerson: "Nikhil Rao",
    vehicle: "MH 02 CJ 1980",
  },
];

const invoices: Invoice[] = [
  { id: "inv-001", number: "MOR-INV-1082", customer: "Aarav Mehta", amount: 18400, gst: 3312, status: "Paid", paymentMode: "UPI", issuedAt: "Today" },
  { id: "inv-002", number: "MOR-INV-1081", customer: "Maya Jewels", amount: 12600, gst: 2268, status: "Pending", paymentMode: "Credit", issuedAt: "Yesterday" },
  { id: "inv-003", number: "MOR-INV-1080", customer: "Kite & Co.", amount: 9800, gst: 1764, status: "Paid", paymentMode: "Bank", issuedAt: "Yesterday" },
  { id: "inv-004", number: "MOR-INV-1079", customer: "Northstar Schools", amount: 27500, gst: 4950, status: "Paid", paymentMode: "Bank", issuedAt: "2 days ago" },
];

let settings = {
  businessName: "MORVO ERP",
  gst: "27AAGCM8214L1ZP",
  invoicePrefix: "MOR-INV",
  defaultPrinter: "X1 Carbon · Bay 01",
  theme: "system",
  backupEnabled: true,
};

function normalize<T>(document: Record<string, unknown>): T {
  const { _id, ...rest } = document;
  return { ...rest, id: String(_id ?? document.id) } as T;
}

const router: IRouter = Router();

router.get("/dashboard/summary", (_req, res) => {
  const data = GetDashboardSummaryResponse.parse({
    metrics: [
      { label: "Today's orders", value: "12", change: 18.4, tone: "blue" },
      { label: "In progress", value: "08", change: 6.2, tone: "violet" },
      { label: "Ready to dispatch", value: "05", change: 12.1, tone: "green" },
      { label: "Pending payments", value: "₹42,800", change: -4.6, tone: "amber" },
      { label: "Today's revenue", value: "₹1,24,600", change: 22.8, tone: "blue" },
      { label: "Monthly revenue", value: "₹8,42,300", change: 14.9, tone: "green" },
    ],
    lowMaterialAlerts: materials.filter((material) => material.status !== "Healthy").length,
    tasks: [
      { id: "task-1", title: "Print customer A's trophy set", meta: "Due today · High priority", done: false },
      { id: "task-2", title: "Pack Maya Jewels order", meta: "Ready for post-processing", done: false },
      { id: "task-3", title: "Follow up on pending payment", meta: "₹12,600 · Maya Jewels", done: false },
      { id: "task-4", title: "Check Bay 04 calibration", meta: "Maintenance due this week", done: true },
    ],
  });
  res.json(data);
});

router.get("/dashboard/orders-trend", (_req, res) => {
  const data = GetOrdersTrendResponse.parse([
    { label: "12 Aug", value: 18 },
    { label: "13 Aug", value: 24 },
    { label: "14 Aug", value: 21 },
    { label: "15 Aug", value: 32 },
    { label: "16 Aug", value: 28 },
    { label: "17 Aug", value: 36 },
    { label: "18 Aug", value: 42 },
  ]);
  res.json(data);
});

router.get("/dashboard/revenue-trend", (_req, res) => {
  const data = GetRevenueTrendResponse.parse([
    { label: "Mar", value: 486000 },
    { label: "Apr", value: 592000 },
    { label: "May", value: 544000 },
    { label: "Jun", value: 716000 },
    { label: "Jul", value: 732000 },
    { label: "Aug", value: 842300 },
  ]);
  res.json(data);
});

router.get("/orders", (req, res) => {
  const params = ListOrdersQueryParams.parse({
    search: typeof req.query.search === "string" ? req.query.search : undefined,
    status: typeof req.query.status === "string" ? req.query.status : undefined,
    page: typeof req.query.page === "string" ? Number(req.query.page) : undefined,
    pageSize: typeof req.query.pageSize === "string" ? Number(req.query.pageSize) : undefined,
  });
  const search = params.search?.toLowerCase();
  const filterOrders = (records: Order[]) => records.filter((order) => {
    const matchesSearch =
      !search ||
      [order.orderId, order.customer, order.product, order.material]
        .join(" ")
        .toLowerCase()
        .includes(search);
    return matchesSearch && (!params.status || params.status === "All" || order.status === params.status);
  });
  const send = (filtered: Order[]) => {
    const start = (params.page - 1) * params.pageSize;
    res.json(ListOrdersResponse.parse({
      items: filtered.slice(start, start + params.pageSize),
      total: filtered.length,
      page: params.page,
      pageSize: params.pageSize,
    }));
  };
  if (isMongoReady()) {
    OrderModel.find().sort({ createdAt: -1 }).lean().then((records) => {
      send(filterOrders(records.map((record) => normalize<Order>(record))));
    }).catch(() => res.status(500).json({ error: "Unable to load orders" }));
    return;
  }
  send(filterOrders(orders));
});

router.post("/orders", async (req, res) => {
  const input = CreateOrderBody.parse(req.body);
  if (isMongoReady()) {
    const created = await OrderModel.create({
      ...input,
      color: input.color ?? "Unspecified",
      paymentStatus: "Pending",
      status: "Pending",
      orderId: `MOR-${String(24082 + (await OrderModel.countDocuments())).padStart(5, "0")}`,
    });
    res.status(201).json(normalize<Order>(created.toObject()));
    return;
  }
  const order: Order = {
    id: `ord-${Date.now()}`,
    orderId: `MOR-${String(24082 + orders.length).padStart(5, "0")}`,
    customer: input.customer,
    product: input.product,
    quantity: input.quantity,
    material: input.material,
    color: input.color ?? "Unspecified",
    priority: input.priority,
    deliveryDate: input.deliveryDate,
    paymentStatus: "Pending",
    status: "Pending",
    amount: input.amount,
  };
  orders.unshift(order);
  res.status(201).json(order);
});

router.patch("/orders/:orderId/status", async (req, res) => {
  const params = UpdateOrderStatusParams.parse(req.params);
  const input = UpdateOrderStatusBody.parse(req.body);
  if (isMongoReady()) {
    const order = await OrderModel.findOneAndUpdate(
      { $or: [{ _id: params.orderId }, { orderId: params.orderId }] },
      { status: input.status },
      { new: true },
    ).lean();
    if (!order) {
      res.status(404).json({ error: "Order not found" });
      return;
    }
    res.json(normalize<Order>(order));
    return;
  }
  const order = orders.find((candidate) => candidate.id === params.orderId || candidate.orderId === params.orderId);
  if (!order) {
    res.status(404).json({ error: "Order not found" });
    return;
  }
  order.status = input.status;
  res.json(order);
});

router.get("/customers", async (req, res) => {
  const params = ListCustomersQueryParams.parse({
    search: typeof req.query.search === "string" ? req.query.search : undefined,
  });
  const search = params.search?.toLowerCase();
  const filterCustomers = (records: Customer[]) => records.filter((customer) =>
    !search ||
    [customer.name, customer.businessName, customer.email, customer.type]
      .join(" ")
      .toLowerCase()
      .includes(search),
  );
  if (isMongoReady()) {
    const records = await CustomerModel.find().sort({ createdAt: -1 }).lean();
    res.json(ListCustomersResponse.parse(filterCustomers(records.map((record) => normalize<Customer>(record)))));
    return;
  }
  res.json(ListCustomersResponse.parse(filterCustomers(customers)));
});

router.post("/customers", async (req, res) => {
  const input = CreateCustomerBody.parse(req.body);
  if (isMongoReady()) {
    const created = await CustomerModel.create({
      ...input,
      gst: input.gst ?? "Pending",
      outstanding: 0,
      orders: 0,
      lastOrder: "No orders yet",
    });
    res.status(201).json(normalize<Customer>(created.toObject()));
    return;
  }
  const customer: Customer = {
    id: `cus-${Date.now()}`,
    name: input.name,
    businessName: input.businessName,
    gst: input.gst ?? "Pending",
    phone: input.phone,
    email: input.email,
    address: input.address ?? "",
    type: input.type,
    outstanding: 0,
    orders: 0,
    lastOrder: "No orders yet",
  };
  customers.unshift(customer);
  res.status(201).json(customer);
});

router.get("/materials", async (_req, res) => {
  if (isMongoReady()) {
    const records = await MaterialModel.find().sort({ createdAt: -1 }).lean();
    res.json(ListMaterialsResponse.parse(records.map((record) => normalize<Material>(record))));
    return;
  }
  res.json(ListMaterialsResponse.parse(materials));
});

router.post("/materials", async (req, res) => {
  const input = CreateMaterialBody.parse(req.body);
  if (isMongoReady()) {
    const created = await MaterialModel.create({
      ...input,
      initialWeight: input.initialWeight ?? input.currentWeight,
      status: input.currentWeight < 300 ? "Critical" : input.currentWeight < input.minimumStock ? "Warning" : "Healthy",
    });
    res.status(201).json(normalize<Material>(created.toObject()));
    return;
  }
  const material: Material = {
    id: `mat-${Date.now()}`,
    brand: input.brand,
    type: input.type,
    color: input.color,
    initialWeight: input.initialWeight ?? input.currentWeight,
    currentWeight: input.currentWeight,
    minimumStock: input.minimumStock,
    purchasePrice: input.purchasePrice,
    supplier: input.supplier,
    status: input.currentWeight < 300 ? "Critical" : input.currentWeight < input.minimumStock ? "Warning" : "Healthy",
  };
  materials.unshift(material);
  res.status(201).json(material);
});

router.patch("/materials/:materialId", async (req, res) => {
  const params = UpdateMaterialParams.parse(req.params);
  const input = UpdateMaterialBody.parse(req.body);
  if (isMongoReady()) {
    const existing = await MaterialModel.findById(params.materialId).lean();
    if (!existing) {
      res.status(404).json({ error: "Material not found" });
      return;
    }
    const currentWeight = input.currentWeight ?? existing.currentWeight;
    const minimumStock = input.minimumStock ?? existing.minimumStock;
    const material = await MaterialModel.findByIdAndUpdate(
      params.materialId,
      {
        ...input,
        status: input.status ?? (currentWeight < 300 ? "Critical" : currentWeight < minimumStock ? "Warning" : "Healthy"),
      },
      { new: true },
    ).lean();
    res.json(normalize<Material>(material ?? existing));
    return;
  }
  const material = materials.find((candidate) => candidate.id === params.materialId);
  if (!material) {
    res.status(404).json({ error: "Material not found" });
    return;
  }
  if (input.currentWeight !== undefined) material.currentWeight = input.currentWeight;
  if (input.minimumStock !== undefined) material.minimumStock = input.minimumStock;
  material.status = input.status ?? (material.currentWeight < 300 ? "Critical" : material.currentWeight < material.minimumStock ? "Warning" : "Healthy");
  res.json(material);
});

router.get("/production/jobs", async (_req, res) => {
  if (isMongoReady()) {
    const records = await ProductionJobModel.find().sort({ createdAt: -1 }).lean();
    res.json(ListProductionJobsResponse.parse(records.map((record) => normalize<ProductionJob>(record))));
    return;
  }
  res.json(ListProductionJobsResponse.parse(productionJobs));
});

router.patch("/production/jobs/:jobId/status", async (req, res) => {
  const params = UpdateProductionJobStatusParams.parse(req.params);
  const input = UpdateProductionJobStatusBody.parse(req.body);
  if (isMongoReady()) {
    const job = await ProductionJobModel.findByIdAndUpdate(
      params.jobId,
      { status: input.status },
      { new: true },
    ).lean();
    if (!job) {
      res.status(404).json({ error: "Production job not found" });
      return;
    }
    res.json(normalize<ProductionJob>(job));
    return;
  }
  const job = productionJobs.find((candidate) => candidate.id === params.jobId);
  if (!job) {
    res.status(404).json({ error: "Production job not found" });
    return;
  }
  job.status = input.status;
  res.json(job);
});

router.get("/dispatch", async (_req, res) => {
  if (isMongoReady()) {
    const records = await DispatchModel.find().sort({ createdAt: -1 }).lean();
    res.json(ListDispatchesResponse.parse(records.map((record) => normalize<Dispatch>(record))));
    return;
  }
  res.json(ListDispatchesResponse.parse(dispatches));
});

router.get("/invoices", async (_req, res) => {
  if (isMongoReady()) {
    const records = await InvoiceModel.find().sort({ createdAt: -1 }).lean();
    res.json(ListInvoicesResponse.parse(records.map((record) => normalize<Invoice>(record))));
    return;
  }
  res.json(ListInvoicesResponse.parse(invoices));
});

router.get("/reports/summary", (_req, res) => {
  res.json(GetReportsSummaryResponse.parse({
    revenue: 842300,
    grossProfit: 284900,
    netProfit: 196400,
    averageOrderValue: 18420,
    repeatOrderPercent: 68,
    topMaterial: "PLA Matte Black",
    topCategory: "Corporate Gifting",
  }));
});

router.get("/settings", async (_req, res) => {
  if (isMongoReady()) {
    const existing = await SettingsModel.findOne().lean();
    const record = existing ?? (await SettingsModel.create(settings)).toObject();
    res.json(GetSettingsResponse.parse(normalize<Record<string, unknown>>(record as unknown as Record<string, unknown>)));
    return;
  }
  res.json(GetSettingsResponse.parse(settings));
});

router.patch("/settings", async (req, res) => {
  const input = UpdateSettingsBody.parse(req.body);
  if (isMongoReady()) {
    const record = await SettingsModel.findOneAndUpdate({}, input, { new: true, upsert: true }).lean();
    res.json(GetSettingsResponse.parse(normalize<Record<string, unknown>>(record ?? settings)));
    return;
  }
  settings = { ...settings, ...input };
  res.json(settings);
});

export default router;