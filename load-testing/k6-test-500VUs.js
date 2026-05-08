import http from "k6/http";
import { check, sleep } from "k6";

export const options = {
  vus: 500,
  duration: "60s",
};

const BASE_URL = __ENV.BASE_URL || "http://127.0.0.1:53776";

export default function () {
  const healthRes = http.get(`${BASE_URL}/health`);

  check(healthRes, {
    "health is 200": (res) => res.status === 200,
  });

  const itemsRes = http.get(`${BASE_URL}/items`);

  check(itemsRes, {
    "items is 200": (res) => res.status === 200,
  });

  sleep(1);
}