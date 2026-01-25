import { useState, useCallback, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { ArrowLeft, Home, BookOpen, Disc, LayoutGrid, GraduationCap, Share2, FileText } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs';
import { Alert, AlertDescription } from '@/components/ui/alert';
import ProtectedRoute from '@/components/admin/ProtectedRoute';
import AdminNav from '@/components/admin/AdminNav';
import LoadingFallback from '@/components/LoadingFallback';
import {
  getAllSiteConfig,
  setSiteConfig,
  defaultSiteConfig,
  type SiteConfigKey,
  type HeroConfig,
  type FooterConfig,
  type FeaturedBookConfig,
  type DiscographyConfig,
  type ProjectsConfig,
  type CoursesConfig,
  type SocialSectionConfig,
} from '@/lib/supabase/site-config';
import {
  HeroForm,
  FooterForm,
  FeaturedBookForm,
  DiscographyForm,
  CoursesForm,
  ProjectsForm,
  SocialSectionForm,
} from '@/components/admin/SiteConfig';
import { toast } from 'sonner';

export default function SiteConfigPage() {
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const [savingKey, setSavingKey] = useState<SiteConfigKey | null>(null);

  const { data: config, isLoading } = useQuery({
    queryKey: ['siteConfig'],
    queryFn: getAllSiteConfig,
    staleTime: 2 * 60 * 1000,
  });

  const [hero, setHero] = useState<HeroConfig>(defaultSiteConfig.hero as HeroConfig);
  const [footer, setFooter] = useState<FooterConfig>(defaultSiteConfig.footer as FooterConfig);
  const [featuredBook, setFeaturedBook] = useState<FeaturedBookConfig>(defaultSiteConfig.featured_book as FeaturedBookConfig);
  const [discography, setDiscography] = useState<DiscographyConfig>(defaultSiteConfig.discography as DiscographyConfig);
  const [projects, setProjects] = useState<ProjectsConfig>(defaultSiteConfig.projects as ProjectsConfig);
  const [courses, setCourses] = useState<CoursesConfig>(defaultSiteConfig.courses as CoursesConfig);
  const [socialSection, setSocialSection] = useState<SocialSectionConfig>(defaultSiteConfig.social_section as SocialSectionConfig);

  useEffect(() => {
    if (!config) return;
    if (config.hero) setHero({ ...defaultSiteConfig.hero, ...config.hero } as HeroConfig);
    if (config.footer) setFooter({ ...defaultSiteConfig.footer, ...config.footer } as FooterConfig);
    if (config.featured_book) setFeaturedBook({ ...defaultSiteConfig.featured_book, ...config.featured_book } as FeaturedBookConfig);
    if (config.discography) setDiscography({ ...defaultSiteConfig.discography, ...config.discography } as DiscographyConfig);
    if (config.projects) setProjects({ ...defaultSiteConfig.projects, ...config.projects } as ProjectsConfig);
    if (config.courses) setCourses({ ...defaultSiteConfig.courses, ...config.courses } as CoursesConfig);
    if (config.social_section) setSocialSection({ ...defaultSiteConfig.social_section, ...config.social_section } as SocialSectionConfig);
  }, [config]);

  const saveMutation = useMutation({
    mutationFn: async ({ key, value }: { key: SiteConfigKey; value: (typeof defaultSiteConfig)[SiteConfigKey] }) => {
      const r = await setSiteConfig(key, value);
      if (!r.success) throw new Error(r.error);
    },
    onMutate: ({ key }) => setSavingKey(key),
    onSettled: (_, __, { key }) => setSavingKey(null),
    onSuccess: (_, { key }) => {
      queryClient.invalidateQueries({ queryKey: ['siteConfig'] });
      toast.success(key === 'hero' ? 'Hero salvo.' : key === 'footer' ? 'Rodapé salvo.' : `${key} salvo.`);
    },
    onError: (e) => toast.error((e as Error).message),
  });

  const save = useCallback(
    (key: SiteConfigKey, value: (typeof defaultSiteConfig)[SiteConfigKey]) => {
      saveMutation.mutate({ key, value });
    },
    [saveMutation]
  );

  if (isLoading || !config) {
    return (
      <ProtectedRoute>
        <div className="min-h-screen bg-textured flex items-center justify-center">
          <LoadingFallback variant="card" count={3} />
        </div>
      </ProtectedRoute>
    );
  }

  return (
    <ProtectedRoute>
      <div className="min-h-screen bg-textured">
        <header className="bg-background/80 backdrop-blur-sm border-b border-border sticky top-0 z-50">
          <div className="max-w-7xl mx-auto px-6 py-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <Button variant="ghost" onClick={() => navigate('/admin')}>
                  <ArrowLeft className="w-4 h-4 mr-2" />
                  Voltar
                </Button>
                <div>
                  <h1 className="font-serif text-2xl text-gold-gradient">Configurações do site</h1>
                  <p className="text-sm text-muted-foreground">
                    Textos da home, livro, discografia, projetos, cursos, rodapé e últimas atualizações
                  </p>
                </div>
              </div>
              <Button variant="outline" onClick={() => window.open('/', '_blank')}>
                Ver site
              </Button>
            </div>
          </div>
          <div className="max-w-7xl mx-auto px-6 pb-4">
            <AdminNav />
          </div>
        </header>

        <div className="max-w-4xl mx-auto px-6 pt-4">
          <Alert className="mb-6">
            <AlertDescription>
              Para salvar as alterações, crie a tabela <code className="rounded bg-muted px-1 py-0.5 text-xs">site_config</code> no Supabase.
              Execute o SQL em <code className="rounded bg-muted px-1 py-0.5 text-xs">docs/sql/create-site-config-table.sql</code> no SQL Editor do projeto.
              {' '}
              <a href="https://supabase.com/dashboard" target="_blank" rel="noopener noreferrer" className="text-primary underline hover:no-underline">
                Abrir Supabase Dashboard
              </a>
            </AlertDescription>
          </Alert>
        </div>

        <main className="max-w-4xl mx-auto px-6 py-8">
          <Tabs defaultValue="hero" className="w-full">
            <TabsList className="flex flex-wrap h-auto gap-1 p-1 mb-6">
              <TabsTrigger value="hero" className="gap-1.5">
                <Home className="w-4 h-4" />
                Página inicial
              </TabsTrigger>
              <TabsTrigger value="book" className="gap-1.5">
                <BookOpen className="w-4 h-4" />
                Livro
              </TabsTrigger>
              <TabsTrigger value="discography" className="gap-1.5">
                <Disc className="w-4 h-4" />
                Discografia
              </TabsTrigger>
              <TabsTrigger value="projects" className="gap-1.5">
                <LayoutGrid className="w-4 h-4" />
                Projetos
              </TabsTrigger>
              <TabsTrigger value="courses" className="gap-1.5">
                <GraduationCap className="w-4 h-4" />
                Cursos
              </TabsTrigger>
              <TabsTrigger value="social" className="gap-1.5">
                <Share2 className="w-4 h-4" />
                Últimas atualizações
              </TabsTrigger>
              <TabsTrigger value="footer" className="gap-1.5">
                <FileText className="w-4 h-4" />
                Rodapé
              </TabsTrigger>
            </TabsList>

            <TabsContent value="hero">
              <HeroForm
                value={hero}
                onChange={setHero}
                onSave={() => save('hero', hero)}
                saving={savingKey === 'hero'}
              />
            </TabsContent>
            <TabsContent value="book">
              <FeaturedBookForm
                value={featuredBook}
                onChange={setFeaturedBook}
                onSave={() => save('featured_book', featuredBook)}
                saving={savingKey === 'featured_book'}
              />
            </TabsContent>
            <TabsContent value="discography">
              <DiscographyForm
                value={discography}
                onChange={setDiscography}
                onSave={() => save('discography', discography)}
                saving={savingKey === 'discography'}
              />
            </TabsContent>
            <TabsContent value="projects">
              <ProjectsForm
                value={projects}
                onChange={setProjects}
                onSave={() => save('projects', projects)}
                saving={savingKey === 'projects'}
              />
            </TabsContent>
            <TabsContent value="courses">
              <CoursesForm
                value={courses}
                onChange={setCourses}
                onSave={() => save('courses', courses)}
                saving={savingKey === 'courses'}
              />
            </TabsContent>
            <TabsContent value="social">
              <SocialSectionForm
                value={socialSection}
                onChange={setSocialSection}
                onSave={() => save('social_section', socialSection)}
                saving={savingKey === 'social_section'}
              />
            </TabsContent>
            <TabsContent value="footer">
              <FooterForm
                value={footer}
                onChange={setFooter}
                onSave={() => save('footer', footer)}
                saving={savingKey === 'footer'}
              />
            </TabsContent>
          </Tabs>
        </main>
      </div>
    </ProtectedRoute>
  );
}
