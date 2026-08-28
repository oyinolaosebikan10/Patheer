import "dotenv/config";
import express from "express";
import OpenAI from "openai";
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { fileURLToPath } from "node:url";
import { asyncHandler } from "./middleware/asyncHandler.js";
import { notFoundHandler } from "./middleware/notFound.js";
import { errorHandler } from "./middleware/errorHandler.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const app = express();
const port = Number(process.env.PORT || 3000);
const DEFAULT_OPENAI_MODEL = "gpt-4o-mini";
const client = process.env.OPENAI_API_KEY ? new OpenAI({ apiKey: process.env.OPENAI_API_KEY }) : null;

function getOpenAiModelName() {
  const configuredModel = process.env.OPENAI_MODEL?.trim();
  return configuredModel || DEFAULT_OPENAI_MODEL;
}

function loadCareerData() {
  const source = fs.readFileSync(path.join(__dirname, "public", "careerData.js"), "utf8");
  const context = {};
  vm.createContext(context);
  vm.runInContext(`${source}; this.careerData = careerData;`, context);
  return context.careerData;
}

const careerData = loadCareerData();

function normalize(value) {
  return value.toLocaleLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
}

function findCourse(courseName = "") {
  const target = normalize(courseName);
  return Object.entries(careerData).find(([name]) => normalize(name) === target);
}

function compactCourseContext(courseName, course) {
  return {
    course: courseName,
    description: course.description,
    careerPaths: course.jobs.map((job) => ({
      title: job.title,
      tasks: job.tasks,
      requirements: job.requirements,
      skills: job.skills || [],
      advantages: job.advantages,
      disadvantages: job.disadvantages,
      salary: job.salary,
      companies: job.companies,
      steps: job.steps,
      growth: job.growth
    }))
  };
}

app.use(express.json({ limit: "30kb" }));
// Note: on Vercel, this line is ignored — static files in public/ are served
// directly by Vercel's CDN instead. This still matters for local development
// (npm start / npm run dev), so we keep it pointed at the same folder.
app.use(express.static(path.join(__dirname, "public"), { dotfiles: "deny" }));

app.get("/api/health", (_request, response) => {
  response.json({ ok: true, aiConfigured: Boolean(client) });
});

app.post(
  "/api/career-advice",
  asyncHandler(async (request, response) => {
    const question = typeof request.body?.question === "string" ? request.body.question.trim() : "";
    const courseName = typeof request.body?.courseName === "string" ? request.body.courseName.trim() : "";

    if (!question) {
      const error = new Error("Please send a career question.");
      error.statusCode = 400;
      throw error;
    }

    if (question.length > 1200) {
      const error = new Error("Please send a career question of up to 1,200 characters.");
      error.statusCode = 400;
      throw error;
    }

    if (!client) {
      const error = new Error("AI guidance is not configured yet. Add OPENAI_API_KEY to your .env file and restart the server.");
      error.statusCode = 503;
      throw error;
    }

    const courseMatch = findCourse(courseName);
    const context = courseMatch ? compactCourseContext(...courseMatch) : null;

    let completion;
    try {
      completion = await client.responses.create({
        model: getOpenAiModelName(),
        input: [
          {
            role: "developer",
            content: [{
              type: "input_text",
              text: "You are Patheer, a careful career guidance assistant for students and graduates. Give concise, practical career guidance. Treat supplied course data as the only factual source about that course; do not invent salaries, admission requirements, employers, or professional rules. If information is missing, say so clearly and suggest how to verify it. Do not present your response as a guarantee. Use short headings and bullets where helpful."
            }]
          },
          {
            role: "user",
            content: [{
              type: "input_text",
              text: `Question: ${question}\n\nRelevant verified course data: ${context ? JSON.stringify(context) : "No exact course record was selected. Give general guidance and encourage the user to name a course or career."}`
            }]
          }
        ]
      });
    } catch (openAiError) {
      // Log the real error (invalid key, rate limit, network issue, etc.) for the developer,
      // but never send raw provider error text to the client.
      console.error("OpenAI request failed:", openAiError);
      const error = new Error("Patheer's AI guidance service is currently unavailable. Please try again later.");
      error.statusCode = 502;
      throw error;
    }

    response.json({ answer: completion.output_text || "I could not generate guidance for that question." });
  })
);

app.use(notFoundHandler);
app.use(errorHandler);

app.listen(port, () => {
  console.log(`Patheer is running at http://localhost:${port}`);
});
