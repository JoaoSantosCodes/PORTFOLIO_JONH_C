import { Card, CardContent } from '@/components/ui/card';
import { useAdmin } from '@/contexts/AdminContext';
import ProtectedRoute from '@/components/admin/ProtectedRoute';
import DeleteConfirmDialog from '@/components/admin/DeleteConfirmDialog';
import PostStats from '@/components/admin/PostStats';
import MediaManager from '@/components/admin/MediaManager';
import {
  DashboardHeader,
  DashboardFilters,
  DashboardDrafts,
  DashboardPostCard,
  DashboardEmptyState,
} from '@/components/admin/Dashboard';
import { useDashboard } from '@/hooks/use-dashboard';

/**
 * Admin Dashboard
 * 
 * Main admin panel with blog posts management.
 * Uses the useDashboard hook for modularized logic.
 */
const Dashboard = () => {
  const { logout } = useAdmin();
  
  // Use the custom hook for all dashboard logic
  const {
    posts,
    drafts,
    loading,
    searchQuery,
    setSearchQuery,
    categoryFilter,
    setCategoryFilter,
    statusFilter,
    setStatusFilter,
    sortBy,
    setSortBy,
    sortOrder,
    setSortOrder,
    deleteDialog,
    setDeleteDialog,
    showMediaManager,
    setShowMediaManager,
    searchInputRef,
    filteredPosts,
    categories,
    handleLoadDraft,
    handleDeleteDraft,
    handleExport,
    handleDeleteClick,
    handleDeleteConfirm,
    handleLogout,
  } = useDashboard({ logout });

  const hasActiveFilters = searchQuery || categoryFilter !== 'all' || statusFilter !== 'all';

  const handleClearFilters = () => {
    setSearchQuery('');
    setCategoryFilter('all');
    setStatusFilter('all');
  };

  return (
    <ProtectedRoute>
      <div className="min-h-screen bg-textured">
        {/* Header */}
        <DashboardHeader
          postsCount={posts.length}
          onLogout={handleLogout}
          onExport={handleExport}
          onOpenMediaManager={() => setShowMediaManager(true)}
        />

        {/* Main Content */}
        <main className="max-w-7xl mx-auto px-6 py-8">

          {/* Statistics */}
          {loading ? (
            <div className="grid gap-4 md:grid-cols-3 mb-8">
              <div className="h-24 bg-muted rounded-lg animate-pulse" />
              <div className="h-24 bg-muted rounded-lg animate-pulse" />
              <div className="h-24 bg-muted rounded-lg animate-pulse" />
            </div>
          ) : (
            posts.length > 0 && <PostStats posts={posts} />
          )}

          {/* Search and Filters */}
          {!loading && posts.length > 0 && (
            <DashboardFilters
              searchQuery={searchQuery}
              onSearchChange={setSearchQuery}
              categoryFilter={categoryFilter}
              onCategoryChange={setCategoryFilter}
              statusFilter={statusFilter}
              onStatusChange={setStatusFilter}
              sortBy={sortBy}
              onSortByChange={setSortBy}
              sortOrder={sortOrder}
              onSortOrderChange={setSortOrder}
              categories={categories}
              filteredCount={filteredPosts.length}
              searchInputRef={searchInputRef}
              onClearFilters={handleClearFilters}
            />
          )}

          {/* Drafts Section */}
          <DashboardDrafts
            drafts={drafts}
            onLoadDraft={handleLoadDraft}
            onDeleteDraft={handleDeleteDraft}
          />

          {/* Posts List */}
          {loading ? (
            <div className="grid gap-4">
              {[1, 2, 3].map((i) => (
                <Card key={i} className="animate-pulse">
                  <CardContent className="p-6">
                    <div className="h-4 bg-secondary rounded w-3/4 mb-2" />
                    <div className="h-3 bg-secondary rounded w-full mb-2" />
                    <div className="h-3 bg-secondary rounded w-2/3" />
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : filteredPosts.length === 0 ? (
            <DashboardEmptyState
              hasActiveFilters={hasActiveFilters}
              onClearFilters={handleClearFilters}
            />
          ) : (
            <div className="grid gap-4">
              {filteredPosts.map((post, index) => (
                <DashboardPostCard
                  key={post.id}
                  post={post as any}
                  index={index}
                  onDeleteClick={handleDeleteClick}
                />
              ))}
            </div>
          )}
        </main>

        {/* Delete Confirmation Dialog */}
        <DeleteConfirmDialog
          open={deleteDialog.open}
          onOpenChange={(open) => setDeleteDialog({ ...deleteDialog, open })}
          onConfirm={handleDeleteConfirm}
          title={deleteDialog.title}
        />
      </div>

      {/* Media Manager Dialog */}
      {showMediaManager && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <MediaManager
            onClose={() => setShowMediaManager(false)}
          />
        </div>
      )}
    </ProtectedRoute>
  );
};

export default Dashboard;
