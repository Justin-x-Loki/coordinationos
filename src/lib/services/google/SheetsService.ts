export const SheetsService = {
  /**
   * Export task or project data to a new Google Sheet for reporting
   */
  async exportToSheet(accessToken: string, spreadsheetTitle: string, rowData: any[][]): Promise<any> {
    if (!accessToken) throw new Error("No access token provided");

    // 1. Create the spreadsheet
    const createResponse = await fetch(
      `https://sheets.googleapis.com/v4/spreadsheets`,
      {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${accessToken}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          properties: {
            title: spreadsheetTitle
          }
        }),
      }
    );

    if (!createResponse.ok) {
        throw new Error('Failed to create spreadsheet');
    }

    const spreadsheet = await createResponse.json();
    const spreadsheetId = spreadsheet.spreadsheetId;

    // 2. Add data to the spreadsheet
    // Convert rowData (array of arrays) into Sheets API format
    const values = rowData;

    const updateResponse = await fetch(
      `https://sheets.googleapis.com/v4/spreadsheets/${spreadsheetId}/values/Sheet1!A1:append?valueInputOption=USER_ENTERED`,
      {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${accessToken}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          values: values
        }),
      }
    );

    if (!updateResponse.ok) {
        console.error("Failed to append data, but sheet was created.");
    }

    return spreadsheet;
  }
};
