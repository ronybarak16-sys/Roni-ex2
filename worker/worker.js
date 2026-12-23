// The chef's menu: dish number -> name, nuts, and a one-line answer.
const DISHES = new Map([
  ["1", { dish: "חומוס ביתי", nuts: false, answer: "החומוס שלנו מוכן בלי אגוזים, רק חומוס, טחינה ולימון." }],
  ["2", { dish: "סלט סלק עם אגוזי מלך", nuts: true, answer: "שימו לב, יש בסלט הזה אגוזי מלך." }],
  ["3", { dish: "עוף בתנור עם תפוחי אדמה", nuts: false, answer: "העוף שלנו מוכן בלי אגוזים, רק עם עשבי תיבול ושמן זית." }],
]);

function json(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Access-Control-Allow-Origin": "*",
    },
  });
}

export default {
  async fetch(request) {
    const id = new URL(request.url).searchParams.get("dish");
    const dish = DISHES.get(id);

    if (!dish) {
      return json({ error: "אין מנה כזאת בתפריט. אפשר לבחור 1, 2 או 3." }, 404);
    }
    return json(dish);
  },
};
