"use client"

import React, { useState } from "react"
import { Trash2, Edit2, LayoutGrid, Upload, X, Loader2, Lock } from "lucide-react"
import api from "@/lib/api"
import { uploadToCloudinary } from "@/lib/utils/cloudinary"
import { getCategorySlug, isObjectIdString, normalizeKeywordsInput, slugifyText } from "@/lib/utils"
import useSWR from "swr"

const fetcher = (url: string) => api.get(url).then((res) => res.data)

const ALLOWED_TYPES = ["image/jpeg", "image/png", "image/webp"]
const MAX_SIZE_BYTES = 5 * 1024 * 1024

export default function AdminCategoryPage() {
  const { data: categories = [], error, isLoading, mutate } = useSWR("/categories", fetcher)

  // Add New Category state
  const [newCategory, setNewCategory] = useState("")
  const [newSlug, setNewSlug] = useState("")
  const [newImageUrl, setNewImageUrl] = useState("")
  const [newImageFile, setNewImageFile] = useState<File | null>(null)
  const [newImagePreview, setNewImagePreview] = useState("")
  const [newMetaTitle, setNewMetaTitle] = useState("")
  const [newMetaDescription, setNewMetaDescription] = useState("")
  const [newPrimaryKeyword, setNewPrimaryKeyword] = useState("")
  const [newKeywordsText, setNewKeywordsText] = useState("")
  const [newDescription, setNewDescription] = useState("")
  const [isSavingNew, setIsSavingNew] = useState(false)

  // Edit Category state
  const [editingId, setEditingId] = useState<string | null>(null)
  const [editingName, setEditingName] = useState("")
  const [editingSlug, setEditingSlug] = useState("")
  const [editingOriginalSlug, setEditingOriginalSlug] = useState("")
  const [editingImageUrl, setEditingImageUrl] = useState("")
  const [editingImageFile, setEditingImageFile] = useState<File | null>(null)
  const [editingImagePreview, setEditingImagePreview] = useState("")
  const [editingMetaTitle, setEditingMetaTitle] = useState("")
  const [editingMetaDescription, setEditingMetaDescription] = useState("")
  const [editingPrimaryKeyword, setEditingPrimaryKeyword] = useState("")
  const [editingKeywordsText, setEditingKeywordsText] = useState("")
  const [editingDescription, setEditingDescription] = useState("")
  const [isSavingEdit, setIsSavingEdit] = useState(false)

  const [message, setMessage] = useState({ type: "", text: "" })

  const validateImageFile = (file: File): string | null => {
    if (!ALLOWED_TYPES.includes(file.type)) {
      return "Allowed image formats: JPG, PNG, WEBP."
    }
    if (file.size > MAX_SIZE_BYTES) {
      return "Image must be 5 MB or smaller."
    }
    return null
  }

  const handleNewImageSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return
    const err = validateImageFile(file)
    if (err) {
      setMessage({ type: "error", text: err })
      return
    }
    setMessage({ type: "", text: "" })
    setNewImageFile(file)
    setNewImagePreview(URL.createObjectURL(file))
  }

  const handleEditImageSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return
    const err = validateImageFile(file)
    if (err) {
      setMessage({ type: "error", text: err })
      return
    }
    setMessage({ type: "", text: "" })
    setEditingImageFile(file)
    setEditingImagePreview(URL.createObjectURL(file))
  }

  const handleAddCategory = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!newCategory.trim()) return

    setIsSavingNew(true)
    setMessage({ type: "", text: "" })
    try {
      const targetSlug = newSlug.trim() ? slugifyText(newSlug) : slugifyText(newCategory)
      let finalImageUrl = newImageUrl.trim()

      if (newImageFile) {
        finalImageUrl = await uploadToCloudinary(
          newImageFile,
          "categories",
          `${targetSlug || "category"}-${Date.now()}`
        )
      }

      await api.post("/categories", {
        name: newCategory.trim(),
        slug: targetSlug,
        image: finalImageUrl || undefined,
        metaTitle: newMetaTitle.trim() || undefined,
        metaDescription: newMetaDescription.trim() || undefined,
        primaryKeyword: newPrimaryKeyword.trim() || undefined,
        keywords: normalizeKeywordsInput(newKeywordsText),
        description: newDescription.trim() || undefined,
      })

      mutate()
      setNewCategory("")
      setNewSlug("")
      setNewImageUrl("")
      setNewImageFile(null)
      setNewImagePreview("")
      setNewMetaTitle("")
      setNewMetaDescription("")
      setNewPrimaryKeyword("")
      setNewKeywordsText("")
      setNewDescription("")
      setMessage({ type: "success", text: "Category added successfully." })
    } catch (err: any) {
      setMessage({
        type: "error",
        text: err?.message || "Could not add category. Please try again.",
      })
    } finally {
      setIsSavingNew(false)
    }
  }

  const handleUpdateCategory = async (id: string) => {
    if (!editingName.trim()) return

    setIsSavingEdit(true)
    setMessage({ type: "", text: "" })
    try {
      const hasLockedSlug = Boolean(editingOriginalSlug && !isObjectIdString(editingOriginalSlug))
      const targetSlug = hasLockedSlug
        ? editingOriginalSlug
        : editingSlug.trim()
          ? slugifyText(editingSlug)
          : slugifyText(editingName)
      let finalImageUrl = editingImageUrl.trim()

      if (editingImageFile) {
        finalImageUrl = await uploadToCloudinary(
          editingImageFile,
          "categories",
          `${targetSlug || "category"}-${Date.now()}`
        )
      }

      await api.put(`/categories/${id}`, {
        name: editingName.trim(),
        slug: targetSlug,
        image: finalImageUrl,
        metaTitle: editingMetaTitle.trim(),
        metaDescription: editingMetaDescription.trim(),
        primaryKeyword: editingPrimaryKeyword.trim(),
        keywords: normalizeKeywordsInput(editingKeywordsText),
        description: editingDescription.trim(),
      })

      mutate()
      setEditingId(null)
      setEditingImageFile(null)
      setEditingImagePreview("")
      setMessage({ type: "success", text: "Category updated." })
    } catch (err: any) {
      setMessage({
        type: "error",
        text: err?.message || "Could not update category. Please try again.",
      })
    } finally {
      setIsSavingEdit(false)
    }
  }

  const handleDelete = async (id: string) => {
    if (!window.confirm("Delete this category? Products in this category will be affected.")) return
    try {
      await api.delete(`/categories/${id}`)
      mutate()
      setMessage({ type: "success", text: "Category deleted." })
    } catch {
      setMessage({ type: "error", text: "Could not delete. Please try again." })
    }
  }

  if (isLoading && !error) {
    return (
      <div className="text-xs font-bold uppercase tracking-widest animate-pulse">
        Loading Categories...
      </div>
    )
  }

  return (
    <div className="max-w-5xl space-y-10">
      <div className="border-b border-border pb-6">
        <h1 className="text-3xl font-bold text-primary tracking-tight">Categories</h1>
        <p className="text-xs font-bold text-accent uppercase tracking-[0.22em] mt-2">
          Upload Category Images, Descriptions &amp; SEO Metadata
        </p>
      </div>

      {message.text && (
        <div
          className={`p-4 rounded-lg text-xs font-bold border-l-4 ${
            message.type === "success"
              ? "bg-green-50 text-green-700 border-green-500"
              : "bg-red-50 text-red-700 border-red-500"
          }`}
        >
          {message.text}
        </div>
      )}

      {/* Add New Category Card */}
      <div className="bg-white rounded-xl p-6 sm:p-8 border border-border marine-shadow">
        <h2 className="text-sm font-bold uppercase tracking-widest text-primary mb-6">
          Add New Category
        </h2>
        <form onSubmit={handleAddCategory} className="space-y-4">
          {/* Image Upload Row */}
          <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center p-4 rounded-xl bg-muted/20 border border-border">
            <div className="relative w-24 h-24 rounded-lg bg-white border border-border overflow-hidden flex items-center justify-center shrink-0">
              {newImagePreview || newImageUrl ? (
                <>
                  <img
                    src={newImagePreview || newImageUrl}
                    alt="Category preview"
                    className="w-full h-full object-cover"
                  />
                  <button
                    type="button"
                    onClick={() => {
                      setNewImageFile(null)
                      setNewImagePreview("")
                      setNewImageUrl("")
                    }}
                    aria-label="Remove image"
                    className="absolute top-1 right-1 w-6 h-6 rounded-full bg-black/70 text-white flex items-center justify-center hover:bg-red-600 cursor-pointer"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                </>
              ) : (
                <LayoutGrid className="w-7 h-7 text-muted-foreground/50" />
              )}
            </div>

            <div className="flex-1 w-full space-y-2.5">
              <div className="flex flex-wrap items-center gap-3">
                <label className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-primary text-white text-xs font-bold uppercase tracking-wider hover:bg-primary-light transition-colors cursor-pointer">
                  <Upload className="w-4 h-4" />
                  <span>Upload Category Image</span>
                  <input
                    type="file"
                    accept="image/jpeg,image/png,image/webp"
                    onChange={handleNewImageSelect}
                    className="hidden"
                  />
                </label>
                <span className="text-[11px] text-muted-foreground">
                  JPG, PNG, or WEBP (max 5 MB · landscape 4:3 recommended)
                </span>
              </div>
              <input
                type="url"
                placeholder="Or paste an image URL (https://...)"
                className="w-full px-4 py-2 rounded-lg bg-white border border-border focus:border-accent outline-none text-xs"
                value={newImageUrl}
                onChange={(e) => {
                  setNewImageUrl(e.target.value)
                  if (!newImageFile) setNewImagePreview("")
                }}
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <input
              type="text"
              placeholder="Category name (e.g. Marine Automation)"
              className="w-full px-4 py-3 rounded-lg bg-muted/20 border border-border focus:border-accent outline-none text-xs font-bold"
              value={newCategory}
              onChange={(e) => {
                const val = e.target.value
                setNewCategory(val)
                if (!newSlug || newSlug === slugifyText(newCategory)) {
                  setNewSlug(slugifyText(val))
                }
              }}
              required
            />
            <input
              type="text"
              placeholder="URL slug (e.g. marine-automation)"
              className="w-full px-4 py-3 rounded-lg bg-muted/20 border border-border focus:border-accent outline-none text-xs font-mono"
              value={newSlug}
              onChange={(e) => setNewSlug(e.target.value)}
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <input
              type="text"
              placeholder="Meta Title (50-60 chars)"
              className="w-full px-4 py-3 rounded-lg bg-muted/20 border border-border focus:border-accent outline-none text-xs"
              value={newMetaTitle}
              onChange={(e) => setNewMetaTitle(e.target.value)}
            />
            <input
              type="text"
              placeholder="Primary Keyword (e.g. marine automation spare parts)"
              className="w-full px-4 py-3 rounded-lg bg-muted/20 border border-border focus:border-accent outline-none text-xs"
              value={newPrimaryKeyword}
              onChange={(e) => setNewPrimaryKeyword(e.target.value)}
            />
          </div>

          <input
            type="text"
            placeholder="Keywords (comma-separated: ship PLC modules, remote I/O cards, marine automation India)"
            className="w-full px-4 py-3 rounded-lg bg-muted/20 border border-border focus:border-accent outline-none text-xs"
            value={newKeywordsText}
            onChange={(e) => setNewKeywordsText(e.target.value)}
          />

          <textarea
            placeholder="Meta Description (140-160 chars for Google search snippet)"
            className="w-full px-4 py-3 rounded-lg bg-muted/20 border border-border focus:border-accent outline-none text-xs min-h-[60px]"
            value={newMetaDescription}
            onChange={(e) => setNewMetaDescription(e.target.value)}
          />

          <div className="flex flex-col sm:flex-row gap-4 items-stretch">
            <textarea
              placeholder="Category description (shown on homepage slider/grid & /products/[category])"
              className="flex-1 px-4 py-3 rounded-lg bg-muted/20 border border-border focus:border-accent outline-none text-xs min-h-[64px]"
              value={newDescription}
              onChange={(e) => setNewDescription(e.target.value)}
            />
            <button
              type="submit"
              disabled={isSavingNew}
              className="px-8 py-4 rounded-lg bg-primary text-white text-xs font-bold uppercase tracking-widest hover:bg-accent transition-colors shadow-md shrink-0 inline-flex items-center justify-center gap-2 disabled:opacity-60 cursor-pointer"
            >
              {isSavingNew ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Uploading...</span>
                </>
              ) : (
                "Add Category"
              )}
            </button>
          </div>
        </form>
      </div>

      {/* Existing Categories Table */}
      <div className="bg-white rounded-xl border border-border marine-shadow overflow-x-auto">
        <table className="w-full text-left min-w-[680px]">
          <thead>
            <tr className="bg-primary text-white text-[11px] font-bold uppercase tracking-wider">
              <th className="py-4 px-5 w-24">Image</th>
              <th className="py-4 px-5">Category, Slug &amp; SEO Metadata</th>
              <th className="py-4 px-5 text-right w-36">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {categories.map((cat: any) => {
              const catSlug = getCategorySlug(cat)
              const hasSeo = Boolean(cat.slug && cat.metaTitle && cat.metaDescription)
              const isEditing = editingId === cat._id
              const thumbSrc = isEditing
                ? editingImagePreview || editingImageUrl
                : cat.image

              return (
                <tr key={cat._id} className="hover:bg-muted/20 transition-colors">
                  <td className="py-4 px-5 align-top">
                    <div className="relative w-16 h-16 rounded-lg bg-background border border-border overflow-hidden flex items-center justify-center">
                      {thumbSrc ? (
                        <img
                          src={thumbSrc}
                          alt={cat.name}
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <LayoutGrid className="w-5 h-5 text-muted-foreground/50" />
                      )}
                    </div>
                  </td>

                  <td className="py-4 px-5 align-top">
                    {isEditing ? (
                      <div className="space-y-3 w-full">
                        {/* Edit Image Upload Controls */}
                        <div className="flex flex-wrap items-center gap-2.5 p-3 rounded-lg bg-muted/20 border border-border">
                          <label className="inline-flex items-center gap-1.5 px-3 py-2 rounded-md bg-primary text-white text-[11px] font-bold uppercase tracking-wider hover:bg-primary-light cursor-pointer">
                            <Upload className="w-3.5 h-3.5" />
                            <span>{thumbSrc ? "Change Image" : "Upload Image"}</span>
                            <input
                              type="file"
                              accept="image/jpeg,image/png,image/webp"
                              onChange={handleEditImageSelect}
                              className="hidden"
                            />
                          </label>
                          {thumbSrc && (
                            <button
                              type="button"
                              onClick={() => {
                                setEditingImageFile(null)
                                setEditingImagePreview("")
                                setEditingImageUrl("")
                              }}
                              className="inline-flex items-center gap-1 px-2.5 py-2 rounded-md border border-red-200 text-red-600 text-[11px] font-bold hover:bg-red-50 cursor-pointer"
                            >
                              <X className="w-3.5 h-3.5" />
                              Remove
                            </button>
                          )}
                          <input
                            type="url"
                            placeholder="Or paste image URL (https://...)"
                            className="flex-1 min-w-[180px] px-3 py-1.5 rounded-md border border-border bg-white outline-none text-xs"
                            value={editingImageUrl}
                            onChange={(e) => {
                              setEditingImageUrl(e.target.value)
                              setEditingImageFile(null)
                              setEditingImagePreview("")
                            }}
                          />
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                          <input
                            type="text"
                            placeholder="Category name"
                            className="px-3.5 py-2 rounded-md border border-accent bg-blue-50/40 outline-none text-sm font-bold w-full"
                            value={editingName}
                            onChange={(e) => setEditingName(e.target.value)}
                            autoFocus
                          />
                          <div className="space-y-1">
                            <div className="relative">
                              <input
                                type="text"
                                placeholder="URL slug"
                                readOnly={Boolean(editingOriginalSlug && !isObjectIdString(editingOriginalSlug))}
                                disabled={Boolean(editingOriginalSlug && !isObjectIdString(editingOriginalSlug))}
                                className={`px-3.5 py-2 pr-8 rounded-md border border-border outline-none text-xs font-mono w-full ${
                                  editingOriginalSlug && !isObjectIdString(editingOriginalSlug)
                                    ? "bg-muted/40 text-muted-foreground cursor-not-allowed"
                                    : "bg-muted/20"
                                }`}
                                value={editingSlug}
                                onChange={(e) =>
                                  !(editingOriginalSlug && !isObjectIdString(editingOriginalSlug)) &&
                                  setEditingSlug(e.target.value)
                                }
                              />
                              {editingOriginalSlug && !isObjectIdString(editingOriginalSlug) && (
                                <Lock className="w-3.5 h-3.5 text-amber-700 absolute right-2.5 top-1/2 -translate-y-1/2" />
                              )}
                            </div>
                            {editingOriginalSlug && !isObjectIdString(editingOriginalSlug) && (
                              <span className="block text-[10px] font-semibold text-amber-700">
                                URL locked to prevent 404 without a 301 redirect
                              </span>
                            )}
                          </div>
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                          <input
                            type="text"
                            placeholder="Meta Title (50-60 chars)"
                            className="px-3.5 py-2 rounded-md border border-border bg-muted/20 outline-none text-xs w-full"
                            value={editingMetaTitle}
                            onChange={(e) => setEditingMetaTitle(e.target.value)}
                          />
                          <input
                            type="text"
                            placeholder="Primary Keyword"
                            className="px-3.5 py-2 rounded-md border border-border bg-muted/20 outline-none text-xs w-full"
                            value={editingPrimaryKeyword}
                            onChange={(e) => setEditingPrimaryKeyword(e.target.value)}
                          />
                        </div>
                        <input
                          type="text"
                          placeholder="Keywords (comma-separated)"
                          className="px-3.5 py-2 rounded-md border border-border bg-muted/20 outline-none text-xs w-full"
                          value={editingKeywordsText}
                          onChange={(e) => setEditingKeywordsText(e.target.value)}
                        />
                        <textarea
                          placeholder="Meta Description (140-160 chars)..."
                          className="px-3.5 py-2 rounded-md border border-border bg-muted/20 outline-none text-xs w-full min-h-[60px]"
                          value={editingMetaDescription}
                          onChange={(e) => setEditingMetaDescription(e.target.value)}
                        />
                        <textarea
                          placeholder="Category description..."
                          className="px-3.5 py-2 rounded-md border border-border bg-muted/20 outline-none text-xs w-full min-h-[70px]"
                          value={editingDescription}
                          onChange={(e) => setEditingDescription(e.target.value)}
                        />
                      </div>
                    ) : (
                      <div>
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="text-sm font-bold text-primary">
                            {cat.name}
                          </span>
                          <span
                            className={`text-[10px] font-bold uppercase px-2 py-0.5 rounded-full border ${
                              hasSeo
                                ? "bg-green-50 text-green-700 border-green-300"
                                : "bg-amber-50 text-amber-700 border-amber-300"
                            }`}
                          >
                            {hasSeo ? "Custom SEO" : "Default SEO"}
                          </span>
                          <span
                            className={`text-[10px] font-bold uppercase px-2 py-0.5 rounded-full border ${
                              cat.image
                                ? "bg-blue-50 text-blue-700 border-blue-200"
                                : "bg-slate-50 text-slate-600 border-slate-200"
                            }`}
                          >
                            {cat.image ? "Image Uploaded" : "No Image"}
                          </span>
                        </div>
                        <span className="text-[11px] text-muted-foreground font-mono block mt-0.5">
                          /products/{catSlug}
                        </span>
                        {cat.metaTitle && (
                          <p className="text-xs font-semibold text-primary mt-1">{cat.metaTitle}</p>
                        )}
                        {(cat.metaDescription || cat.description) && (
                          <p className="text-xs text-muted-foreground mt-1 line-clamp-2">
                            {cat.metaDescription || cat.description}
                          </p>
                        )}
                      </div>
                    )}
                  </td>

                  <td className="py-4 px-5 text-right align-top">
                    <div className="flex justify-end gap-2">
                      {isEditing ? (
                        <>
                          <button
                            type="button"
                            disabled={isSavingEdit}
                            onClick={() => handleUpdateCategory(cat._id)}
                            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-md bg-emerald-600 text-white hover:bg-emerald-700 font-bold text-[11px] uppercase tracking-wider disabled:opacity-50 cursor-pointer"
                          >
                            {isSavingEdit ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : null}
                            Save
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              setEditingId(null)
                              setEditingImageFile(null)
                              setEditingImagePreview("")
                            }}
                            className="px-2.5 py-1.5 rounded-md text-muted-foreground hover:text-primary font-bold text-[11px] uppercase tracking-wider cursor-pointer"
                          >
                            Cancel
                          </button>
                        </>
                      ) : (
                        <>
                          <button
                            type="button"
                            aria-label={`Edit ${cat.name}`}
                            onClick={() => {
                              setEditingId(cat._id)
                              setEditingName(cat.name || "")
                              setEditingSlug(catSlug)
                              setEditingOriginalSlug(cat.slug || "")
                              setEditingImageUrl(cat.image || "")
                              setEditingImageFile(null)
                              setEditingImagePreview("")
                              setEditingMetaTitle(cat.metaTitle || "")
                              setEditingMetaDescription(cat.metaDescription || "")
                              setEditingPrimaryKeyword(cat.primaryKeyword || "")
                              setEditingKeywordsText(
                                Array.isArray(cat.keywords) ? cat.keywords.join(", ") : ""
                              )
                              setEditingDescription(cat.description || "")
                            }}
                            className="p-2 rounded-md text-primary hover:text-accent hover:bg-muted cursor-pointer"
                          >
                            <Edit2 className="w-4 h-4" />
                          </button>
                          <button
                            type="button"
                            aria-label={`Delete ${cat.name}`}
                            onClick={() => handleDelete(cat._id)}
                            className="p-2 rounded-md text-red-500 hover:text-red-700 hover:bg-red-50 cursor-pointer"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </>
                      )}
                    </div>
                  </td>
                </tr>
              )
            })}
            {categories.length === 0 && (
              <tr>
                <td
                  colSpan={3}
                  className="py-16 text-center text-xs font-bold text-muted-foreground uppercase opacity-60"
                >
                  No categories added yet
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  )
}
