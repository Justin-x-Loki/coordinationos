export const TasksService = {
  /**
   * Fetch tasks from Google Tasks (default list)
   */
  async getTasks(accessToken: string): Promise<any[]> {
    if (!accessToken) throw new Error("No access token provided");
    
    // @default is the user's default task list
    const response = await fetch(
      `https://tasks.googleapis.com/tasks/v1/lists/@default/tasks`,
      {
        headers: {
          Authorization: `Bearer ${accessToken}`,
          'Content-Type': 'application/json',
        },
      }
    );
    
    if (!response.ok) {
        throw new Error('Failed to fetch tasks');
    }

    const data = await response.json();
    return data.items || [];
  },

  /**
   * Sync an app task to Google Tasks
   */
  async createTask(accessToken: string, title: string, notes: string): Promise<any> {
      if (!accessToken) throw new Error("No access token provided");

      const task = {
        title,
        notes,
      };

      const response = await fetch(
        `https://tasks.googleapis.com/tasks/v1/lists/@default/tasks`,
        {
          method: 'POST',
          headers: {
            Authorization: `Bearer ${accessToken}`,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(task),
        }
      );

      if (!response.ok) {
          throw new Error('Failed to create task');
      }

      return await response.json();
  }
};
