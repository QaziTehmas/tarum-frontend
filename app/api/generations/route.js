import { NextResponse } from "next/server";
import { INITIAL_GENERATIONS, POOL_IMAGES, POOL_VIDEOS } from "@/lib/mockData";

let sessionGenerations = [...INITIAL_GENERATIONS];

function pickContextualImages(prompt, count, seedOffset = 0) {
  const lower = (prompt || "").toLowerCase();
  let preferred = [];

  if (lower.includes("portrait") || lower.includes("woman") || lower.includes("redhead") || lower.includes("smile")) {
    preferred = ["/images/portrait-1.jpg", "/images/portrait-2.jpg", "/images/portrait-3.jpg", "/images/portrait-4.jpg"];
  } else if (lower.includes("cloud") || lower.includes("stair") || lower.includes("sky") || lower.includes("night")) {
    preferred = ["/images/creative-01-stairs.jpg", "/images/hist-09-paris.jpg", "/images/hist-02-mountain.jpg", "/images/creative-03-desert.jpg"];
  } else if (lower.includes("flower") || lower.includes("floral") || lower.includes("orchid") || lower.includes("daisy")) {
    preferred = ["/images/hist-08-floral.jpg", "/images/hist-07-beauty.jpg", "/images/hist-05-cyber.jpg", "/images/creative-02-cosmos.jpg"];
  } else if (lower.includes("cat") || lower.includes("pet") || lower.includes("animal")) {
    preferred = ["/images/hist-12-cat.jpg", "/images/hist-03-forest.jpg", "/images/hist-01-cinema.jpg", "/images/hist-11-candle.jpg"];
  } else if (lower.includes("neon") || lower.includes("cyber") || lower.includes("cosmos") || lower.includes("space")) {
    preferred = ["/images/creative-02-cosmos.jpg", "/images/hist-05-cyber.jpg", "/images/hist-13-neon.jpg", "/images/hist-06-ice.jpg"];
  } else if (lower.includes("arch") || lower.includes("desert") || lower.includes("minimal") || lower.includes("water")) {
    preferred = ["/images/creative-04-arch.jpg", "/images/creative-03-desert.jpg", "/images/hist-14-zen.jpg", "/images/hist-10-sunbeam.jpg"];
  }

  const ordered = [...preferred, ...POOL_IMAGES.filter((img) => !preferred.includes(img))];
  const results = [];
  for (let i = 0; i < count; i++) {
    const idx = (i + seedOffset) % ordered.length;
    results.push(ordered[idx]);
  }
  return results;
}

export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const type = searchParams.get("type");
  const limit = Number(searchParams.get("limit")) || 50;

  let data = sessionGenerations;
  if (type === "image" || type === "video") {
    data = data.filter((g) => g.type === type);
  }

  const flatItems = data.flatMap((batch) =>
    batch.items.map((item) => ({
      id: item.id,
      batchId: batch.id,
      type: item.type,
      imageUrl: item.type === "image" ? item.imageUrl : undefined,
      videoUrl: item.type === "video" ? item.videoUrl : undefined,
      posterUrl: item.posterUrl || item.imageUrl,
      prompt: batch.prompt,
      model: batch.modelName || batch.model,
      aspectRatio: batch.aspectRatio,
      style: batch.style,
      createdAt: batch.createdAt,
      status: batch.status,
    }))
  );

  return NextResponse.json({
    success: true,
    total: data.length,
    data: data.slice(0, limit),
    items: flatItems,
  });
}

export async function POST(request) {
  try {
    const body = await request.json();
    const {
      prompt = "",
      type = "image",
      count = 4,
      aspectRatio = "3:4",
      model = "Flux Pro",
      modelShort = "Model",
      style = "Natural",
      negativePrompt = "",
      seed = "",
      guidance = 7.5,
    } = body;

    const cleanPrompt = String(prompt).trim();
    if (!cleanPrompt) {
      return NextResponse.json(
        { success: false, error: "Please enter a prompt before generating." },
        { status: 400 }
      );
    }

    await new Promise((resolve) => setTimeout(resolve, 900));

    const numericCount = Math.min(Math.max(Number(count) || 4, 1), 4);
    const resolvedSeed =
      seed && !Number.isNaN(Number(seed))
        ? Number(seed)
        : Math.floor(Math.random() * 900000 + 100000);
    const batchId = `gen-${Date.now()}`;

    let items;
    if (type === "video") {
      items = Array.from({ length: numericCount }, (_, idx) => {
        const picked = POOL_VIDEOS[(idx + (resolvedSeed % POOL_VIDEOS.length)) % POOL_VIDEOS.length];
        return {
          id: `${batchId}-${idx + 1}`,
          type: "video",
          videoUrl: picked.videoUrl,
          posterUrl: picked.posterUrl,
          prompt: cleanPrompt,
          aspectRatio,
          duration: idx === 1 ? "0:04" : "0:05",
          liked: false,
        };
      });
    } else {
      const chosenImages = pickContextualImages(cleanPrompt, numericCount, resolvedSeed % 4);
      items = chosenImages.map((imgUrl, idx) => ({
        id: `${batchId}-${idx + 1}`,
        type: "image",
        imageUrl: imgUrl,
        posterUrl: imgUrl,
        prompt: cleanPrompt,
        aspectRatio,
        liked: false,
      }));
    }

    const newGeneration = {
      id: batchId,
      type: type === "video" ? "video" : "image",
      model: modelShort || model,
      modelName: model,
      aspectRatio,
      status: "completed",
      style,
      negativePrompt: negativePrompt || undefined,
      seed: resolvedSeed,
      guidance: Number(guidance) || 7.5,
      createdAt: new Date().toISOString(),
      prompt: cleanPrompt,
      items,
    };

    sessionGenerations = [newGeneration, ...sessionGenerations].slice(0, 20);

    return NextResponse.json({ success: true, data: newGeneration }, { status: 201 });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: "Failed to process generation request." },
      { status: 500 }
    );
  }
}
