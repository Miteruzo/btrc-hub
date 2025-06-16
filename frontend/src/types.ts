import { CATEGORIES, USER_ROLES } from '@/consts'

export type Category = typeof CATEGORIES[number]

export type Post = {
    id:         number
    url:        string
    title:      string
    thumbnail:  string
    tags:       Tag[]
    viewed:     boolean }

export type Tag = {
    id:       number
    name:     string
    category: Category
    count?:   number}

export type User = {
    id:               number
    name:             string | null
    inheritanceCode:  string
    role:             UserRole }

export type UserRole = typeof USER_ROLES[number]
