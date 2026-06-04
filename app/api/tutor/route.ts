// Local AI-tutor bridge. Runs ONLY where the app is hosted on a machine with
// the Claude Code CLI installed and logged in (e.g. `npm run dev` on the
// user's laptop). It shells out to `claude -p`, which rides the user's Claude
// Code login, their Max/Pro subscription, when ANTHROPIC_API_KEY is not set.
// On Vercel or any box without the CLI this returns "unavailable", and the
// client falls back to the bring-your-own-key path (see lib/ai/client.ts).
import { execFile } from "node:child_process";
import { tmpdir } from "node:os";
import { promisify } from "node:util";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const exec = promisify(execFile);

interface ChatMsg {
  role: "user" | "assistant";
  content: string;
}

// GET: detection ping for the Settings page.
export async function GET() {
  const onVercel = !!process.env.VERCEL;
  const hasEnvKey = !!process.env.ANTHROPIC_API_KEY;
  if (onVercel) {
    return Response.json({
      localAvailable: false,
      hasEnvKey,
      reason: "Running on a hosted server, no local Claude Code here. Use a BYOK key.",
    });
  }
  try {
    const { stdout } = await exec("claude", ["--version"], { timeout: 8000 });
    return Response.json({
      localAvailable: true,
      hasEnvKey,
      reason: `Claude Code detected (${stdout.trim()})`,
    });
  } catch {
    return Response.json({
      localAvailable: false,
      hasEnvKey,
      reason: "Claude Code CLI not found on this machine.",
    });
  }
}

// POST: answer a tutor question via the local CLI.
export async function POST(req: Request) {
  let body: { system?: string; messages?: ChatMsg[]; model?: string };
  try {
    body = await req.json();
  } catch {
    return Response.json({ error: "Invalid JSON body" }, { status: 400 });
  }

  const messages = Array.isArray(body.messages) ? body.messages : [];
  if (messages.length === 0) {
    return Response.json({ error: "No messages provided" }, { status: 400 });
  }

  // Embed the tutor framing directly in the prompt so behavior does not depend
  // on CLI system-prompt flags (which vary by version).
  const convo = messages
    .map((m) => `${m.role === "user" ? "Student" : "Tutor"}: ${m.content}`)
    .join("\n\n");
  const prompt = `${body.system ? body.system + "\n\n" : ""}${convo}\n\nTutor:`;

  // Read-only tools + a neutral working directory keep this a safe Q&A call.
  const args = ["-p", prompt, "--output-format", "json", "--allowedTools", "Read"];
  if (body.model) args.push("--model", body.model);

  try {
    const { stdout } = await exec("claude", args, {
      timeout: 90000,
      maxBuffer: 8 * 1024 * 1024,
      cwd: tmpdir(),
      env: process.env,
    });
    let text = stdout.trim();
    try {
      const parsed = JSON.parse(stdout);
      text = (parsed.result ?? parsed.text ?? text).toString().trim();
    } catch {
      // not JSON, use raw stdout
    }
    if (!text) return Response.json({ error: "Empty response from Claude Code" }, { status: 502 });
    return Response.json({ text });
  } catch (e: unknown) {
    const err = e as { code?: string; stderr?: string; message?: string };
    if (err.code === "ENOENT") {
      return Response.json(
        { error: "Claude Code CLI not found. Install it, log in, or use a BYOK API key in Settings." },
        { status: 503 },
      );
    }
    const detail = (err.stderr || err.message || "unknown error").toString().slice(0, 400);
    return Response.json({ error: `Claude Code failed: ${detail}` }, { status: 500 });
  }
}
