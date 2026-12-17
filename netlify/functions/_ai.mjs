export async function ask(messages) {
  const r = await fetch("https://openrouter.ai/api/v1/chat/completions", {
    method: "POST",
    headers: { Authorization: "Bearer " + process.env.OPENROUTER_API_KEY, "Content-Type": "application/json" },
    body: JSON.stringify({ model: process.env.MODEL || "google/gemini-2.0-flash-001", messages, temperature: 0.2, response_format: { type: "json_object" } }),
  });
  if (!r.ok) throw new Error("Yapay zekâ hizmeti yanıt vermedi (" + r.status + ").");
  const t = (await r.json()).choices?.[0]?.message?.content || "{}";
  return JSON.parse(t.replace(/```json|```/g, "").trim());
}
export const json = (o, s = 200) => new Response(JSON.stringify(o), { status: s, headers: { "Content-Type": "application/json" } });
