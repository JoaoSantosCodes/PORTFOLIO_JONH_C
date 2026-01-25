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
import { DashboardLoading } from '@/components/admin/DashboardLoading';
import AdminNav from '@/components/admin/AdminNav';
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
        <div className="bg-background/80 border-b border-border">
          <div className="max-w-7xl mx-auto px-6 py-2">
            <AdminNav />
          </div>
        </div>

        {/* Main Content */}
        <main className="max-w-7xl mx-auto px-6 py-8">

          {loading ? (
            <DashboardLoading />
          ) : (
            <>
              {/* Statistics */}
              {posts.length > 0 && <PostStats posts={posts} />}

              {/* Search and Filters */}
              {posts.length > 0 && (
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
              {filteredPosts.length === 0 ? (
                <DashboardEmptyState
                  hasActiveFilters={hasActiveFilters}
                  onClearFilters={handleClearFilters}
                />
              ) : (
                <div className="grid gap-4">
                  {filteredPosts.map((post, index) => (
                    <DashboardPostCard
                      key={post.id}
                      post={post}
                      index={index}
                      onDeleteClick={handleDeleteClick}
                    />
                  ))}
                </div>
              )}
            </>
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
