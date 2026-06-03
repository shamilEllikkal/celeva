import Booking from "@/models/Booking";
import Subscription from "@/models/Subscription";
import Talent from "@/models/Talent";
import User from "@/models/Users";
import { dbConnect } from "@/lib/mongodb";
import { SUBSCRIPTION_PLANS } from "@/lib/subscriptions";

type DatedRecord = {
  createdAt?: Date;
  updatedAt?: Date;
};

type ActivityItem = {
  title: string;
  detail: string;
  time: string;
};

const WEEK_COUNT = 8;

function formatCount(value: number) {
  return new Intl.NumberFormat("en-US").format(value);
}

function formatCurrency(value: number) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(value);
}

function parsePrice(value?: string) {
  if (!value) {
    return 0;
  }

  return Number(value.replace(/[^0-9.]/g, "")) || 0;
}

function getStartOfWeek(date: Date) {
  const next = new Date(date);
  next.setHours(0, 0, 0, 0);
  next.setDate(next.getDate() - next.getDay());
  return next;
}

function getWeekBuckets() {
  const currentWeek = getStartOfWeek(new Date());
  return Array.from({ length: WEEK_COUNT }, (_, index) => {
    const start = new Date(currentWeek);
    start.setDate(start.getDate() - (WEEK_COUNT - 1 - index) * 7);
    return start;
  });
}

function getWeekIndex(date: Date, buckets: Date[]) {
  const week = getStartOfWeek(date).getTime();
  return buckets.findIndex((bucket) => bucket.getTime() === week);
}

function getRelativeTime(date?: Date) {
  if (!date) {
    return "recently";
  }

  const diffMs = Date.now() - date.getTime();
  const minute = 60 * 1000;
  const hour = 60 * minute;
  const day = 24 * hour;

  if (diffMs < minute) {
    return "just now";
  }

  if (diffMs < hour) {
    const minutes = Math.floor(diffMs / minute);
    return `${minutes}m ago`;
  }

  if (diffMs < day) {
    const hours = Math.floor(diffMs / hour);
    return `${hours}h ago`;
  }

  const days = Math.floor(diffMs / day);
  return `${days}d ago`;
}

function getPlanPrice(planId?: string) {
  return SUBSCRIPTION_PLANS.find((plan) => plan.id === planId)?.priceMonthly ?? 0;
}

function getChangeLabel(current: number, previous: number) {
  if (previous === 0 && current === 0) {
    return "No change";
  }

  if (previous === 0) {
    return "+100%";
  }

  const change = Math.round(((current - previous) / previous) * 100);
  return `${change > 0 ? "+" : ""}${change}%`;
}

function countCreatedBetween(items: DatedRecord[], start: Date, end: Date) {
  return items.filter((item) => {
    const createdAt = item.createdAt;
    return createdAt && createdAt >= start && createdAt < end;
  }).length;
}

function getPeriodStarts() {
  const now = new Date();
  const currentStart = new Date(now);
  currentStart.setDate(currentStart.getDate() - 30);

  const previousStart = new Date(now);
  previousStart.setDate(previousStart.getDate() - 60);

  return { currentStart, previousStart, now };
}

