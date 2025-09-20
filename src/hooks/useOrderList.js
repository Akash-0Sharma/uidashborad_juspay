import { useState, useMemo, useCallback } from "react"
import {
  MOCK_ORDERS_DATA,
  STATUS_COLORS,
  ITEMS_PER_PAGE,
} from "../constants/orderData"

export const useOrderList = () => {
  const [searchQuery, setSearchQuery] = useState("")
  const [checkedItems, setCheckedItems] = useState(["#CM9804"])
  const [currentPage, setCurrentPage] = useState(1)
  const [sortBy, setSortBy] = useState("")
  const [sortOrder, setSortOrder] = useState("asc")
  const [filterStatus, setFilterStatus] = useState("")

  const handleItemSelect = useCallback((orderId) => {
    setCheckedItems((prevItems) => {
      if (prevItems.includes(orderId)) {
        return prevItems.filter((item) => item !== orderId)
      } else {
        return [...prevItems, orderId]
      }
    })
  }, [])

  const handleSortClick = useCallback(
    (fieldName) => {
      if (sortBy === fieldName) {
        setSortOrder(sortOrder === "asc" ? "desc" : "asc")
      } else {
        setSortBy(fieldName)
        setSortOrder("asc")
      }
    },
    [sortBy, sortOrder]
  )

  const processedOrders = useMemo(() => {
    let filtered = MOCK_ORDERS_DATA

    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase().trim()
      filtered = filtered.filter((order) => {
        const searchableFields = [
          order.id,
          order.customer,
          order.project,
          order.address,
          order.status,
        ]
        return searchableFields.some((field) =>
          field.toLowerCase().includes(query)
        )
      })
    }

    if (sortBy) {
      filtered = [...filtered].sort((a, b) => {
        const aValue = a[sortBy]
        const bValue = b[sortBy]

        if (sortOrder === "asc") {
          return aValue > bValue ? 1 : -1
        } else {
          return aValue < bValue ? 1 : -1
        }
      })
    }

    return filtered
  }, [searchQuery, sortBy, sortOrder])

  const paginatedOrders = useMemo(() => {
    const startIndex = (currentPage - 1) * ITEMS_PER_PAGE
    const endIndex = startIndex + ITEMS_PER_PAGE
    return processedOrders.slice(startIndex, endIndex)
  }, [processedOrders, currentPage])

  const totalPages = Math.ceil(processedOrders.length / ITEMS_PER_PAGE)

  const getStatusColor = useCallback((status) => {
    return STATUS_COLORS[status] || STATUS_COLORS.default
  }, [])

  return {
    searchQuery,
    setSearchQuery,
    checkedItems,
    currentPage,
    setCurrentPage,
    sortBy,
    sortOrder,
    filterStatus,
    setFilterStatus,
    handleItemSelect,
    handleSortClick,
    processedOrders,
    paginatedOrders,
    totalPages,
    getStatusColor,
    ITEMS_PER_PAGE,
  }
}
