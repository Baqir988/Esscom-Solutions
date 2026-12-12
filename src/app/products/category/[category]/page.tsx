import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { productCategories, getProductCategory } from "@/data/product-categories";
import { catalogItems } from "@/data/products";
import { pageMetadata } from "@/lib/metadata";
import { Container } from "@/components/ui/container";
import { Breadcrumb } from "@/components/ui/breadcrumb";
import { SectionWrapper } from "@/components/ui/section-wrapper";
import { SectionHeading } from "@/components/ui/section-heading";
import { ProductGrid } from "@/components/catalog/product-card";
import { ContactCTA } from "@/components/ui/contact-cta";
import { EquipmentIllustration } from "@/components/ui/equipment-illustration";
import { ApprovedImage } from "@/components/ui/approved-image";
import { categoryMedia, getApprovedMedia } from "@/data/media";

export const dynamicParams = false;
const categories = productCategories;
export function generateStaticParams() { return categories.map(({ id }) => ({ category: id })); }
type Props = { params: Promise<{ category: string }> };
export async function generateMetadata({params}:Props):Promise<Metadata>{const {category:id}=await params;const category=getProductCategory(id);if(!category||!categories.some((item)=>item.id===id))notFound();const title=id==="queue-management"?"Queue Management Systems in Pakistan | ESSCOM":`${category.title} in Pakistan | ESSCOM`;const description=`Explore ${category.title.toLowerCase()} for business operations in Islamabad, Lahore and Pakistan. ${category.description} Contact ESSCOM to discuss your requirements.`;return pageMetadata(title,description,`/products/category/${id}/`)}
export default async function ProductCategoryPage({params}:Props){const {category:id}=await params;const category=getProductCategory(id);if(!category||!categories.some((item)=>item.id===id))notFound();const items=catalogItems.filter((item)=>item.categoryId===id);const refreshedImage=items.find((item)=>item.image?.sourceAssetId?.startsWith("client-upload-"))?.image;const image=refreshedImage??getApprovedMedia(categoryMedia[id])??items.find((item)=>item.image?.approved)?.image;return <><section className="category-hero"><Container><Breadcrumb items={[{label:"Home",href:"/"},{label:"Products",href:"/products/"},{label:category.shortTitle,href:`/products/category/${id}/`}]} /><div className="category-hero-grid"><div><p className="eyebrow">{category.divisionLabel}</p><h1>{category.title}</h1><p className="page-hero-description">{category.description}</p><p className="category-attribution">{category.catalogNote}</p><Link className="button button-primary" href="/contact/">Discuss a requirement <ArrowUpRight size={17}/></Link></div><figure className="category-hero-image">{image?<ApprovedImage image={image} label={category.title} visual={category.visual} sizes="(max-width: 699px) 100vw, 48vw" priority/>:<EquipmentIllustration variant={category.visual} label={category.title}/>}<figcaption>{image?.caption ?? "Explore this equipment category"}</figcaption></figure></div></Container></section><SectionWrapper className="section-white"><div className="section-top"><SectionHeading eyebrow="CATEGORY CATALOG" title={`Explore ${category.shortTitle.toLowerCase()}.`} description={`Explore ${category.description.toLowerCase()} Contact ESSCOM to discuss your requirements.`}/><span className="category-result-count">{items.length} items</span></div>{items.length ? <ProductGrid items={items}/> : <div className="catalog-empty-state"><h2>Explore this equipment category.</h2><p>Contact ESSCOM to discuss the equipment types and requirements relevant to your organization.</p></div>}</SectionWrapper><SectionWrapper><Link className="back-catalog-link" href="/products/"><ArrowLeft size={17}/> Back to all categories and equipment</Link></SectionWrapper><ContactCTA title={`Discuss ${category.shortTitle.toLowerCase()} requirements.`} description="Share your application and operating requirements so the relevant equipment can be discussed." /></>}
