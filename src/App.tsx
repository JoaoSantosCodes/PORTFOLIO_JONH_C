import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { lazy, Suspense } from "react";
import ErrorBoundary from "./components/ErrorBoundary";
import LoadingFallback from "./components/LoadingFallback";
import LoadingProgressBar from "./components/LoadingProgressBar";
import PageTransition from "./components/PageTransition";
import { AdminProvider } from "./contexts/AdminContext";
import { EditorProvider } from "./contexts/EditorContext";
import Index from "./pages/Index";
import Blog from "./pages/Blog";

// Lazy load routes that are not immediately needed
const BlogPost = lazy(() => import("./pages/BlogPost"));
const Login = lazy(() => import("./pages/admin/Login"));
const Dashboard = lazy(() => import("./pages/admin/Dashboard"));
const PostForm = lazy(() => import("./pages/admin/PostForm"));
const NotFound = lazy(() => import("./pages/NotFound"));

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: 1,
      refetchOnWindowFocus: false,
      staleTime: 5 * 60 * 1000, // 5 minutos
      gcTime: 10 * 60 * 1000, // 10 minutos (anteriormente cacheTime)
    },
    mutations: {
      retry: 1,
    },
  },
});

const App = () => (
  <ErrorBoundary>
    <QueryClientProvider client={queryClient}>
      <AdminProvider>
        <EditorProvider>
          <TooltipProvider>
            <Sonner />
            <BrowserRouter
              future={{
                v7_startTransition: true,
                v7_relativeSplatPath: true,
              }}
            >
            <LoadingProgressBar />
            <PageTransition>
              <Suspense fallback={<LoadingFallback />}>
                <Routes>
                  <Route path="/" element={<Index />} />
                  <Route path="/blog" element={<Blog />} />
                  <Route
                    path="/blog/:slug"
                    element={
                      <Suspense fallback={<LoadingFallback variant="card" />}>
                        <BlogPost />
                      </Suspense>
                    }
                  />
                  
                  {/* Admin Routes - Lazy loaded */}
                  <Route
                    path="/admin/login"
                    element={
                      <Suspense fallback={<LoadingFallback />}>
                        <Login />
                      </Suspense>
                    }
                  />
                  <Route
                    path="/admin"
                    element={
                      <Suspense fallback={<LoadingFallback variant="card" count={3} />}>
                        <Dashboard />
                      </Suspense>
                    }
                  />
                  <Route
                    path="/admin/posts/new"
                    element={
                      <Suspense fallback={<LoadingFallback variant="card" />}>
                        <PostForm />
                      </Suspense>
                    }
                  />
                  <Route
                    path="/admin/posts/edit/:slug"
                    element={
                      <Suspense fallback={<LoadingFallback variant="card" />}>
                        <PostForm />
                      </Suspense>
                    }
                  />
                  
                  {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
                  <Route
                    path="*"
                    element={
                      <Suspense fallback={<LoadingFallback />}>
                        <NotFound />
                      </Suspense>
                    }
                  />
                </Routes>
              </Suspense>
            </PageTransition>
          </BrowserRouter>
        </TooltipProvider>
        </EditorProvider>
      </AdminProvider>
    </QueryClientProvider>
  </ErrorBoundary>
);

export default App;
