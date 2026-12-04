"use strict";

const http = require("http");
const fs = require("fs");
const path = require("path");

const HOST = "127.0.0.1";
const PORT = 3000;

const ROOT_DIR = __dirname;
const DB_DIR = path.join(ROOT_DIR, "database");
const DB_FILE = path.join(DB_DIR, "data.json");

const EMPTY_DATABASE = {
  books: [],
  mentors: [],
  questions: [],
  profile: {},
  exams: [],
  pastExams: []
};

const collections = [
  "books",
  "mentors",
  "questions",
  "exams",
  "pastExams"
];

const MIME_TYPES = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".svg": "image/svg+xml",
  ".ico": "image/x-icon",
  ".pdf": "application/pdf"
};

function ensureDatabase() {
  if (!fs.existsSync(DB_DIR)) {
    fs.mkdirSync(DB_DIR, { recursive: true });
  }

  if (!fs.existsSync(DB_FILE)) {
    fs.writeFileSync(
      DB_FILE,
      JSON.stringify(EMPTY_DATABASE, null, 2),
      "utf8"
    );
  }
}

function readDatabase() {
  ensureDatabase();

  try {
    const content = fs.readFileSync(DB_FILE, "utf8");
    const database = JSON.parse(content);

    for (const key of Object.keys(EMPTY_DATABASE)) {
      if (database[key] === undefined) {
        database[key] = Array.isArray(EMPTY_DATABASE[key])
          ? []
          : {};
      }
    }

    return database;
  } catch (error) {
    console.error("Database read error:", error.message);
    throw new Error("خطا در خواندن پایگاه داده");
  }
}

async function writeDatabase(database) {
  ensureDatabase();

  await fs.promises.writeFile(
    DB_FILE,
    JSON.stringify(database, null, 2),
    "utf8"
  );
}

function sendJSON(response, statusCode, data) {
  response.writeHead(statusCode, {
    "Content-Type": "application/json; charset=utf-8",
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Methods": "GET, POST, PUT, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type"
  });

  response.end(JSON.stringify(data));
}

function readRequestBody(request) {
  return new Promise((resolve, reject) => {
    let body = "";
    let size = 0;
    const limit = 2 * 1024 * 1024;

    request.on("data", chunk => {
      size += chunk.length;

      if (size > limit) {
        reject(new Error("حجم اطلاعات بیش از حد مجاز است."));
        request.destroy();
        return;
      }

      body += chunk.toString();
    });

    request.on("end", () => {
      try {
        resolve(body ? JSON.parse(body) : {});
      } catch {
        reject(new Error("فرمت JSON معتبر نیست."));
      }
    });

    request.on("error", reject);
  });
}

async function serveFile(request, response, pathname) {
  let decodedPath;

  try {
    decodedPath = decodeURIComponent(pathname);
  } catch {
    sendJSON(response, 400, { error: "مسیر نامعتبر است." });
    return;
  }

  if (decodedPath.includes("\0")) {
    sendJSON(response, 400, { error: "مسیر نامعتبر است." });
    return;
  }

  let relativePath = decodedPath === "/"
    ? "index.html"
    : decodedPath.replace(/^\/+/, "");

  const filePath = path.resolve(ROOT_DIR, relativePath);
  const rootPrefix = ROOT_DIR.endsWith(path.sep)
    ? ROOT_DIR
    : ROOT_DIR + path.sep;

  if (
    filePath !== ROOT_DIR &&
    !filePath.startsWith(rootPrefix)
  ) {
    sendJSON(response, 403, { error: "دسترسی غیرمجاز است." });
    return;
  }

  try {
    const stats = await fs.promises.stat(filePath);

    if (!stats.isFile()) {
      sendJSON(response, 404, { error: "فایل پیدا نشد." });
      return;
    }

    const extension = path.extname(filePath).toLowerCase();
    const contentType = MIME_TYPES[extension] ||
      "application/octet-stream";

    response.writeHead(200, {
      "Content-Type": contentType,
      "Content-Length": stats.size,
      "X-Content-Type-Options": "nosniff"
    });

    if (request.method === "HEAD") {
      response.end();
      return;
    }

    const stream = fs.createReadStream(filePath);
    stream.pipe(response);

    stream.on("error", () => {
      if (!response.headersSent) {
        sendJSON(response, 500, {
          error: "خطا در خواندن فایل."
        });
      } else {
        response.destroy();
      }
    });

  } catch {
    sendJSON(response, 404, { error: "فایل پیدا نشد." });
  }
}

async function handleAPI(request, response, pathname) {
  try {
    if (pathname === "/api/health" && request.method === "GET") {
      sendJSON(response, 200, {
        success: true,
        message: "Tizhoosha server is running"
      });
      return;
    }

    if (pathname === "/api/profile") {
      const database = readDatabase();

      if (request.method === "GET") {
        sendJSON(response, 200, database.profile);
        return;
      }

      if (request.method === "PUT") {
        const profile = await readRequestBody(request);
        database.profile = profile;
        await writeDatabase(database);

        sendJSON(response, 200, {
          success: true,
          message: "پروفایل ذخیره شد.",
          profile
        });
        return;
      }
    }

    const match = pathname.match(/^\/api\/([a-zA-Z]+)$/);

    if (match) {
      const collection = match[1];

      if (!collections.includes(collection)) {
        sendJSON(response, 404, {
          error: "این بخش در سرور وجود ندارد."
        });
        return;
      }

      const database = readDatabase();

      if (request.method === "GET") {
        sendJSON(response, 200, database[collection]);
        return;
      }

      if (request.method === "POST") {
        const item = await readRequestBody(request);

        if (
          !Array.isArray(database[collection])
        ) {
          database[collection] = [];
        }

        database[collection].unshift(item);
        await writeDatabase(database);

        sendJSON(response, 201, {
          success: true,
          message: "اطلاعات ثبت شد.",
          item
        });
        return;
      }
    }

    sendJSON(response, 404, {
      error: "مسیر API پیدا نشد."
    });

  } catch (error) {
    console.error("API error:", error.message);

    sendJSON(response, 500, {
      success: false,
      error: error.message || "خطای داخلی سرور"
    });
  }
}

const server = http.createServer(async (request, response) => {
  response.setHeader("Access-Control-Allow-Origin", "*");
  response.setHeader(
    "Access-Control-Allow-Methods",
    "GET, POST, PUT, HEAD, OPTIONS"
  );
  response.setHeader(
    "Access-Control-Allow-Headers",
    "Content-Type"
  );

  if (request.method === "OPTIONS") {
    response.writeHead(204);
    response.end();
    return;
  }

  let pathname;

  try {
    pathname = new URL(
      request.url,
      `http://${request.headers.host || HOST}`
    ).pathname;
  } catch {
    sendJSON(response, 400, { error: "درخواست نامعتبر است." });
    return;
  }

  if (pathname.startsWith("/api/")) {
    await handleAPI(request, response, pathname);
    return;
  }

  if (request.method === "GET" || request.method === "HEAD") {
    await serveFile(request, response, pathname);
    return;
  }

  sendJSON(response, 405, {
    error: "این روش درخواست پشتیبانی نمی‌شود."
  });
});

ensureDatabase();

server.listen(PORT, HOST, () => {
  console.log("-----------------------------------");
  console.log("Tizhoosha server is running");
  console.log(`Address: http://${HOST}:${PORT}`);
  console.log("-----------------------------------");
});