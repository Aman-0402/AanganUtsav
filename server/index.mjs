import http from "node:http";
import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DATA_FILE = path.join(__dirname, "data.json");
const PORT = Number(process.env.PORT) || 5185;

function readData() {
  try {
    if (fs.existsSync(DATA_FILE)) {
      return JSON.parse(fs.readFileSync(DATA_FILE, "utf8"));
    }
  } catch {
    // Fall back to empty store if file is corrupted.
  }
  return { functionEnquiries: [], roomEnquiries: [], contactMessages: [] };
}

function writeData(data) {
  fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2), "utf8");
}

function json(res, status, body) {
  res.writeHead(status, {
    "Content-Type": "application/json; charset=utf-8",
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type",
  });
  res.end(JSON.stringify(body));
}

function readBody(req) {
  return new Promise((resolve, reject) => {
    let raw = "";
    req.on("data", (chunk) => {
      raw += chunk;
      if (raw.length > 100_000) reject(new Error("Payload too large"));
    });
    req.on("end", () => {
      try {
        resolve(raw ? JSON.parse(raw) : {});
      } catch {
        reject(new Error("Invalid JSON"));
      }
    });
    req.on("error", reject);
  });
}

const makeRef = (prefix) =>
  `${prefix}-${crypto.randomBytes(3).toString("hex").toUpperCase()}`;

const server = http.createServer(async (req, res) => {
  if (req.method === "OPTIONS") {
    res.writeHead(204, {
      "Access-Control-Allow-Origin": "*",
      "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type",
    });
    res.end();
    return;
  }

  const url = new URL(req.url || "/", `http://localhost:${PORT}`);

  try {
    if (req.method === "GET" && url.pathname === "/api/health") {
      const data = readData();
      json(res, 200, {
        ok: true,
        service: "aanganutsav-api",
        counts: {
          functions: data.functionEnquiries.length,
          rooms: data.roomEnquiries.length,
          messages: data.contactMessages.length,
        },
      });
      return;
    }

    if (req.method === "GET" && url.pathname === "/api/enquiries") {
      json(res, 200, readData());
      return;
    }

    if (req.method === "POST" && url.pathname === "/api/enquiries/function") {
      const body = await readBody(req);
      const name = String(body.name || "").trim();
      const date = String(body.date || "").trim();
      const guests = Number(body.guests);
      if (!name || !date || !Number.isFinite(guests) || guests < 1) {
        json(res, 400, { error: "Name, date, and valid guest count are required." });
        return;
      }
      const entry = {
        id: makeRef("AU-F"),
        name,
        phone: String(body.phone || "").trim(),
        event: String(body.event || "Wedding"),
        date,
        guests,
        venue: String(body.venue || ""),
        plate: String(body.plate || ""),
        look: String(body.look || ""),
        total: Number(body.total) || 0,
        status: "received",
        createdAt: new Date().toISOString(),
      };
      const data = readData();
      data.functionEnquiries.unshift(entry);
      writeData(data);
      json(res, 201, { ok: true, enquiry: entry });
      return;
    }

    if (req.method === "POST" && url.pathname === "/api/enquiries/room") {
      const body = await readBody(req);
      const name = String(body.name || "").trim();
      const checkIn = String(body.checkIn || "").trim();
      const checkOut = String(body.checkOut || "").trim();
      const rooms = Number(body.rooms);
      if (!name || !checkIn || !checkOut || !Number.isFinite(rooms) || rooms < 1) {
        json(res, 400, { error: "Name, check-in, check-out, and room count are required." });
        return;
      }
      const entry = {
        id: makeRef("AU-R"),
        name,
        phone: String(body.phone || "").trim(),
        room: String(body.room || ""),
        rooms,
        checkIn,
        checkOut,
        total: Number(body.total) || 0,
        status: "received",
        createdAt: new Date().toISOString(),
      };
      const data = readData();
      data.roomEnquiries.unshift(entry);
      writeData(data);
      json(res, 201, { ok: true, enquiry: entry });
      return;
    }

    if (req.method === "POST" && url.pathname === "/api/contact") {
      const body = await readBody(req);
      const name = String(body.name || "").trim();
      const message = String(body.message || "").trim();
      if (!name || !message) {
        json(res, 400, { error: "Name and message are required." });
        return;
      }
      const entry = {
        id: makeRef("AU-M"),
        name,
        phone: String(body.phone || "").trim(),
        message,
        createdAt: new Date().toISOString(),
      };
      const data = readData();
      data.contactMessages.unshift(entry);
      writeData(data);
      json(res, 201, { ok: true, message: entry });
      return;
    }

    json(res, 404, { error: "Not found" });
  } catch (err) {
    json(res, 400, { error: err instanceof Error ? err.message : "Bad request" });
  }
});

server.listen(PORT, () => {
  console.log(`AanganUtsav API listening on http://localhost:${PORT}`);
});
