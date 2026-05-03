export const CalendarService = {
  /**
   * Fetch upcoming events from Google Calendar
   */
  async getUpcomingEvents(accessToken: string): Promise<any[]> {
    if (!accessToken) throw new Error("No access token provided");
    
    const timeMin = new Date().toISOString();
    const response = await fetch(
      `https://www.googleapis.com/calendar/v3/calendars/primary/events?timeMin=${timeMin}&maxResults=10&singleEvents=true&orderBy=startTime`,
      {
        headers: {
          Authorization: `Bearer ${accessToken}`,
          'Content-Type': 'application/json',
        },
      }
    );
    
    if (!response.ok) {
        throw new Error('Failed to fetch calendar events');
    }

    const data = await response.json();
    return data.items || [];
  },

  /**
   * Create a new event representing a task deadline or meeting
   */
  async createEvent(accessToken: string, summary: string, description: string, startTime: string, endTime: string) {
      if (!accessToken) throw new Error("No access token provided");

      const event = {
        summary,
        description,
        start: { dateTime: startTime },
        end: { dateTime: endTime },
      };

      const response = await fetch(
        `https://www.googleapis.com/calendar/v3/calendars/primary/events`,
        {
          method: 'POST',
          headers: {
            Authorization: `Bearer ${accessToken}`,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(event),
        }
      );

      if (!response.ok) {
          throw new Error('Failed to create calendar event');
      }

      return await response.json();
  }
};
