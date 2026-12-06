import { and, asc, desc, eq, ilike, or, type SQL } from 'drizzle-orm'
import type { AdminCategoriesQuery, AdminServicesQuery } from '../../../../shared/schemas/adminQuery'
import { serviceCategories, services } from '../db/schema'

export function buildServiceWhere(query: AdminServicesQuery): SQL | undefined {
  const parts: SQL[] = []
  if (query.categoryId && query.categoryId !== 'all') parts.push(eq(services.categoryId, query.categoryId))
  if (query.status === 'active') parts.push(eq(services.isActive, true))
  if (query.status === 'inactive') parts.push(eq(services.isActive, false))
  if (query.search) {
    const pattern = `%${query.search}%`
    parts.push(or(ilike(services.name, pattern), ilike(services.description, pattern))!)
  }
  return parts.length ? and(...parts) : undefined
}

export function buildServiceOrder(sort: AdminServicesQuery['sort']) {
  if (sort === 'nama') return [asc(services.name)]
  if (sort === 'hargaAsc') return [asc(services.priceIdr), asc(services.name)]
  if (sort === 'hargaDesc') return [desc(services.priceIdr), asc(services.name)]
  return [asc(services.sortOrder), desc(services.createdAt)]
}

export function buildCategoryWhere(query: AdminCategoriesQuery): SQL | undefined {
  const parts: SQL[] = []
  if (query.status === 'active') parts.push(eq(serviceCategories.isActive, true))
  if (query.status === 'inactive') parts.push(eq(serviceCategories.isActive, false))
  if (query.search) {
    const pattern = `%${query.search}%`
    parts.push(or(ilike(serviceCategories.name, pattern), ilike(serviceCategories.slug, pattern))!)
  }
  return parts.length ? and(...parts) : undefined
}
