/**
 * Supabase Edge Function: Create Blog Post
 * 
 * API endpoint para criar postagens via Make/n8n
 * 
 * Endpoint: POST /functions/v1/create-post
 * 
 * Headers:
 *   - Authorization: Bearer <SUPABASE_ANON_KEY>
 *   - Content-Type: application/json
 *   - x-api-key: <API_KEY> (opcional, para autenticação adicional)
 * 
 * Body:
 * {
 *   "title": "Título do Post",
 *   "content": "Conteúdo em HTML ou Markdown",
 *   "excerpt": "Resumo do post",
 *   "category": "Categoria",
 *   "published": true,
 *   "slug": "url-amigavel" (opcional, será gerado automaticamente se não fornecido),
 *   "date": "2026-01-24T10:00:00Z" (opcional, usa data atual se não fornecido),
 *   "seo": {
 *     "metaDescription": "Descrição para SEO",
 *     "keywords": "palavras, chave, seo",
 *     "ogImage": "https://exemplo.com/imagem.jpg",
 *     "twitterCard": "summary_large_image"
 *   }
 * }
 */

import { serve } from 'https://deno.land/std@0.168.0/http/server.ts';
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2';

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type, x-api-key',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
};

interface CreatePostRequest {
  title: string;
  content: string;
  excerpt?: string;
  category?: string;
  tags?: string[];
  published?: boolean;
  slug?: string;
  date?: string;
  seo?: {
    metaDescription?: string;
    keywords?: string;
    ogImage?: string;
    twitterCard?: 'summary' | 'summary_large_image';
  };
}

/**
 * Generate slug from title
 */
function generateSlug(title: string): string {
  return title
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '') // Remove accents
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

/**
 * Calculate read time from content
 */
function calculateReadTime(content: string): string {
  const wordsPerMinute = 200;
  const text = content.replace(/<[^>]*>/g, ''); // Remove HTML tags
  const wordCount = text.trim().split(/\s+/).filter((w) => w.length > 0).length;
  const minutes = Math.ceil(wordCount / wordsPerMinute);
  return `${minutes} min`;
}

serve(async (req) => {
  // Handle CORS preflight
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders });
  }

  try {
    // Get Supabase client
    const supabaseUrl = Deno.env.get('SUPABASE_URL') || '';
    const supabaseKey = Deno.env.get('SUPABASE_ANON_KEY') || '';
    
    if (!supabaseUrl || !supabaseKey) {
      return new Response(
        JSON.stringify({ error: 'Supabase configuration missing' }),
        { 
          status: 500,
          headers: { ...corsHeaders, 'Content-Type': 'application/json' }
        }
      );
    }

    const supabase = createClient(supabaseUrl, supabaseKey);

    // Optional: Check API key for additional security
    const apiKey = req.headers.get('x-api-key');
    const expectedApiKey = Deno.env.get('API_KEY');
    
    if (expectedApiKey && apiKey !== expectedApiKey) {
      return new Response(
        JSON.stringify({ error: 'Invalid API key' }),
        { 
          status: 401,
          headers: { ...corsHeaders, 'Content-Type': 'application/json' }
        }
      );
    }

    // Parse request body
    const body: CreatePostRequest = await req.json();

    // Validate required fields
    if (!body.title || !body.content) {
      return new Response(
        JSON.stringify({ error: 'Title and content are required' }),
        { 
          status: 400,
          headers: { ...corsHeaders, 'Content-Type': 'application/json' }
        }
      );
    }

    // Generate slug if not provided
    const slug = body.slug || generateSlug(body.title);

    // Check if slug already exists
    const { data: existingPost } = await supabase
      .from('blog_posts')
      .select('slug')
      .eq('slug', slug)
      .single();

    if (existingPost) {
      return new Response(
        JSON.stringify({ error: `Slug "${slug}" already exists` }),
        { 
          status: 409,
          headers: { ...corsHeaders, 'Content-Type': 'application/json' }
        }
      );
    }

    // Prepare post data
    const postData = {
      id: crypto.randomUUID(),
      title: body.title,
      slug: slug,
      excerpt: body.excerpt || '',
      content: body.content,
      category: body.category || '',
      date: body.date || new Date().toISOString(),
      read_time: calculateReadTime(body.content),
      tags: body.tags || [],
      published: body.published !== false,
      seo_meta_description: body.seo?.metaDescription || '',
      seo_keywords: body.seo?.keywords || '',
      seo_og_image: body.seo?.ogImage || '',
      seo_twitter_card: body.seo?.twitterCard || 'summary',
    };

    // Insert post into database
    const { data, error } = await supabase
      .from('blog_posts')
      .insert(postData)
      .select()
      .single();

    if (error) {
      console.error('Error creating post:', error);
      return new Response(
        JSON.stringify({ error: error.message }),
        { 
          status: 500,
          headers: { ...corsHeaders, 'Content-Type': 'application/json' }
        }
      );
    }

    // Return success response
    return new Response(
      JSON.stringify({
        success: true,
        message: 'Post created successfully',
        post: {
          id: data.id,
          title: data.title,
          slug: data.slug,
          published: data.published,
          date: data.date,
        },
      }),
      {
        status: 201,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' }
      }
    );

  } catch (error) {
    console.error('Unexpected error:', error);
    return new Response(
      JSON.stringify({ error: 'Internal server error', details: error.message }),
      { 
        status: 500,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' }
      }
    );
  }
});
