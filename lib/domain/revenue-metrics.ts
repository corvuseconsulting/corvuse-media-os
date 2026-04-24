import { RevenueEvent } from "@/lib/domain/types";
import { safeDivide } from "@/lib/utils/safe-math";

export function calculateRevenueMetrics(events: RevenueEvent[]) {
  const totals = events.reduce(
    (acc, event) => {
      acc.subscribers += event.subscribers;
      acc.replies += event.replies;
      acc.applications += event.applications;
      acc.callsBooked += event.callsBooked;
      acc.callsWon += event.callsWon;
      acc.revenue += event.revenue;
      return acc;
    },
    {
      subscribers: 0,
      replies: 0,
      applications: 0,
      callsBooked: 0,
      callsWon: 0,
      revenue: 0
    }
  );

  return {
    ...totals,
    replyRate: safeDivide(totals.replies, totals.subscribers) * 100,
    applicationRate: safeDivide(totals.applications, totals.subscribers) * 100,
    bookingRate: safeDivide(totals.callsBooked, totals.applications) * 100,
    closeRate: safeDivide(totals.callsWon, totals.callsBooked) * 100,
    revenuePerEngagedLead:
      totals.revenue / Math.max(1, totals.replies + totals.applications + totals.callsBooked)
  };
}
