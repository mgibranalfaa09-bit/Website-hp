import { notFound } from "next/navigation"
import Link from "next/link"
import {
  MapPin,
  Clock,
  Eye,
  ChevronRight,
  ShieldCheck,
  Flag,
} from "lucide-react"
import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { ProductCard } from "@/components/product-card"
import { ProductGallery } from "@/components/product-gallery"
import { SellerActions } from "@/components/seller-actions"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import {
  getProductById,
  getCategoryName,
  formatRupiah,
  products,
} from "@/lib/data"

export function generateStaticParams() {
  return products.map((p) => ({ id: p.id }))
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params
  const product = getProductById(id)
  if (!product) notFound()

  const related = products
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, 4)

  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader />
      <main className="flex-1">
        <div className="mx-auto max-w-7xl px-4 py-5 sm:px-6">
          {/* Breadcrumb */}
          <nav
            aria-label="Breadcrumb"
            className="flex items-center gap-1 text-sm text-muted-foreground"
          >
            <Link href="/" className="hover:text-foreground">
              Beranda
            </Link>
            <ChevronRight className="size-3.5" />
            <Link
              href={`/?kategori=${product.category}#jelajahi`}
              className="hover:text-foreground"
            >
              {getCategoryName(product.category)}
            </Link>
            <ChevronRight className="size-3.5" />
            <span className="truncate text-foreground">{product.title}</span>
          </nav>

          <div className="mt-5 grid gap-8 lg:grid-cols-[1fr_360px]">
            {/* Left column */}
            <div className="min-w-0">
              <ProductGallery images={product.images} title={product.title} />

              <div className="mt-6 rounded-xl border border-border bg-card p-5 sm:p-6">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h1 className="text-balance font-heading text-2xl font-bold leading-snug text-foreground">
                      {product.title}
                    </h1>
                    <p className="mt-2 font-heading text-3xl font-extrabold text-primary">
                      {formatRupiah(product.price)}
                    </p>
                    {product.negotiable && (
                      <p className="mt-1 text-sm text-muted-foreground">
                        Harga bisa nego
                      </p>
                    )}
                  </div>
                  <Badge variant="secondary" className="shrink-0">
                    {product.condition}
                  </Badge>
                </div>

                <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-muted-foreground">
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin className="size-4" />
                    {product.area}, {product.city} · {product.distanceKm} km
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Clock className="size-4" />
                    {product.postedAgo}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Eye className="size-4" />
                    {product.views} dilihat
                  </span>
                </div>

                <Separator className="my-5" />

                <h2 className="font-heading text-lg font-semibold text-foreground">
                  Deskripsi
                </h2>
                <p className="mt-2 whitespace-pre-line text-pretty leading-relaxed text-foreground">
                  {product.description}
                </p>

                <Separator className="my-5" />

                <div className="grid grid-cols-2 gap-4 text-sm sm:grid-cols-3">
                  <div>
                    <p className="text-muted-foreground">Kategori</p>
                    <p className="font-medium text-foreground">
                      {getCategoryName(product.category)}
                    </p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">Kondisi</p>
                    <p className="font-medium text-foreground">
                      {product.condition}
                    </p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">Lokasi</p>
                    <p className="font-medium text-foreground">{product.city}</p>
                  </div>
                </div>

                <button
                  type="button"
                  className="mt-6 inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-destructive"
                >
                  <Flag className="size-4" />
                  Laporkan iklan ini
                </button>
              </div>

              {/* Safety tips */}
              <div className="mt-6 rounded-xl border border-border bg-accent/40 p-5">
                <h2 className="flex items-center gap-2 font-heading text-base font-semibold text-foreground">
                  <ShieldCheck className="size-5 text-primary" />
                  Tips aman bertransaksi
                </h2>
                <ul className="mt-3 space-y-1.5 text-sm text-muted-foreground">
                  <li>Bertemu di tempat ramai dan terang saat siang hari.</li>
                  <li>Cek kondisi barang sebelum melakukan pembayaran.</li>
                  <li>Jangan transfer uang muka sebelum bertemu penjual.</li>
                </ul>
              </div>
            </div>

            {/* Right column - seller */}
            <div>
              <div className="sticky top-24">
                <SellerActions seller={product.seller} />
              </div>
            </div>
          </div>

          {/* Related */}
          {related.length > 0 && (
            <section className="mt-12">
              <h2 className="font-heading text-xl font-bold tracking-tight text-foreground">
                Barang serupa
              </h2>
              <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4">
                {related.map((p) => (
                  <ProductCard key={p.id} product={p} />
                ))}
              </div>
            </section>
          )}
        </div>
      </main>
      <SiteFooter />
    </div>
  )
}
