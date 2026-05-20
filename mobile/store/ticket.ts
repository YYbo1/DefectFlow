import { defineStore } from 'pinia'
import { ref } from 'vue'
import { getTicketList, getMyTickets, getKanbanData } from '@/api/tickets'
import type { TicketItem, TicketListParams, PageResult } from '@/api/tickets'

export const useTicketStore = defineStore('ticket', () => {
  const myTickets = ref<TicketItem[]>([])
  const ticketList = ref<TicketItem[]>([])
  const kanbanData = ref<Record<string, TicketItem[]>>({})
  const total = ref(0)
  const loading = ref(false)
  const currentPage = ref(1)
  const hasMore = ref(true)

  /** 筛选条件 */
  const filters = ref<Partial<TicketListParams>>({
    status: '',
    priority: '',
    keyword: ''
  })

  /** 加载我的工单 */
  async function loadMyTickets(page = 1, pageSize = 10) {
    loading.value = true
    try {
      const res = await getMyTickets({ page, pageSize, ...filters.value })
      if (page === 1) {
        myTickets.value = res.data.items
      } else {
        myTickets.value.push(...res.data.items)
      }
      total.value = res.data.total
      currentPage.value = page
      hasMore.value = myTickets.value.length < res.data.total
    } finally {
      loading.value = false
    }
  }

  /** 加载工单列表 */
  async function loadTicketList(page = 1, pageSize = 10) {
    loading.value = true
    try {
      const res = await getTicketList({ page, pageSize, ...filters.value })
      if (page === 1) {
        ticketList.value = res.data.items
      } else {
        ticketList.value.push(...res.data.items)
      }
      total.value = res.data.total
      currentPage.value = page
      hasMore.value = ticketList.value.length < res.data.total
    } finally {
      loading.value = false
    }
  }

  /** 加载看板数据 */
  async function loadKanban() {
    loading.value = true
    try {
      const res = await getKanbanData()
      kanbanData.value = res.data
    } finally {
      loading.value = false
    }
  }

  /** 设置筛选条件 */
  function setFilters(newFilters: Partial<TicketListParams>) {
    filters.value = { ...filters.value, ...newFilters }
  }

  /** 重置筛选 */
  function resetFilters() {
    filters.value = { status: '', priority: '', keyword: '' }
  }

  return {
    myTickets,
    ticketList,
    kanbanData,
    total,
    loading,
    currentPage,
    hasMore,
    filters,
    loadMyTickets,
    loadTicketList,
    loadKanban,
    setFilters,
    resetFilters
  }
})
