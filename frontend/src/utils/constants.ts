// 工单状态
export const TICKET_STATUS = {
  PENDING_ACCEPT: '待接收',
  IN_PROGRESS: '处理中',
  TRANSFERRED: '已转单',
  SUSPENDED: '搁置中',
  PENDING_VERIFY: '待验证',
  CLOSED: '已关闭',
} as const;

export const TICKET_STATUS_OPTIONS = [
  { value: '待接收', label: '待接收', color: 'gray' },
  { value: '处理中', label: '处理中', color: 'blue' },
  { value: '已转单', label: '已转单', color: 'purple' },
  { value: '搁置中', label: '搁置中', color: 'orange' },
  { value: '待验证', label: '待验证', color: 'cyan' },
  { value: '已关闭', label: '已关闭', color: 'green' },
];

// 优先级
export const PRIORITY = {
  P0: 'P0',
  P1: 'P1',
  P2: 'P2',
  P3: 'P3',
} as const;

export const PRIORITY_OPTIONS = [
  { value: 'P0', label: 'P0 紧急', color: 'red' },
  { value: 'P1', label: 'P1 高', color: 'orangered' },
  { value: 'P2', label: 'P2 中', color: 'orange' },
  { value: 'P3', label: 'P3 低', color: 'green' },
];

// 工单类型
export const TICKET_TYPE = {
  DEFECT: '缺陷',
  REQUIREMENT: '需求',
  CONSULTATION: '咨询',
  OTHER: '其他',
} as const;

export const TICKET_TYPE_OPTIONS = [
  { value: '缺陷', label: '缺陷' },
  { value: '需求', label: '需求' },
  { value: '咨询', label: '咨询' },
  { value: '其他', label: '其他' },
];

// 工单来源
export const TICKET_SOURCE = {
  MANUAL: '手动创建',
  SUPERVISION: '监管云同步',
  API: 'API',
} as const;

export const TICKET_SOURCE_OPTIONS = [
  { value: '手动创建', label: '手动创建' },
  { value: '监管云同步', label: '监管云同步' },
  { value: 'API', label: 'API' },
];

// 用户角色
export const USER_ROLES = {
  ADMIN: '管理员',
  DEPT_LEADER: '部门负责人',
  QUALITY_ANALYST: '质量分析员',
  MEMBER: '普通成员',
} as const;

export const USER_ROLE_OPTIONS = [
  { value: '管理员', label: '管理员' },
  { value: '部门负责人', label: '部门负责人' },
  { value: '质量分析员', label: '质量分析员' },
  { value: '普通成员', label: '普通成员' },
];

// 版本类型
export const VERSION_TYPE = {
  MAJOR: '大包',
  MINOR: '小包',
} as const;

// 版本状态
export const VERSION_STATUS = {
  IN_PROGRESS: '进行中',
  RELEASED: '已发布',
  ARCHIVED: '已归档',
} as const;

export const VERSION_STATUS_OPTIONS = [
  { value: '进行中', label: '进行中', color: 'blue' },
  { value: '已发布', label: '已发布', color: 'green' },
  { value: '已归档', label: '已归档', color: 'gray' },
];

// 状态流转关系
export const VALID_TRANSITIONS: Record<string, string[]> = {
  '待接收': ['处理中'],
  '处理中': ['已转单', '搁置中', '待验证'],
  '已转单': ['处理中'],
  '搁置中': ['处理中'],
  '待验证': ['已关闭', '处理中'],
  '已关闭': ['待接收'],
};
