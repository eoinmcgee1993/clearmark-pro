import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { PageSeo, createBlogPostingSchema } from "@/components/JsonLd";
import { useParams, useNavigate } from "react-router-dom";
import { getPostBySlug } from "@/data/blogPosts";

const BlogPost = () => {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const post = slug ? getPostBySlug(slug) : undefined;

  if (!post) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <section className="pt-32 pb-20 px-8">
          <div className="container mx-auto max-w-3xl text-center">
            <h1 className="text-4xl font-heading font-bold text-foreground mb-4">Article Not Found</h1>
            <p className="font-body text-muted-foreground mb-8">The dispatch you're looking for does not exist in the archive.</p>
            <button onClick={() => navigate("/blog")} className="bg-primary text-primary-foreground px-8 py-3 font-body text-xs tracking-[0.2em] uppercase">
              Return to Archive
            </button>
          </div>
        </section>
        <Footer />
      </div>
    );
  }

  const schema = createBlogPostingSchema(post);

  return (
    <div className="min-h-screen bg-background">
      <PageSeo
        title={`${post.title} | Folio Renaissance`}
        description={post.excerpt}
        canonical={`https://folio-renaissance-canvas.lovable.app/blog/${post.slug}`}
        jsonLd={schema}
      />
      <Header />

      <article className="pt-32 pb-20 px-8">
        <div className="container mx-auto max-w-2xl animate-fade-in">
          {/* Meta */}
          <div className="flex items-center gap-3 mb-8">
            <button
              onClick={() => navigate("/blog")}
              className="font-body text-[10px] tracking-[0.2em] uppercase text-muted-foreground hover:text-gold transition-colors"
            >
              ← Archive
            </button>
            <span className="text-muted-foreground/30">|</span>
            <span className="font-body text-[9px] tracking-[0.2em] uppercase text-gold bg-gold/10 px-2.5 py-1">
              {post.category}
            </span>
            <span className="font-body text-[10px] text-muted-foreground">
              {new Date(post.date).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" })}
            </span>
            <span className="font-body text-[10px] text-muted-foreground">· {post.readTime}</span>
          </div>

          {/* Title */}
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold text-foreground leading-[1.05] mb-8">
            {post.title}
          </h1>

          {/* Excerpt as lead */}
          <p className="font-body text-base md:text-lg text-muted-foreground leading-relaxed font-light mb-12 border-l-2 border-gold/30 pl-6">
            {post.excerpt}
          </p>

          {/* Body */}
          <div className="space-y-6">
            {post.content.map((block, i) => {
              if (block.startsWith("## ")) {
                return (
                  <h2 key={i} className="text-xl md:text-2xl font-heading font-bold text-foreground mt-12 mb-4">
                    {block.replace("## ", "")}
                  </h2>
                );
              }
              return (
                <p key={i} className="font-body text-sm md:text-base text-muted-foreground leading-relaxed font-light">
                  {block}
                </p>
              );
            })}
          </div>
        </div>
      </article>

      {/* CTA */}
      <section className="py-20 px-8 bg-parchment-dark">
        <div className="container mx-auto max-w-xl text-center">
          <h2 className="text-3xl font-heading font-bold text-foreground mb-4">
            Audit Your Entity Provenance
          </h2>
          <p className="font-body text-sm text-muted-foreground mb-8">
            Put this doctrine into practice — scan your URL and see exactly what generative engines cite when they represent your entity.
          </p>
          <button
            onClick={() => navigate("/")}
            className="bg-primary text-primary-foreground px-10 py-4 font-body text-xs tracking-[0.2em] uppercase transition-all duration-300 hover:shadow-elevated"
          >
            Begin Free Provenance Audit
          </button>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default BlogPost;
