export const endpoints = {
  admin: {
    profile: "/admin/profile",
    events: "/admin/events",
    createEvent: "/admin/events",
    editEvent: (id) => `/admin/events/${id}`,
    deleteEvent: (id) => `/admin/events/${id}`,
    registrations: (id) => `/admin/events/${id}/registrations`,
  },
  auth: {
    login: "/auth/login",
    register: "/auth/register",
  },
  user: {
    events: "/events",
    purchase: (eventId) => `/events/${eventId}/purchase`,
    tickets: "/users/tickets",
  },
  employee: {
    reports: "/employee/reports",
  },
};
