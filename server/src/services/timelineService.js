export const pushTimelineEntry = (booking, status, label = status) => {
  booking.timeline.push({
    status,
    label,
    timestamp: new Date()
  });
};
