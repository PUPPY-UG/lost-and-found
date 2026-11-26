import {
  User,
  Category,
  CampusLocation,
  LostItem,
  FoundItem,
  Claim,
  ItemMatch,
  Handover,
  NotificationItem,
  AuditLog,
  PublicStats,
  StudentDashboardSummary,
  AdminAnalytics,
} from '../types';
import { localDb } from './localDb';

/**
 * Resolves a stored image_url (external https:// URL or browser data: URI)
 * to an image src safe for static GitHub Pages hosting.
 */
export function getImageUrl(imageUrl: string | null | undefined): string | null {
  if (!imageUrl) return null;
  return imageUrl;
}

class ApiService {
  // AUTH
  register(payload: any): Promise<{ user: User; token: string; message: string }> {
    return localDb.register(payload);
  }

  login(payload: any): Promise<{ user: User; token: string; message: string }> {
    return localDb.login(payload);
  }

  getCurrentUser(): Promise<{ user: User }> {
    return localDb.getCurrentUser();
  }

  resetPassword(payload: any): Promise<{ message: string }> {
    return localDb.resetPassword(payload);
  }

  demoSwitch(payload: { role?: string; email?: string }): Promise<{ user: User; token: string; message: string }> {
    return localDb.demoSwitch(payload);
  }

  getDemoUsers(): Promise<{ users: User[] }> {
    return localDb.getDemoUsers();
  }

  // METADATA
  getMeta(): Promise<{ categories: Category[]; locations: CampusLocation[] }> {
    return localDb.getMeta();
  }

  // IMAGE UPLOAD
  uploadImage(file: File): Promise<{ url: string }> {
    return localDb.uploadImage(file);
  }

  // LOST ITEMS
  reportLostItem(payload: any): Promise<{ item: LostItem; message: string }> {
    return localDb.reportLostItem(payload);
  }

  getLostItems(params?: Record<string, string>): Promise<{ items: LostItem[] }> {
    return localDb.getLostItems(params);
  }

  getLostItemDetails(id: string): Promise<{ item: LostItem; matches: ItemMatch[] }> {
    return localDb.getLostItemDetails(id);
  }

  getMyLostItems(): Promise<{ items: LostItem[] }> {
    return localDb.getMyLostItems();
  }

  updateLostItemStatus(id: string, status: string): Promise<{ message: string }> {
    return localDb.updateLostItemStatus(id, status);
  }

  // FOUND ITEMS
  reportFoundItem(payload: any): Promise<{ item: FoundItem; message: string }> {
    return localDb.reportFoundItem(payload);
  }

  getFoundItems(params?: Record<string, string>): Promise<{ items: FoundItem[] }> {
    return localDb.getFoundItems(params);
  }

  getFoundItemDetails(id: string): Promise<{ item: FoundItem }> {
    return localDb.getFoundItemDetails(id);
  }

  getMyFoundItems(): Promise<{ items: FoundItem[] }> {
    return localDb.getMyFoundItems();
  }

  updateFoundItemStatus(id: string, payload: any): Promise<{ message: string }> {
    return localDb.updateFoundItemStatus(id, payload);
  }

  // CLAIMS
  submitClaim(payload: any): Promise<{ claim: Claim; message: string }> {
    return localDb.submitClaim(payload);
  }

  getMyClaims(): Promise<{ claims: Claim[] }> {
    return localDb.getMyClaims();
  }

  getAllClaims(params?: Record<string, string>): Promise<{ claims: Claim[] }> {
    return localDb.getAllClaims(params);
  }

  getClaimDetails(id: string): Promise<{ claim: Claim }> {
    return localDb.getClaimDetails(id);
  }

  reviewClaim(id: string, payload: { status: string; rejection_reason?: string; admin_notes?: string }): Promise<{ message: string }> {
    return localDb.reviewClaim(id, payload);
  }

  // HANDOVERS
  lookupHandover(reference: string): Promise<{ claim: Claim; handover: Handover | null }> {
    return localDb.lookupHandover(reference);
  }

  completeHandover(payload: { claim_id: string; id_verified: boolean; notes?: string; signature_name?: string }): Promise<{ message: string; handover: Handover }> {
    return localDb.completeHandover(payload);
  }

  getHandoverHistory(params?: Record<string, string>): Promise<{ handovers: Handover[] }> {
    return localDb.getHandoverHistory(params);
  }

  // NOTIFICATIONS
  getNotifications(): Promise<{ notifications: NotificationItem[]; unread_count: number }> {
    return localDb.getNotifications();
  }

  getUnreadNotificationCount(): Promise<{ count: number }> {
    return localDb.getUnreadNotificationCount();
  }

  markNotificationRead(id: string): Promise<{ message: string }> {
    return localDb.markNotificationRead(id);
  }

  markAllNotificationsRead(): Promise<{ message: string }> {
    return localDb.markAllNotificationsRead();
  }

  deleteNotification(id: string): Promise<{ message: string }> {
    return localDb.deleteNotification(id);
  }

  // STATS
  getPublicStats(): Promise<PublicStats> {
    return localDb.getPublicStats();
  }

  getStudentSummary(userId: string): Promise<StudentDashboardSummary> {
    return localDb.getStudentSummary(userId);
  }

  getAdminAnalytics(): Promise<AdminAnalytics> {
    return localDb.getAdminAnalytics();
  }

  // ADMIN OPERATIONS
  getAdminCategories(): Promise<{ categories: Category[] }> {
    return localDb.getAdminCategories();
  }

  createCategory(payload: any): Promise<{ message: string; id: string }> {
    return localDb.createCategory(payload);
  }

  updateCategory(id: string, payload: any): Promise<{ message: string }> {
    return localDb.updateCategory(id, payload);
  }

  getAdminLocations(): Promise<{ locations: CampusLocation[] }> {
    return localDb.getAdminLocations();
  }

  createLocation(payload: any): Promise<{ message: string; id: string }> {
    return localDb.createLocation(payload);
  }

  updateLocation(id: string, payload: any): Promise<{ message: string }> {
    return localDb.updateLocation(id, payload);
  }

  getAdminUsers(params?: Record<string, string>): Promise<{ users: User[] }> {
    return localDb.getAdminUsers(params);
  }

  createAdminUser(payload: any): Promise<{ message: string; user: User }> {
    return localDb.createAdminUser(payload);
  }

  deleteAdminUser(id: string): Promise<{ message: string }> {
    return localDb.deleteAdminUser(id);
  }

  updateAdminUserStatus(id: string, payload: any): Promise<{ message: string }> {
    return localDb.updateAdminUserStatus(id, payload);
  }

  adminResetUserPassword(id: string, payload: { new_password: string }): Promise<{ message: string }> {
    return localDb.adminResetUserPassword(id, payload);
  }

  getAdminAuditLogs(params?: Record<string, string>): Promise<{ logs: AuditLog[] }> {
    return localDb.getAdminAuditLogs(params);
  }

  exportReport(type: string): Promise<{ type: string; count: number; data: any[] }> {
    return localDb.exportReport(type);
  }

  resetDemoSeed(): Promise<{ message: string }> {
    return localDb.resetDemoSeed();
  }
}

export const api = new ApiService();
