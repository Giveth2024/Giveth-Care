import axios from "axios";

export async function GET() {
  try {
    const res = await axios.get("https://zenquotes.io/api/today");
    return new Response(JSON.stringify(res.data), {
      status: 200,
      headers: {
        "Content-Type": "application/json",
        "Access-Control-Allow-Origin": "*"
      }
    });
  } catch (error) {
    return new Response(JSON.stringify({ error: "Failed to fetch quote" }), {
      status: 500
    });
  }
}
