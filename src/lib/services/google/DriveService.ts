export const DriveService = {
  /**
   * Search for files related to a project or task
   */
  async searchFiles(accessToken: string, query: string): Promise<any[]> {
    if (!accessToken) throw new Error("No access token provided");
    
    // Example query: name contains 'project plan'
    const q = encodeURIComponent(`name contains '${query}' and trashed = false`);
    const response = await fetch(
      `https://www.googleapis.com/drive/v3/files?q=${q}&fields=files(id,name,webViewLink,iconLink)`,
      {
        headers: {
          Authorization: `Bearer ${accessToken}`,
          'Content-Type': 'application/json',
        },
      }
    );
    
    if (!response.ok) {
        throw new Error('Failed to fetch drive files');
    }

    const data = await response.json();
    return data.files || [];
  },

  /**
   * Create a new Google Doc for a task specification
   */
  async createDocument(accessToken: string, title: string): Promise<any> {
    if (!accessToken) throw new Error("No access token provided");

    // Creating a file in Drive requires a multipart upload if content is included,
    // or a simpler POST if just creating metadata (a blank doc).
    // Using the Docs API or Drive API. Here we use Drive API to create a generic file.
    // mimeType: 'application/vnd.google-apps.document' creates a Google Doc.
    
    const fileMetadata = {
      name: title,
      mimeType: 'application/vnd.google-apps.document'
    };

    const response = await fetch(
      `https://www.googleapis.com/drive/v3/files`,
      {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${accessToken}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(fileMetadata),
      }
    );

    if (!response.ok) {
        throw new Error('Failed to create document');
    }

    return await response.json();
  }
};
