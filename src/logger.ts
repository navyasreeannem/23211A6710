const TOKEN = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJNYXBDbGFpbXMiOnsiYXVkIjoiaHR0cDovLzIwLjI0NC41Ni4xNDQvZXZhbHVhdGlvbi1zZXJ2aWNlIiwiZW1haWwiOiIyMzIxMWE2NzEwLUBidnJpdC5hYy5pbiIsImV4cCI6MTc4MjM3OTU0OSwiaWF0IjoxNzgyMzc4NjQ5LCJpc3MiOiJBZmZvcmQgTWVkaWNhbCBUZWNobm9sb2dpZXMgUHJpdmF0ZSBMaW1pdGVkIiwianRpIjoiMDg4ZTBjNjEtNTI4OC00NjUzLThjMDUtN2U0ZTUwYWI0YmY2IiwibG9jYWxlIjoiZW4tSU4iLCJuYW1lIjoiYW5uZW0gbmF2eWEgc3JlZSIsInN1YiI6ImVkNGUyZDQ2LTY3Y2UtNDhlNy04NzJkLTM4OTc4MDE5OGEyMSJ9LCJlbWFpbCI6IjIzMjExYTY3MTAtQGJ2cml0LmFjLmluIiwibmFtZSI6ImFubmVtIG5hdnlhIHNyZWUiLCJyb2xsTm8iOiIyMzIxMWE2NzEwMCIsImFjY2Vzc0NvZGUiOiJhaFhqdnAiLCJjbGllbnRJRCI6ImVkNGUyZDQ2LTY3Y2UtNDhlNy04NzJkLTM4OTc4MDE5OGEyMSIsImNsaWVudFNlY3JldCI6ImRNUkZ4bWJzVEZRdnhweFMifQ.Sn5oSPsdfa6ihFxMty3RmrLekwQqxljYKqHpDKApmi4";

export async function logEvent(message: string) {
  try {
    await fetch(
      "http://4.224.186.213/evaluation-service/logs",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${TOKEN}`,
        },
        body: JSON.stringify({
          stack: "frontend",
          level: "info",
          package: "component",
          message,
        }),
      }
    );
  } catch (error) {
    console.error("Logging failed:", error);
  }
}