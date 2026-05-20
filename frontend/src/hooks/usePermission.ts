import { useAuthStore } from '@/stores/useAuthStore';
import { USER_ROLES } from '@/utils/constants';

export function usePermission() {
  const user = useAuthStore((state) => state.user);

  const isAdmin = user?.role === USER_ROLES.ADMIN;
  const isDeptLeader = user?.role === USER_ROLES.DEPT_LEADER;
  const isEngineer = user?.role === USER_ROLES.ENGINEER;
  const isQAAnalyst = user?.role === USER_ROLES.QA_ANALYST;
  const isCustomer = user?.role === USER_ROLES.CUSTOMER;

  const canViewKanban = isAdmin || isQAAnalyst;
  const canViewQuality = isAdmin || isDeptLeader || isQAAnalyst;
  const canViewSLA = isAdmin || isQAAnalyst;
  const canManageUsers = isAdmin;
  const canManageDepartments = isAdmin;
  const canAssignTicket = isAdmin || isDeptLeader;
  const canEditTicket = isAdmin || isDeptLeader || isEngineer;

  const hasRole = (roles: string[]) => {
    if (!user) return false;
    return roles.includes(user.role);
  };

  return {
    user,
    isAdmin,
    isDeptLeader,
    isEngineer,
    isQAAnalyst,
    isCustomer,
    canViewKanban,
    canViewQuality,
    canViewSLA,
    canManageUsers,
    canManageDepartments,
    canAssignTicket,
    canEditTicket,
    hasRole,
  };
}
