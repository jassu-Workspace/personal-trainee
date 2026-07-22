import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { pipeline } from "https://cdn.jsdelivr.net/npm/@xenova/transformers@2.14.0";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2.39.3";

// Initialize Supabase Client
const supabaseUrl = Deno.env.get("SUPABASE_URL")!;
const supabaseServiceKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;
const supabase = createClient(supabaseUrl, supabaseServiceKey);

// Singleton Pattern for the Embedding Pipeline (keeps it warm in memory)
class PipelineSingleton {
  static task = 'feature-extraction';
  static model = 'Supabase/all-MiniLM-L6-v2';
  static instance = null;

  static async getInstance() {
    if (this.instance === null) {
      this.instance = await pipeline(this.task, this.model);
    }
    return this.instance;
  }
}

serve(async (req) => {
  try {
    const { user_id, food_items, logged_protein, logged_carbs, logged_fat } = await req.json();

    if (!user_id || !food_items || food_items.length === 0) {
      return new Response(JSON.stringify({ error: "Missing required fields" }), { status: 400 });
    }

    // 1. Generate Embeddings for the day's food basket using Transformers.js
    const embedder = await PipelineSingleton.getInstance();
    
    // We join the food names into a single string to represent the "basket"
    const basketString = food_items.join(", ");
    
    const output = await embedder(basketString, { pooling: 'mean', normalize: true });
    const basketVector = Array.from(output.data);

    // 2. Fetch the user's historical "Centroid" (Average Vector) from Supabase
    // (Assuming you have a function or table storing their rolling 30-day average vector)
    const { data: userProfile, error: profileError } = await supabase
      .from('user_nutrition_profiles')
      .select('basket_centroid_vector')
      .eq('user_id', user_id)
      .single();

    if (profileError || !userProfile) {
        // First time logging, just store it and return OK.
        return new Response(JSON.stringify({ verified: true, message: "Baseline established." }), { status: 200 });
    }

    // 3. Compare current basket vector to the historical centroid (Cosine Similarity)
    // Supabase pgvector handles this, so we call a Postgres RPC function:
    const { data: similarityScore, error: simError } = await supabase.rpc('match_basket_similarity', {
      query_embedding: basketVector,
      user_id: user_id
    });

    // 4. Anomaly Logic: If the food they ate today is wildly different from their normal diet, 
    // AND their reported macros are extremely high, flag it as a potential logging error.
    let isAnomaly = false;
    let message = "Log Verified!";

    // E.g., Similarity is very low (< 0.5) meaning they ate totally different foods
    // BUT they logged identical perfect macros.
    if (similarityScore < 0.5 && logged_protein > 200) {
        isAnomaly = true;
        message = "ANOMALY: High protein logged, but food items suggest a carb-heavy basket.";
    }

    return new Response(JSON.stringify({
      verified: !isAnomaly,
      similarity_score: similarityScore,
      message: message,
      vector: basketVector
    }), { headers: { "Content-Type": "application/json" } });

  } catch (err) {
    return new Response(JSON.stringify({ error: err.message }), { status: 500 });
  }
});