export async function getAdminOverview() {
  await dbConnect();

  const [users, talents, bookings, subscriptions] = await Promise.all([
    User.find().select("name email type createdAt").sort({ createdAt: -1 }).lean(),
    Talent.find().select("name slug price createdAt updatedAt").sort({ createdAt: -1 }).lean(),
    Booking.find()
      .select("userName talentSlug talentPrice status createdAt updatedAt")
      .sort({ createdAt: -1 })
      .lean(),
    Subscription.find()
      .select("planId status startedAt cancelledAt createdAt updatedAt")
      .sort({ updatedAt: -1 })
      .lean(),
  ]);

  const { currentStart, previousStart, now } = getPeriodStarts();
  const currentUserCount = countCreatedBetween(users, currentStart, now);
  const previousUserCount = countCreatedBetween(users, previousStart, currentStart);
  const currentTalentCount = countCreatedBetween(talents, currentStart, now);
  const previousTalentCount = countCreatedBetween(talents, previousStart, currentStart);
  const currentBookingCount = countCreatedBetween(bookings, currentStart, now);
  const previousBookingCount = countCreatedBetween(bookings, previousStart, currentStart);

  const totalRevenue = bookings.reduce(
    (sum, booking) => sum + parsePrice(booking.talentPrice),
    0
  );
  const currentRevenue = bookings.reduce((sum, booking) => {
    if (!booking.createdAt || booking.createdAt < currentStart || booking.createdAt >= now) {
      return sum;
    }
    return sum + parsePrice(booking.talentPrice);
  }, 0);
  const previousRevenue = bookings.reduce((sum, booking) => {
    if (
      !booking.createdAt ||
      booking.createdAt < previousStart ||
      booking.createdAt >= currentStart
    ) {
      return sum;
    }
    return sum + parsePrice(booking.talentPrice);
  }, 0);

  const weekBuckets = getWeekBuckets();
  const revenueTrend = Array.from({ length: WEEK_COUNT }, () => 0);
  const bookingVelocity = Array.from({ length: WEEK_COUNT }, () => 0);

  bookings.forEach((booking) => {
    if (!booking.createdAt) {
      return;
    }

    const index = getWeekIndex(booking.createdAt, weekBuckets);
    if (index === -1) {
      return;
    }

    revenueTrend[index] += parsePrice(booking.talentPrice);
    bookingVelocity[index] += 1;
  });

  const activeSubscriptions = subscriptions.filter(
    (subscription) => subscription.status === "active"
  );
  const subscriptionDistribution = SUBSCRIPTION_PLANS.map(
    (plan) =>
      activeSubscriptions.filter((subscription) => subscription.planId === plan.id).length
  );
  const subscriptionRevenue = activeSubscriptions.reduce(
    (sum, subscription) => sum + getPlanPrice(subscription.planId),
    0
  );

  const latestBookings: ActivityItem[] = bookings.slice(0, 2).map((booking) => ({
    title: "New booking request",
    detail: `${booking.userName} requested ${booking.talentSlug}`,
    time: getRelativeTime(booking.createdAt),
  }));

  const latestSubscriptions: ActivityItem[] = subscriptions.slice(0, 2).map((subscription) => ({
    title:
      subscription.status === "cancelled"
        ? "Subscription cancelled"
        : "Subscription activated",
    detail: `${subscription.planId} plan is ${subscription.status}`,
    time: getRelativeTime(subscription.updatedAt ?? subscription.createdAt),
  }));

  const latestTalents: ActivityItem[] = talents.slice(0, 2).map((talent) => ({
    title: "Talent profile added",
    detail: `${talent.name} is now listed`,
    time: getRelativeTime(talent.createdAt),
  }));

  const activities = [...latestBookings, ...latestSubscriptions, ...latestTalents]
    .sort((a, b) => {
      const getTimeValue = (item: ActivityItem) => {
        if (item.time === "just now") {
          return 0;
        }
        const value = Number(item.time.match(/\d+/)?.[0] ?? 999);
        if (item.time.endsWith("m ago")) return value;
        if (item.time.endsWith("h ago")) return value * 60;
        if (item.time.endsWith("d ago")) return value * 60 * 24;
        return 999999;
      };

      return getTimeValue(a) - getTimeValue(b);
    })
    .slice(0, 4);

  return {
    stats: [
      {
        title: "Total users",
        value: formatCount(users.length),
        change: getChangeLabel(currentUserCount, previousUserCount),
      },
      {
        title: "Celebrities",
        value: formatCount(talents.length),
        change: getChangeLabel(currentTalentCount, previousTalentCount),
      },
      {
        title: "Bookings",
        value: formatCount(bookings.length),
        change: getChangeLabel(currentBookingCount, previousBookingCount),
      },
      {
        title: "Revenue",
        value: formatCurrency(totalRevenue + subscriptionRevenue),
        change: getChangeLabel(currentRevenue, previousRevenue),
      },
    ],
    revenueTrend,
    subscriptionDistribution,
    bookingVelocity,
    activities:
      activities.length > 0
        ? activities
        : [
            {
              title: "No activity yet",
              detail: "New bookings, subscriptions, and talent updates will appear here.",
              time: "recently",
            },
          ],
  };
}
