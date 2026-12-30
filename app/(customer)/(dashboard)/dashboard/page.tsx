import Link from "next/link";
import {
  ArrowRight,
  Package,
  Clock,
  Heart,
  MessageSquare,
  Check,
  AlertCircle,
} from "lucide-react";
import DashboardCard from "../../_components/dashboard/DashboardCard";

const stats = [
  {
    label: "Total Orders",
    value: 12,
    note: "+2 this month",
    icon: Package,
    tone: "text-forest-soft",
  },
  {
    label: "Active Pickup",
    value: 2,
    note: "1 ready soon",
    icon: Clock,
    tone: "text-forest-soft",
  },
  {
    label: "Wishlist Items",
    value: 8,
    note: "+1 this week",
    icon: Heart,
    tone: "text-forest-soft",
  },
  {
    label: "Unread Updates",
    value: 3,
    note: "Needs attention",
    icon: MessageSquare,
    tone: "text-maroon",
  },
];

const activity = [
  {
    icon: Check,
    title: "Order submitted",
    text: "Order #VDB-2026-00142 received by our team.",
    time: "2h ago",
    bg: "bg-mist",
  },
  {
    icon: AlertCircle,
    title: "Replacement proposed",
    text: "Milk Chocolate Bar offered for Classic Chocolate Bar.",
    time: "1h ago",
    bg: "bg-mustard/20 text-mustard",
  },
  {
    icon: MessageSquare,
    title: "Customer response received",
    text: "You accepted the replacement for order #VDB-2026-00138.",
    time: "Yesterday",
    bg: "bg-blush text-maroon",
  },
  {
    icon: Clock,
    title: "Order status updated",
    text: "Order #VDB-2026-00138 is now Ready for Pickup.",
    time: "2d ago",
    bg: "bg-line/60",
  },
];

const messages = [
  {
    title: "Order #VDB-2026-00142 · Replacement",
    text: "One of the items in your pickup request is currently unavailable...",
    time: "1h ago",
    bg: "bg-blush text-maroon",
  },
  {
    title: "Order #VDB-2026-00138 · Ready",
    text: "Your order is ready for pickup. Please collect it within 48 hours.",
    time: "2d ago",
    bg: "bg-mist",
  },
];

const wishlist = [
  { name: "Classic Chocolate Bar", category: "Chocolates", price: "$2.49" },
  { name: "Potato Chips", category: "Snacks", price: "$3.29" },
  { name: "Packaged Biscuits", category: "Groceries", price: "$3.75" },
];

const steps = ["Review", "Preparing", "Ready", "Picked Up"];
const currentStep = 1;

export default function DashboardPage() {
  const userName = "Sarah"; // TODO: from session

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="font-slab text-2xl font-medium text-forest-deep sm:text-3xl">
            Welcome back, <span className="text-maroon">{userName}!</span>
          </h1>
          <p className="mt-1 text-sm text-muted">
            Here&apos;s what&apos;s happening with your Village DB account.
          </p>
        </div>
        <Link
          href="/orders"
          className="inline-flex items-center gap-2 rounded-control bg-forest px-5 py-3 text-sm font-medium text-white transition hover:bg-forest-deep"
        >
          View My Orders <ArrowRight className="size-4" />
        </Link>
      </div>

      {/* Stats */}
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map(({ label, value, note, icon: Icon, tone }) => (
          <div
            key={label}
            className="rounded-card border border-line bg-white p-5 shadow-card"
          >
            <span className="grid size-9 place-items-center rounded-control bg-cream text-forest">
              <Icon className="size-4" />
            </span>
            <p className="mt-4 text-[11px] uppercase tracking-wider text-muted">
              {label}
            </p>
            <p className="font-slab text-3xl font-medium text-forest-deep">
              {value}
            </p>
            <p className={`mt-1 text-xs ${tone}`}>{note}</p>
          </div>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Recent Activity */}
        <DashboardCard
          title="Recent Activity"
          action={{ label: "View All", href: "/messages" }}
        >
          <ul className="divide-y divide-line">
            {activity.map(({ icon: Icon, title, text, time, bg }) => (
              <li key={title} className="flex items-start gap-3 px-5 py-4">
                <span
                  className={`grid size-8 shrink-0 place-items-center rounded-control ${bg}`}
                >
                  <Icon className="size-4" />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-medium text-forest-deep">
                    {title}
                  </p>
                  <p className="text-xs text-muted">{text}</p>
                </div>
                <span className="shrink-0 text-xs text-muted">{time}</span>
              </li>
            ))}
          </ul>
        </DashboardCard>

        {/* Current Pickup Order */}
        <DashboardCard
          title="Current Pickup Order"
          action={{ label: "View Order", href: "/orders" }}
        >
          <div className="p-5">
            <div className="flex items-center justify-between">
              <p className="font-slab font-medium text-forest-deep">
                #VDB-2026-00142
              </p>
              <span className="rounded-pill bg-mustard/20 px-2.5 py-1 text-[11px] font-medium text-cocoa">
                ● Preparing
              </span>
            </div>
            <p className="mt-1 text-xs text-muted">Placed Dec 5, 2026</p>
            <p className="mt-4 rounded-control bg-paper p-3 text-xs leading-relaxed text-ink">
              Classic Chocolate Bar (2), Potato Chips (1), Packaged Biscuits
              (3), Fruit Juice (1)
            </p>
            <div className="mt-4 grid grid-cols-4 gap-2">
              {steps.map((step, i) => (
                <span
                  key={step}
                  className={`rounded-control border py-2 text-center text-xs ${
                    i === currentStep
                      ? "border-forest bg-forest font-medium text-white"
                      : i < currentStep
                        ? "border-cream bg-cream text-forest-deep"
                        : "border-line bg-white text-muted"
                  }`}
                >
                  {step}
                </span>
              ))}
            </div>
          </div>
        </DashboardCard>

        {/* Recent Messages */}
        <DashboardCard
          title="Recent Messages"
          action={{ label: "View Messages", href: "/messages" }}
        >
          <ul className="divide-y divide-line">
            {messages.map(({ title, text, time, bg }) => (
              <li key={title} className="flex items-start gap-3 px-5 py-4">
                <span
                  className={`grid size-8 shrink-0 place-items-center rounded-control ${bg}`}
                >
                  <MessageSquare className="size-4" />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-medium text-forest-deep">
                    {title}
                  </p>
                  <p className="truncate text-xs text-muted">{text}</p>
                </div>
                <span className="shrink-0 text-xs text-muted">{time}</span>
              </li>
            ))}
          </ul>
        </DashboardCard>

        {/* Wishlist Preview */}
        <DashboardCard
          title="Wishlist Preview"
          action={{ label: "View Wishlist", href: "/wishlist" }}
        >
          <ul className="space-y-2 p-4">
            {wishlist.map(({ name, category, price }) => (
              <li
                key={name}
                className="flex items-center gap-3 rounded-control bg-paper p-3"
              >
                <span className="size-10 shrink-0 rounded-control bg-sand/60" />
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-medium text-forest-deep">{name}</p>
                  <p className="text-xs text-muted">{category}</p>
                </div>
                <span className="text-sm font-semibold text-forest-deep">
                  {price}
                </span>
              </li>
            ))}
          </ul>
        </DashboardCard>
      </div>
    </div>
  );
}
